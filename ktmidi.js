/* Klavier Trainer: E-Piano per Kabel (MIDI, 26.12.2026, Prüfung vom 25.12., Marvins Ja „mache alles was du gefunden hast“).
   Hängt ein E-Piano am Handy oder PC, kommen die gedrückten Tasten direkt an: nichts muss gehört werden, also gibt es keine falsche Oktave und kein Verhören.
   Übung und Auswertung bleiben dieselben wie beim Mikrofon. Follow und Session hier ersetzen nur KTFollow und KTSession (ktlisten.js), app.js midiStart() setzt sie ein.
   Geht im Browser Chrome/Edge und in der Android-App (deren Fenster erlaubt MIDI ohne Nachfrage), nicht auf iPhone und iPad.
   Schalter: S.set.midi (Standard an, „Umschalten“ in den Einstellungen), für einen Aufruf ?midi=0. */
(function () {
'use strict';
var AN = !/[?&]midi=0/.test(location.search), Z = { acc: null, namen: [], hoer: null, neu: null, laeuft: null, letzt: {} };
function da() { return AN && !!navigator.requestMIDIAccess; }
function bereit() { return Z.namen.length > 0; }
/* „Midi Through“ und Ähnliches sind keine Geräte, sondern Schleifen im System */
function eingaenge() { var L = []; if (Z.acc) Z.acc.inputs.forEach(function (i) { if (i.state !== 'disconnected' && !/midi through|virmidi/i.test(i.name || '')) L.push(i); }); return L; }
function nachricht(e) {
  var d = e.data; if (!d || d.length < 3) return; var art = d[0] & 0xF0, p = d[1]; if ((d[0] & 15) === 9 || art !== 0x90 && art !== 0x80 || p < 21 || p > 108) return;   /* Kanal 10 ist Schlagzeug */
  var an = art === 0x90 && d[2] > 0, jetzt = performance.now(), t = e.timeStamp > 0 && jetzt - e.timeStamp >= 0 && jetzt - e.timeStamp < 1000 ? e.timeStamp : jetzt;
  /* manche Pianos melden sich als zwei Geräte und schicken jede Taste doppelt */
  if (an) { var q = Z.letzt[p]; Z.letzt[p] = { t: t, von: e.target }; if (q && q.von !== e.target && Math.abs(t - q.t) < 12) return; }
  if (Z.hoer) Z.hoer(p, an, t / 1000, d[2] / 127);
}
function lesen() {
  var L = eingaenge(), vor = Z.namen.join('|'); L.forEach(function (i) { i.onmidimessage = nachricht; });
  Z.namen = L.map(function (i) { return (i.name || 'E-Piano').replace(/\s+MIDI\s*\d*$/i, '').trim() || 'E-Piano'; }).filter(function (n, k, a) { return a.indexOf(n) === k; });
  if (Z.neu && Z.namen.join('|') !== vor) Z.neu(Z.namen.slice(), vor ? vor.split('|') : []);
}
/* fragt den Browser nach dem Zugriff (nur ohne Gerätebefehle, darum reicht die einfache Erlaubnis) */
function verbinden() {
  if (!da()) return Promise.reject(new Error('kein MIDI'));
  if (Z.acc) { lesen(); return Promise.resolve(Z.namen); }
  if (!Z.laeuft) Z.laeuft = navigator.requestMIDIAccess({ sysex: false }).then(function (a) { Z.acc = a; a.onstatechange = lesen; lesen(); return Z.namen; }).then(function (n) { Z.laeuft = null; return n; }, function (e) { Z.laeuft = null; throw e; });
  return Z.laeuft;
}
/* Beim Start still verbinden, wenn die Erlaubnis schon da ist. Sonst erst auf Tipp, damit niemand ungefragt ein Fenster sieht */
function still() {
  if (!da()) return; if (window.KTNative) { verbinden().catch(function () {}); return; }
  try { navigator.permissions.query({ name: 'midi' }).then(function (r) { if (r.state === 'granted') verbinden().catch(function () {}); }, function () {}); } catch (e) {}
}

/* ---------- Auswertung: dieselben Aufrufe wie KTFollow, nur aus Tasten statt aus Klang ---------- */
var GRIFF = 0.035;   /* Tasten eines Griffs kommen nie ganz gleichzeitig an */
/* 27.12.2026: Am Kabel ist jede Taste sicher bekannt, darum gelten beim Mitspielen im Takt die Regeln gegen den Nachbarton (followNeu in app.js) hier ohne Ausnahme für die Hör-KI.
   Vorher zählte ein falscher Ton, wenn er zufällig der Ton des Griffs davor oder danach war (gemessen mit tests/midi/kabel.js). Rückfall ?kabelnah=0 */
var NAH = !/[?&]kabelnah=0/.test(location.search);
function Follow() { this.ev = []; this.i = 0; this.hoer = true; this.sicher = 9; this.eng = 1; this.rein = 1; this.gleit = 0; this.takt = false; this.mit = null; this.eigen = false; this.o = NAH ? { vorgriff: 1, rueck: 1 } : null; }
Follow.prototype.taste = function (p, t) { this.ev.push({ p: p, t: t }); if (this.ev.length > 400) { this.ev.splice(0, 200); this.i = Math.max(0, this.i - 200); } };
Follow.prototype.next = function (tm) {
  var a = this.ev[this.i]; if (!a || tm - a.t < GRIFF) return null;
  while (this.i < this.ev.length && this.ev[this.i].t <= a.t + GRIFF) this.i++;
  return a.t;
};
Follow.prototype.wucht = function () { return 9; };
/* welche Töne aus E gehören zum Anschlag on? Beim Warten zählt auch, was kurz davor kam (gerollter Akkord), im Takt nur der Griff selbst */
Follow.prototype.strike = function (hol, on, E) {
  var ab = this.takt ? on - 0.002 : on - 0.12, bis = on + GRIFF + 0.001, mit = this.mit || [], neu = this.ev.filter(function (x) { return x.t >= on - 0.002 && x.t <= bis; });
  this.rein = neu.length ? neu.filter(function (x) { return E.indexOf(x.p) >= 0 || mit.indexOf(x.p) >= 0; }).length / neu.length : 0; this.eng = this.rein;
  this.eigen = neu.some(function (x) { return mit.indexOf(x.p) < 0; });   /* mindestens eine Taste gehört nicht zur anderen Hand */
  var ev = this.ev; return E.map(function (p) { return ev.some(function (x) { return x.p === p && x.t >= ab && x.t <= bis; }) ? 1 : 0; });
};

/* ---------- wie KTSession: erster Ton, langsam zusammengesuchte Griffe, falsche Tasten ---------- */
function Session() { this.E = []; this.ab = 0; this.got = {}; this.falsch = null; this.mit = null; this.used = 0; this.ons = []; this.hist = []; }
Session.prototype.setTarget = function (E, t) { this.E = E.slice(); this.ab = t; this.got = {}; this.falsch = null; };
Session.prototype.observe = Session.prototype.addOnset = function () {};
Session.prototype.taste = function (p, t, an) {
  if (!this.E.length || t < this.ab - 0.05) return;
  if (this.E.indexOf(p) >= 0) { if (an) this.got[p] = { t: t, los: null }; else if (this.got[p]) this.got[p].los = t; return; }
  if (an && !(this.mit && this.mit.indexOf(p) >= 0)) this.falsch = { p: p, t: t };
};
/* eine Taste gilt, solange sie unten ist, losgelassen noch 1,5 s ab dem Druck: so findet man einen Griff auch Ton für Ton */
Session.prototype.push = function (L, t) {
  var g = this.got, E = this.E, ok = E.map(function (p) { return g[p] && (g[p].los == null || t - g[p].t < 1.5); }), r = { status: 'listen', ok: ok, heard: [], wrong: [], missing: [] }; if (!E.length) return r;
  if (ok.every(Boolean)) { r.status = 'ok'; r.t = Math.max.apply(null, E.map(function (p) { return g[p].t; })); this.got = {}; this.falsch = null; return r; }
  if (this.falsch && t - this.falsch.t >= GRIFF) { r.status = 'wrong'; r.wrong = [this.falsch.p]; r.missing = E.filter(function (p, i) { return !ok[i]; }); this.falsch = null; }
  return r;
};

window.KTMidi = { da: da, bereit: bereit, namen: function () { return Z.namen.slice(); }, verbinden: verbinden, still: still, Follow: Follow, Session: Session,
  /* hoer(Taste, gedrückt, Zeit in Sekunden wie performance.now, Stärke), neu(Namen jetzt, Namen vorher) */
  setzen: function (hoer, neu) { Z.hoer = hoer; Z.neu = neu; } };
})();
