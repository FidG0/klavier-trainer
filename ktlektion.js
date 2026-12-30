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
  /* 26.12. (Prüfung 2, K4): „Dein erstes Lied“ gab es zweimal (Lektion 4 und nach Lektion 5). Die Lektionen üben eine Melodie, das erste Lied kommt danach */
  { t: 'Deine erste Melodie', k: 'Ode an die Freude, rechte Hand', h: 'R', s: [
    ['Ode an die Freude', 'Du brauchst nur die fünf Tasten von eben. Los geht es mit dem Mittelfinger auf dem E.', [64]],
    ['In deinem Tempo', 'Die Noten warten auf dich. Lass dir Zeit, du kannst keinen Einsatz verpassen.', [64]]] },
  { t: 'Beide Hände', k: 'Die ganze Melodie zusammen', h: 'B', s: [
    ['Links kommt dazu', 'Die linke Hand spielt nur zwei Tasten: C mit dem kleinen Finger, G mit dem Daumen.', [48, 55]],
    ['Erst zusammen, dann allein', 'Leuchten links und rechts zugleich, drückst du beide. Danach spielt rechts weiter.', [48, 64]]] }
];
var NACH = 'entchen';   /* danach: das leichteste Lied der Sammlung */
var HAKEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
var LA = 0, SCH = 0, HOER = false, WEG = false, OHNE = false;
/* 26.12. (Prüfung 2, W2): „Ich habe gerade kein Klavier“ im Hörtest und „Nur ansehen“ in der Hilfekarte führten in eine Sackgasse: Nach dem Zusehen stand wieder nur
   „Jetzt spielen“, nichts war gemerkt. Jetzt gehen beide den Weg von „Ohne Mikrofon weiter“: zusehen, danach „Nächste Lektion“, kein Stern.
   ZUS: kein Klavier zur Hand, gilt für diese Sitzung. Die nächsten Lektionen bieten dann „Ansehen“ und „Selbst spielen“ an. */
var ZUS = false;
var OT = { mik: ['Geht auch ohne Mikrofon', 'Schau zu und spiel mit. Sterne gibt es nur, wenn die App dich hört.'],
  klav: ['Geht auch ohne Klavier', 'Schau zu und merk dir die Tasten. Sterne gibt es, wenn du selbst spielst.'],
  zu: ['Gut zugeschaut', 'Spiel es jetzt selbst oder geh weiter. Sterne gibt es, wenn du selbst spielst.'],
  nur: 'Du schaust gerade nur zu. Sterne gibt es, wenn du selbst spielst.' };

function an() { return !!A && A.sammlung() && (Q ? Q === '1' : A.an()); }
function von(sid) { var m = /^Sammlung - lektion-([1-5])\./.exec(sid || ''); return m ? +m[1] : 0; }
function jetzt() { return A ? von(A.song()) : 0; }
function stand() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return L.map(function (_, i) { return Math.max(0, Math.min(3, +(Array.isArray(a) && a[i]) || 0)); }); } catch (e) { return L.map(function () { return 0; }); } }
function merken(n, st) { if (!(st >= 1)) return; var a = stand(); a[n - 1] = Math.max(a[n - 1], st); try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
/* 26.12. (Reste Erste Minuten): Ohne Mikrofon gab „Nächste Lektion“ einen Stern, der im Sternring mitzählte. Jetzt gilt die Lektion als angesehen (eigenes
   Merkfeld kt:lekt:gesehen), der Weg geht weiter, aber Sterne gibt es nur fürs Spielen. Wer so schon einen Stern bekommen hat, behält ihn. */
var GKEY = 'kt:lekt:gesehen';
function gesehen() { try { var a = JSON.parse(localStorage.getItem(GKEY) || '[]'); return L.map(function (_, i) { return Array.isArray(a) && a[i] ? 1 : 0; }); } catch (e) { return L.map(function () { return 0; }); } }
function gesehenMerken(n) { var a = gesehen(); a[n - 1] = 1; try { localStorage.setItem(GKEY, JSON.stringify(a)); } catch (e) {} }
/* für den Weg: gespielt (Sterne) oder angesehen */
function durch() { var a = stand(), g = gesehen(); return a.map(function (x, i) { return x || g[i]; }); }
function fertig() { return durch().filter(Boolean).length; }
/* die erste offene Lektion, sind alle geschafft die erste */
function naechste() { var a = durch(); for (var i = 0; i < a.length; i++) if (!a[i]) return i + 1; return 1; }

/* 26.12. (Funde N4, N5, N24): Nach Lektion 5 geht der Lernteil mit Liedern weiter. Reihenfolge: zuerst das leichteste, dann Ode an die Freude (kennt man aus Lektion 4),
   danach die übrigen leichten Lieder der Sammlung. Offen ist das erste ohne Stern. */
function lieder() { var a = [NACH, 'ode'], x = A.leichte ? A.leichte() : []; x.forEach(function (id) { if (a.indexOf(id) < 0) a.push(id); }); return a.filter(function (id) { return x.indexOf(id) >= 0; }); }
function lied() { var a = lieder(); for (var i = 0; i < a.length; i++) if (!A.liedSterne(a[i])) return a[i]; return ''; }
function erstes() { return !lieder().some(function (id) { return A.liedSterne(id) > 0; }); }
function offen() { var a = durch(); for (var i = 0; i < a.length; i++) if (!a[i]) return i + 1; return 0; }
function zeigHeim() { return an() && (A.neuling() || fertig() > 0); }
/* „Üben“ führt zum nächsten Schritt, solange der Lernteil das ist, womit man zuletzt gespielt hat (wer ein eigenes Stück offen hatte, übt das weiter) */
function lernt() { if (!zeigHeim() || !A.letztes) return false; if (offen()) return A.leer(); if (!lied()) return false; var l = A.letztes(); return !l || lieder().some(function (id) { return l.indexOf('Sammlung - ' + id + '.') === 0; }); }
function weiterlernen() { var n = offen(), l = lied(); if (n) oeffnen(n); else if (l) liedOeffnen(l); else A.lieder(); }
/* ein Lied des Lernwegs öffnen: Es bekommt dieselbe Art Karte wie die Lektionen („Erst anhören“, „Jetzt spielen“), statt pausiert ohne Hinweis dazustehen */
var LT = 0;
function liedOeffnen(id) {
  var erst = erstes(), mal = 0; clearTimeout(LT); karteWeg(); A.stueck(id, 1);
  (function warte() { if (A.song().indexOf('Sammlung - ' + id + '.') === 0 && A.geladen()) { liedKarte(id, erst); return; } if (++mal < 200) LT = setTimeout(warte, 150); })();
}
function liedKarte(id, erst) {
  karteWeg(); LA = 0; var k = document.createElement('div'); k.id = 'lkarte'; k.className = 'lk-lied'; k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', A.lied(id));
  k.innerHTML = '<div class="lk-o"><span class="n">' + (erst ? 'Dein erstes Lied' : 'Dein nächstes Lied') + '</span><button type="button" class="lk-x" aria-label="Hinweis schließen">' + A.ico.x + '</button></div><h4>' + A.lied(id) + '</h4><p>Wir fangen klein an: der erste Teil, nur die rechte Hand. Die Noten warten auf dich.</p>' +
    '<div class="r"><button type="button" class="lk-h">Erst anhören</button><button type="button" class="go">Jetzt spielen</button></div>';
  document.body.appendChild(k); document.body.classList.add('lk-an');
  k.querySelector('.go').onclick = function () { karteWeg(); A.liedUeben(); };
  k.querySelector('.lk-h').onclick = function () { karteWeg(); A.hoeren(); };
  k.querySelector('.lk-x').onclick = function () { karteWeg(); WEG = true; };
  try { k.querySelector('.go').focus({ preventScroll: true, focusVisible: false }); } catch (e) {}
}
/* Abschlussseite nach Lektion 5 (Fund N24): was man jetzt kann, ein Abzeichen, ein großer Knopf zum ersten Lied. Erscheint einmal (kt:lekt:ende) */
/* 27.12. (Runde 6): Die Abschlussseite sagte „Alle fünf Lektionen geschafft“ auch dem, der nur zugesehen hat. Jetzt zählt sie ehrlich: geschafft ist eine Lektion nur mit Stern.
   Ohne Stern in allen fünf gibt es kein Abzeichen, die Seite nennt, was gespielt und was nur angesehen ist, und ihr großer Knopf führt zur ersten Lektion ohne Stern.
   kt:lekt:ende: '1' = Seite mit Abzeichen gezeigt, 'g' = nur die ehrliche Seite. Wer danach alle fünf spielt, bekommt die Seite mit Abzeichen noch. */
function gespielt() { return stand().filter(Boolean).length; }
function ohneStern() { var a = stand(); for (var i = 0; i < a.length; i++) if (!a[i]) return i + 1; return 0; }
function endeGesehen() { try { var v = localStorage.getItem('kt:lekt:ende'); return v === '1' || (v === 'g' && gespielt() < L.length); } catch (e) { return false; } }
var ET = { 0: 'Alle fünf Lektionen angesehen', 1: 'Eine Lektion gespielt, vier angesehen', 2: 'Zwei Lektionen gespielt, drei angesehen', 3: 'Drei Lektionen gespielt, zwei angesehen', 4: 'Vier Lektionen gespielt, eine angesehen' };
var EK = [[2, 'Du findest jedes C auf dem Klavier.'], [3, 'Du spielst mit fünf Fingern von C bis G.'], [5, 'Du spielst eine Melodie mit beiden Händen.']];
function endeZu() { var e = document.getElementById('lkende'); if (!e) return false; e.remove(); A.stopp(); A.heim(); return true; }
function abschluss() {
  var e = document.getElementById('lkende'); if (e) e.remove();
  var sa = stand(), gz = gespielt(), voll = gz === L.length, ns = ohneStern();
  try { if (voll || localStorage.getItem('kt:lekt:ende') !== '1') localStorage.setItem('kt:lekt:ende', voll ? '1' : 'g'); } catch (x) {}
  var l = lied() || NACH, st = sa.reduce(function (a, b) { return a + b; }, 0), P = '';
  for (var i = 0; i < 24; i++) { var w = i * Math.PI / 12, r = i % 2 ? 33 : 38; P += (i ? 'L' : 'M') + (44 + r * Math.sin(w)).toFixed(1) + ' ' + (44 - r * Math.cos(w)).toFixed(1); }
  e = document.createElement('div'); e.id = 'lkende'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); e.setAttribute('aria-labelledby', 'lkeT');
  var sterne = st === 1 ? 'Du hast dabei einen Stern gesammelt.' : 'Du hast dabei ' + st + ' Sterne gesammelt.', kann = EK.filter(function (x) { return sa[x[0] - 1] > 0; });
  if (!voll) e.innerHTML = '<div class="lke-p"><svg class="lke-r" viewBox="0 0 88 88" aria-hidden="true"><circle cx="44" cy="44" r="34" fill="#17122C" stroke="#2E2650" stroke-width="4"/>' + (gz ? '<circle cx="44" cy="44" r="34" fill="none" stroke="#F6BE3B" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + (213.6 * gz / L.length).toFixed(1) + ' 220" transform="rotate(-90 44 44)"/>' : '') + '<path d="M30.500 55h6.5v-6.500h6.500V42h6.5v-6.500h7" fill="none" stroke="#9D93BE" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '<small>Erste Schritte</small><h3 id="lkeT">' + ET[gz] + '</h3><p>' + (gz === 0 ? 'Spiel sie mit Klavier nach, dann gibt es die Sterne.' : sterne + (gz === L.length - 1 ? ' Spiel die angesehene Lektion mit Klavier nach, dann hast du alle fünf geschafft.' : ' Spiel die angesehenen Lektionen mit Klavier nach, dann hast du alle fünf geschafft.') + (kann.length ? ' Das kannst du schon:' : '')) + '</p>' +
    (kann.length ? '<ul>' + kann.map(function (x) { return '<li>' + HAKEN + '<span>' + x[1] + '</span></li>'; }).join('') + '</ul>' : '<div class="lke-l"></div>') +
    '<button type="button" class="go"><b>Lektion ' + ns + ' selbst spielen</b><span>' + L[ns - 1].t + '</span></button><button type="button" class="lke-h">Zur Startseite</button></div>';
  else
  e.innerHTML = '<div class="lke-p"><svg class="lke-o" viewBox="0 0 88 88" aria-hidden="true"><defs><linearGradient id="lkeA" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#FFF6CF"/><stop offset=".45" stop-color="#F6BE3B"/><stop offset="1" stop-color="#8C5608"/></linearGradient><radialGradient id="lkeB" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="#9A5CF5"/><stop offset="1" stop-color="#3B1687"/></radialGradient></defs><path d="' + P + 'z" fill="url(#lkeA)" stroke="#FFF6CF" stroke-width="1" stroke-linejoin="round"/><circle cx="44" cy="44" r="27" fill="url(#lkeB)" stroke="#8C5608" stroke-width="2"/><path d="M30.500 55h6.5v-6.500h6.500V42h6.5v-6.500h7" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '<small>Abzeichen: Erste Schritte</small><h3 id="lkeT">Alle fünf Lektionen geschafft</h3><p>' + sterne + ' Das kannst du jetzt:</p>' +
    '<ul><li>' + HAKEN + '<span>Du findest jedes C auf dem Klavier.</span></li><li>' + HAKEN + '<span>Du spielst mit fünf Fingern von C bis G.</span></li><li>' + HAKEN + '<span>Du spielst eine Melodie mit beiden Händen.</span></li></ul>' +
    '<button type="button" class="go"><b>Weiter zu deinem ersten Lied</b><span>' + A.lied(l) + '</span></button><button type="button" class="lke-h">Zur Startseite</button></div>';
  document.body.appendChild(e);
  e.querySelector('.go').onclick = function () { e.remove(); A.stopp(); if (voll) liedOeffnen(l); else { ZUS = false; oeffnen(ns); } };
  e.querySelector('.lke-h').onclick = endeZu;
  try { e.querySelector('.go').focus({ preventScroll: true, focusVisible: false }); } catch (x) {}
}
/* 30.12. (start30): wie = 'spielen' oder 'ansehen' überspringt die Karten, die Frage nach dem Klavier ist dann schon beantwortet */
var WIE = '';
function oeffnen(n, wie) { WIE = wie || ''; SCH = 0; LA = 0; clearTimeout(LT); A.oeffnen('lektion-' + n); }
/* ruft app.js, sobald Noten und Bühne einer Lektion stehen */
/* 26.12. (Fund F51): Stand die Startseite beim Aufruf noch (Übergang läuft), blieb die Lektion ohne Karte. Jetzt wartet bereit() kurz auf die Spielansicht */
var BT = 0;
function bereit(mal) {
  var n = jetzt(); clearTimeout(BT); if (!n || !an()) return;
  if (A.daheim()) { if ((mal | 0) < 30) BT = setTimeout(function () { bereit((mal | 0) + 1); }, 100); return; }
  HOER = false; WEG = false; OHNE = false; SCH = 0; A.vorbereiten(L[n - 1].h); zeigen(n);
  var w = WIE; WIE = ''; if (w === 'ansehen') { ZUS = true; ansehen(true); } else if (w) { ZUS = false; karteWeg(); A.ueben(L[n - 1].h); }
}

function karteWeg() { var k = document.getElementById('lkarte'); if (k) { k.remove(); A.leuchten(null); } document.body.classList.remove('lk-an'); }
function zeigen(n) {
  karteWeg(); LA = n; var x = L[n - 1], s = x.s[SCH], letzte = SCH === x.s.length - 1, ohne = OHNE && letzte, mikweg = !!A.ohnemik && A.ohnemik(), om = letzte && !ohne && mikweg, oz = letzte && !ohne && !om && ZUS, ot = mikweg ? OT.mik : ZUS ? OT.klav : OT.zu, selbst = ohne && !mikweg && !ZUS, k = document.createElement('div'), p = '';   /* om: ohne Mikrofon entschieden (26.12., Fund N11) */
  for (var i = 1; i <= L.length; i++) p += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
  k.id = 'lkarte'; k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', 'Lektion ' + n + ': ' + x.t);
  k.innerHTML = '<div class="lk-o"><span class="n">' + p + '&nbsp;Lektion ' + n + ' von ' + L.length + '</span><button type="button" class="lk-x" aria-label="Hinweis schließen">' + A.ico.x + '</button></div><h4>' + (ohne ? ot[0] : s[0]) + '</h4><p>' + (ohne ? ot[1] : s[1]) + '</p>' + (om ? '<p class="lk-m">Du übst gerade ohne Mikrofon: Schau zu und spiel mit.</p>' : oz ? '<p class="lk-m">' + OT.nur + '</p>' : letzte && !ohne && A.ohr() ? '<p class="lk-m">Die App hört übers Mikrofon zu. Leg das Handy nah ans Klavier.</p>' : '') +
    '<div class="r">' + (ohne ? '<button type="button" class="lk-h">' + (selbst ? 'Jetzt spielen' : 'Nochmal ansehen') + '</button><button type="button" class="go">' + (n < L.length ? 'Nächste Lektion' : 'Weiter') + '</button>' : oz ? '<button type="button" class="lk-h">Selbst spielen</button><button type="button" class="go">Ansehen</button>' : om ? '<button type="button" class="lk-h">Mikrofon erlauben</button><button type="button" class="go">Ansehen</button>' : letzte ? '<button type="button" class="lk-h">Erst anhören</button><button type="button" class="go">Jetzt spielen</button>' : '<button type="button" class="lk-h"' + (SCH ? '' : ' style="visibility:hidden"') + '>Zurück</button><button type="button" class="go">Weiter</button>') + '</div>';
  document.body.appendChild(k); document.body.classList.add('lk-an'); A.leuchten(s[2] || null);
  k.querySelector('.go').onclick = function () { if (!letzte) { SCH++; zeigen(n); return; } if (ohne) { gesehenMerken(n); weiter(); return; } if (om || oz) { ansehen(true); return; } karteWeg(); A.ueben(x.h); };
  k.querySelector('.lk-h').onclick = function () { if (!letzte) { SCH = Math.max(0, SCH - 1); zeigen(n); return; } if (om) { karteWeg(); A.mikAn(x.h); return; } if (oz || selbst) { ZUS = false; OHNE = false; karteWeg(); A.ueben(x.h); return; } karteWeg(); HOER = true; A.hoeren(); };
  k.querySelector('.lk-x').onclick = function () { karteWeg(); WEG = true; };
  try { k.querySelector('.go').focus({ preventScroll: true, focusVisible: false }); } catch (e) {}
}
/* vorspielen statt selbst spielen. ohne = true: ohne Mikrofon, danach kommt die Karte mit „Nächste Lektion“ (erst nach einmal Zusehen) */
function ansehen(ohne) { if (!jetzt()) return; karteWeg(); OHNE = ohne === true; HOER = true; A.hoeren(); }
/* „Üben“ und das Ende einer Übung führen in einer Lektion zur Karte statt zum Lernweg mit Teilen */
function ueben(ohne) { var n = jetzt(); if (!n || !an()) return false; OHNE = ohne === true; SCH = L[n - 1].s.length - 1; zeigen(n); return true; }
/* zu Ende angehört: Jetzt ist der Nutzer dran */
function gehoert() { if (!jetzt() || document.getElementById('lkarte')) return; HOER = false; A.anfang(); ueben(OHNE); }
/* Abspielen von Hand schließt die Karte */
function laeuft() { if (document.getElementById('lkarte')) { karteWeg(); HOER = true; } }
function zurueck() { if (!document.getElementById('lkarte')) return false; if (LA && SCH > 0 && !WEG) { SCH--; zeigen(LA); return true; } karteWeg(); A.heim(); return true; }

/* Ergebnis: Lektion ist geschafft ab einem Stern (26.12., Fund F13: vorher auch bei 0 % und nur übersprungenen Tönen). Sterne zeigen, wie gut.
   Einträge von vorher bleiben, wie sie sind: merken() senkt nie */
function ergebnis(r) {
  var n = jetzt(); if (!n || !an()) return null;
  if (!(r.stars >= 1)) return { offen: true, titel: 'Lektion ' + n + ': gleich hast du es', text: 'Das saß noch nicht ganz. Spiel die Lektion noch einmal in Ruhe, die Noten warten auf dich.', knopf: 'Nochmal' };
  merken(n, r.stars); ZUS = false; var alle = fertig() === L.length;   /* alle: durch (gespielt oder angesehen), der Titel „Alle fünf“ braucht in allen fünf einen Stern */
  return { titel: gespielt() === L.length && n === L.length ? 'Alle fünf Lektionen geschafft' : 'Lektion ' + n + ' geschafft', text: n === L.length ? 'Du spielst mit beiden Händen. Als Nächstes kommt dein erstes Lied.' : (n === 4 ? 'Das war deine erste Melodie!' : r.stars >= 2 ? 'Sitzt.' : 'Noch einmal macht es sicherer.') + ' Als Nächstes: ' + L[n].t + '.',
    knopf: n === L.length ? (alle && !endeGesehen() ? 'Weiter' : 'Nächstes Lied') : 'Nächste Lektion' };
}
function weiter() { var n = jetzt(); if (!n) return false; if (n < L.length) oeffnen(n + 1); else if (fertig() === L.length && !endeGesehen()) abschluss(); else { A.stopp(); liedOeffnen(lied() || NACH); } return true; }

/* ---------- Karte „Erste Schritte“: Startseite (Anfänger, noch nicht fertig) und Sammlung ---------- */
function karte() {
  var a = durch(), st = stand(), f = fertig(), n = naechste(), x = L[n - 1], l = f === L.length ? lied() : '';
  /* 26.12. (Fund N5): alle fünf geschafft, dann zeigt die Karte das nächste Lied. Die Zahlen darunter bleiben zum Wiederholen */
  if (l) return '<div class="lk-b"><div class="lk-k"><div><small>Weiter lernen</small><b>' + (erstes() ? 'Dein erstes Lied' : 'Dein nächstes Lied') + '</b><span>' + A.lied(l) + ', leicht</span></div><button type="button" class="lk-los" data-l="' + l + '" aria-label="' + A.lied(l) + ' starten">' + A.ico.play + '</button></div>' +
    '<div class="lk-r">' + L.map(function (y, i) { return '<button type="button" data-n="' + (i + 1) + '" class="da" aria-label="Lektion ' + (i + 1) + ' wiederholen: ' + y.t + '">' + HAKEN + '</button>'; }).join('<i></i>') + '</div></div>';
  return '<div class="lk-b"><div class="lk-k"><div><small>Erste Schritte</small><b>' + (f === L.length ? (gespielt() === L.length ? 'Alle fünf geschafft' : 'Alle fünf durchgegangen') : f ? 'Weiter mit Lektion ' + n : 'Vom ersten Ton zum Lied') + '</b><span>' + (f === L.length ? 'Tippe auf eine Zahl, um sie zu wiederholen' : f ? x.t + ': ' + x.k : 'Fünf kurze Lektionen ohne Vorwissen') + '</span></div><button type="button" class="lk-los" data-n="' + n + '" aria-label="Lektion ' + n + ' starten: ' + x.t + '">' + A.ico.play + '</button></div>' +
    '<div class="lk-r">' + L.map(function (y, i) { return '<button type="button" data-n="' + (i + 1) + '" class="' + (a[i] ? 'da' : i + 1 === n ? 'jz' : '') + '" aria-label="Lektion ' + (i + 1) + ': ' + y.t + (st[i] ? ', geschafft' : a[i] ? ', angesehen' : '') + '">' + (a[i] ? HAKEN : i + 1) + '</button>'; }).join('<i></i>') + '</div></div>';
}
function binde(e) { Array.prototype.forEach.call(e.querySelectorAll('[data-n]'), function (b) { b.onclick = function () { oeffnen(+this.dataset.n); }; }); Array.prototype.forEach.call(e.querySelectorAll('[data-l]'), function (b) { b.onclick = function () { liedOeffnen(this.dataset.l); }; }); }
function startseite() {
  var e = document.getElementById('lkhome'), zeig = zeigHeim();   /* 26.12. (Fund N5): die Karte bleibt, auch nach Lektion 5 */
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
/* 26.12. (Prüfung 2): bei 320 Breite stießen zwei lange Knöpfe aneinander und brachen um („Jetzt spielen“ neben „Nächste Lektion“) */
'@media (max-width:340px){#lkarte .r{gap:8px}#lkarte .r button{font-size:14px}#lkarte .lk-h{padding:0 11px}#lkarte .go{padding:0 14px}}' +
'.lk-nur #focus,.lk-nur .top,.lk-nur #secbar,.lk-nur #controls,.lk-nur #vppause{display:none!important}.lk-nur #lkleiste{display:flex}' +
'#lkleiste{display:none;position:fixed;left:0;right:0;bottom:0;z-index:8;gap:8px;padding:22px 12px calc(12px + env(safe-area-inset-bottom,0px));justify-content:center;background:linear-gradient(180deg,rgba(9,6,20,0),rgba(9,6,20,.9) 42%)}#lkleiste button{flex:1 1 0;min-width:0;max-width:190px;min-height:52px;margin:0;padding:6px 6px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-radius:16px;color:#E3D9F7;font:600 13.500px/1.15 var(--ui);border:1px solid rgba(185,162,255,.4);background:rgba(38,24,82,.92)}#lkleiste svg{width:20px;height:20px;flex:none}#lkleiste span{display:block}' +
'#micbar.nah{box-shadow:0 0 0 2px #C49AFF,0 10px 30px rgba(5,3,20,.5)}#micbar.nah #mhear{color:#F1E8FF;font-weight:600}' +
'#lkende{position:fixed;inset:0;z-index:47;overflow:auto;display:flex;background:radial-gradient(90% 60% at 50% 0%,rgba(168,84,255,.38),rgba(168,84,255,0) 70%),linear-gradient(180deg,#241A4E,#0D0626);color:#F5F1FF;font-family:var(--ui);animation:bspUp .32s cubic-bezier(.2,.8,.2,1) both}.rm #lkende{animation:none}' +
'.lke-p{margin:auto;width:100%;max-width:460px;padding:calc(env(safe-area-inset-top,0px) + 20px) 22px calc(env(safe-area-inset-bottom,0px) + 20px);display:flex;flex-direction:column;align-items:center;text-align:center}.lke-o{width:112px;height:112px;filter:drop-shadow(0 8px 22px rgba(246,190,59,.35))}.lke-r{width:96px;height:96px}.lke-l{height:20px}.lke-p small{margin-top:10px;font:600 13px var(--ui);color:#F6BE3B}.lke-p h3{margin:6px 0 8px;font:600 26px/1.15 var(--serif)}.lke-p p{margin:0;font:400 15px/1.45 var(--ui);color:#D3CBE3}' +
'.lke-p ul{list-style:none;margin:14px 0 20px;padding:0;width:100%;display:flex;flex-direction:column;gap:8px;text-align:left}.lke-p li{display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:14px;background:rgba(139,92,246,.14);border:1px solid rgba(185,162,255,.28);font:500 15px/1.35 var(--ui)}.lke-p li svg{flex:none;width:20px;height:20px;color:#7BE7B0}' +
'.lke-p .go{width:100%;min-height:60px;margin:0;padding:8px 16px;border-radius:18px;color:#fff;border:1px solid #C69DEA;background:linear-gradient(180deg,#9A3CE9,#5A21BE);box-shadow:0 0 18px rgba(165,68,230,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}.lke-p .go b{font:600 16.500px var(--ui)}.lke-p .go span{font:400 13.5px var(--ui);color:#E9DCFF}.lke-h{width:100%;min-height:48px;margin:8px 0 0;border:0;background:none;color:#C9A8FF;font:600 15px var(--ui)}' +
/* 26.12. (Runde 2): im Querformat (782 x 384) lag „Zur Startseite“ unter dem Rand. Dort stehen die drei Punkte jetzt nebeneinander und die zwei Knöpfe in einer Reihe */
'@media (orientation:landscape) and (max-height:520px){.lke-p{max-width:720px;flex-direction:row;flex-wrap:wrap;justify-content:center;padding-top:calc(env(safe-area-inset-top,0px) + 10px);padding-bottom:calc(env(safe-area-inset-bottom,0px) + 10px)}.lke-o{width:52px;height:52px}.lke-p small,.lke-p h3,.lke-p p,.lke-p ul{flex:0 0 100%}.lke-p small{margin-top:4px}.lke-p h3{font-size:22px;margin:3px 0 4px}.lke-p p{font-size:14px;line-height:1.35}.lke-p ul{flex-direction:row;margin:8px 0 10px;gap:8px}.lke-p li{flex:1 1 0;min-width:0;padding:7px 10px;gap:8px;font-size:13.5px;line-height:1.3}.lke-p .go{width:auto;flex:2 1 0;min-height:52px}.lke-h{width:auto;flex:1 1 0;min-height:52px;margin:0 0 0 8px}}' +
'@media (orientation:portrait) and (max-height:620px){.lke-p{padding-top:calc(env(safe-area-inset-top,0px) + 12px);padding-bottom:calc(env(safe-area-inset-bottom,0px) + 10px)}.lke-o{width:64px;height:64px}.lke-p small{margin-top:6px}.lke-p h3{font-size:22px;margin:4px 0 6px}.lke-p p{font-size:14px;line-height:1.35}.lke-p ul{margin:10px 0 12px;gap:6px}.lke-p li{padding:7px 12px;font-size:14px;line-height:1.3}.lke-p .go{min-height:54px}.lke-h{min-height:44px;margin-top:4px}' +
'#lkarte{top:calc(env(safe-area-inset-top,0px) + 70px);padding:8px 14px 10px}#lkarte h4{font-size:18px;margin:0 0 2px}#lkarte p{font-size:14px;line-height:1.35;min-height:0}#lkarte .r{margin-top:8px}#lkarte .r button{min-height:44px}}' +
'.lk-b{margin:0 0 18px;padding:16px;border-radius:22px;color:#F2EEF6;font-family:var(--ui);background:radial-gradient(80% 130% at 100% 0%,rgba(168,84,255,.32),rgba(168,84,255,0) 62%),linear-gradient(180deg,#241A4E,#15103A);box-shadow:inset 0 0 0 1px #3A2E6E,inset 0 1px 0 rgba(255,255,255,.18),0 12px 30px rgba(0,0,0,.4)}' +
'.lk-k{display:flex;align-items:center;gap:14px}.lk-k>div{flex:1;min-width:0}.lk-k small{display:block;font-size:13px;font-weight:600;color:#C9A8FF}.lk-k b{display:block;margin:3px 0 4px;font-size:19px;font-weight:600;line-height:1.2}.lk-k span{display:block;font-size:14px;line-height:1.35;color:#BDB3D2}' +
'.lk-los{flex:none;width:56px;height:56px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(180deg,#8E4DF5,#5A21BE);box-shadow:0 0 0 2px rgba(255,255,255,.22),0 8px 22px rgba(90,33,190,.6)}.lk-los svg{width:24px;height:24px;margin-left:3px}' +
'.lk-r{display:flex;align-items:center;margin-top:16px}.lk-r i{flex:1;height:2px;background:#3A2E6E}.lk-r button{flex:none;width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;font:600 16px var(--ui);color:#BDB3D2;background:#1B1440;border:1px solid #3F3278}.lk-r .jz{color:#fff;border-color:#C49AFF;box-shadow:0 0 14px rgba(164,120,255,.5)}.lk-r .da{color:#fff;background:linear-gradient(180deg,#7C3BEB,#4A1B9E);border-color:#A97BFF}.lk-r .da svg{width:18px;height:18px}';

window.KTLektion = {
  start: function (a) { A = a; var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); },
  an: an, von: von, jetzt: function () { return an() ? jetzt() : 0; }, zahl: L.length, stand: stand, bereit: bereit, oeffnen: function (n, wie) { oeffnen(n || naechste(), wie); }, ueben: ueben, gehoert: gehoert, laeuft: laeuft, zurueck: zurueck, weg: karteWeg, ohne: function () { ansehen(true); }, zusehen: function () { ZUS = true; ansehen(true); }, ansehen: function () { ansehen(OHNE); },
  ergebnis: ergebnis, weiter: weiter, startseite: startseite, karte: karte, binde: binde,
  /* 26.12.: Sterne der Lektionen für Ring, Fortschritt und Erfolge; Lernweg nach Lektion 5 */
  sterne: function () { var a = stand(); return { got: a.reduce(function (x, y) { return x + y; }, 0), tot: L.length * 3, fertig: fertig(), gespielt: gespielt() }; }, gesehen: gesehen,
  lernt: function () { return !!A && lernt(); }, weiterlernen: weiterlernen, endeZu: endeZu, abschluss: abschluss, lied: function () { return A ? lied() : ''; }
};
})();
