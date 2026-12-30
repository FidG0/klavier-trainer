/* Klavier Trainer: eigener Klavierklang beim Abspielen (24.12.2026). Gebraucht, wenn zu den Noten keine passende Aufnahme gehört:
   eine andere Schwierigkeitsstufe als die Aufnahme und die Stücke der Sammlung, die nur aus Noten bestehen (rund 10 KB statt 3 MB je Stück).
   Die Zeit gibt weiter das Video-Element vor. Hier werden die Töne kurz vorher an die Tonuhr des Handys übergeben, Tempo und Sprünge laufen mit.
   Klang: Salamander Grand Piano aus piano/ (ktpiano.js), einmal geladen, danach offline. app.js meldet sich über start() an. */
(function (root) {
'use strict';
var K = null, C = null, P = null, laden = null, L = [], N = null, E = null, A = null, i = 0, basis = null, rate = 1, uhr = 0, warte = null, ohne = false;
var VOR = 0.24;   /* so weit im Voraus (Sekunden) werden Töne übergeben */
var TN = null, TT = [], ruh = 0;

/* 26.12. (Paket Technik, Fund 10): Zuerst nur die Stützpunkte, die das offene Stück braucht (ktpiano.js, load mit zuerst), der Rest lädt danach.
   Vorher kamen alle 30 (2 MB) vor dem ersten Ton. bereit heißt jetzt: alles für das offene Stück ist da. */
function toene() {
  var n = null; try { n = K && K.noten(); } catch (e) {}
  if (n !== TN) { TN = n; var z = {}; (n || []).forEach(function (x) { z[x.p] = 1; }); TT = Object.keys(z).map(Number); }
  return TT;
}
function bereit() { return !!(P && P.ready && (P.ganz || !P.hat || P.hat(toene()))); }
function holen(vor) {
  if (laden && P && P.ganz) return laden;
  var AC = root.AudioContext || root.webkitAudioContext; if (!AC || !root.KTPiano) return Promise.reject(new Error('kein Ton'));
  try { C = C || new AC(); P = P || new root.KTPiano.Piano(C); } catch (e) { return Promise.reject(e); }
  var t = toene();
  if (vor && !t.length) return Promise.resolve();   /* nur vorladen und die Noten sind noch nicht da: nichts holen, neu() kommt gleich wieder (sonst kämen doch alle 30 auf einmal) */
  laden = P.load('piano/', null, t); laden.then(function () { if (K && K.v.paused) ruhe(30000); }, function () { laden = null; }); return laden;
}
/* 26.12. (Paket Technik, Fund 15): Die Tonuhr lief in jeder Pause und im Hintergrund weiter (Akku). Sie hält jetzt 30 s nach der Pause an und gleich,
   wenn die Seite versteckt wird und nichts spielt. Beim Abspielen weckt los() sie wieder. */
function ruhe(ms) {
  clearTimeout(ruh);
  ruh = setTimeout(function () { try { if (C && C.state === 'running' && K && (K.v.paused || K.v.ended) && !warte) C.suspend(); } catch (e) {} }, ms);
}
function verzug() { return Math.min(0.3, (C.outputLatency || C.baseLatency || 0)); }

/* Pedal: es hält alles, bis der Bass wechselt. Ergebnis je Ton: wann er wirklich verklingt */
function enden(n, ped) {
  var W = [], vor = -1, tz = -9;
  if (ped) n.forEach(function (x) { if (x.h !== 'L' || x.p > 55) return; if (x.s - tz < 0.04) return; if (x.p % 12 !== vor || x.s - tz > 2.5) { if (vor < 0 || x.s - tz > 0.45) { W.push(x.s); vor = x.p % 12; tz = x.s; } } });
  var k = 0; return n.map(function (x) {
    if (!W.length) return x.e;
    while (k > 0 && W[k - 1] > x.e) k--; while (k < W.length && W[k] <= x.e + 0.02) k++;
    return Math.min(x.e + 2.6, Math.max(x.e, k < W.length ? W[k] : x.e + 1.5));
  });
}
function still(nurKuenftige) {
  if (!C) { L = []; return; } var t = C.currentTime;
  L = L.filter(function (x) { if (x.bis < t) return false; if (nurKuenftige && x.at <= t) return true; try { x.s.still(t); } catch (e) {} return false; });
}
function neu() { still(false); basis = null; N = null; }
function takt() {
  if (!K) return; var v = K.v;
  if (!K.an() || v.paused || v.ended) { if (L.length || basis != null) neu(); return; }
  if (!bereit() || v.seeking || v.readyState < 2) { if (basis != null) neu(); return; }
  if (N !== K.noten()) { still(false); N = K.noten(); E = enden(N, K.ped()); A = root.KTAusdruck ? KTAusdruck.fuer(N) : null; basis = null; }   /* A: Stärken aus ktausdruck.js (30.12., laut30), null = wie gespeichert */
  var now = C.currentTime, r = v.playbackRate || 1, t = K.T(), b = now - t / r;
  if (basis == null || r !== rate || Math.abs(b - basis) > 0.07) {
    still(basis != null && r === rate); basis = b; rate = r; var lo = 0, hi = N.length; while (lo < hi) { var m = (lo + hi) >> 1; if (N[m].s < t - 0.012) lo = m + 1; else hi = m; } i = lo;
  } else basis += (b - basis) * 0.06;
  var vz = verzug(), weit = document.hidden ? 1.6 : VOR;
  while (i < N.length && basis + N[i].s / r - vz < now + weit) {
    var n = N[i], at = Math.max(now + 0.004, basis + n.s / r - vz), te = at + (E[i] - n.s) / r, s = P.note(n.p, at, te, A ? A[i] : n.a > 0 && n.a <= 1 ? n.a : 0.7);
    if (s) L.push({ s: s, at: at, bis: Math.max(te, at + 0.5) + 0.7 }); i++;
  }
  if (L.length > 90) L = L.filter(function (x) { return x.bis > now; });
}
function los() {
  if (!K.an()) return;
  clearTimeout(ruh);
  if (!bereit()) {
    if (ohne) { holen().then(function () { ohne = false; K.ton(); if (!K.v.paused) los(); }, function () {}); return; }
    /* erstes Mal: kurz warten, bis das Klavier da ist, statt stumm loszulaufen. Weiter geht es nur, wenn noch dasselbe Stück offen und zu sehen ist */
    K.v.pause(); K.sagen('Das Klavier wird geladen …'); if (warte && warte === K.stueck()) return;
    var w = warte = K.stueck(), weiter = function () { var gut = warte === w && K.stueck() === w && K.da(); if (warte === w) warte = null; if (gut && K.an()) { var p = K.v.play(); if (p && p.catch) p.catch(function () {}); } };
    var zeit = new Promise(function (r, nein) { setTimeout(nein, 25000); });
    Promise.race([holen(), zeit]).then(weiter, function () { if (warte !== w) return; ohne = true; K.ton(); K.sagen('Der Klavierklang braucht beim ersten Mal kurz Internet. Es läuft ohne ihn weiter.'); weiter(); });
    return;
  }
  ohne = false;
  if (C.state !== 'running') C.resume(); clearInterval(uhr); uhr = setInterval(takt, 40); takt();
}
/* 30.12. (start30, ktstart.js): eine Taste auf dem Bildschirm antippen. Geladen werden zuerst nur die Stützpunkte dieser Töne. Ist noch keiner da (langsames Netz),
   klingt sofort ein einfacher gerechneter Ton, damit nie eine Taste stumm bleibt. */
var TL = [];
function geraet() { var AC = root.AudioContext || root.webkitAudioContext; if (!AC || !root.KTPiano) return false; try { C = C || new AC(); P = P || new root.KTPiano.Piano(C); return true; } catch (e) { return false; } }
function vorab(t) {
  if (!root.KTPiano && document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', function () { vorab(t); }); return; }   /* ktpiano.js kommt nach app.js */
  if (geraet()) P.load('piano/', null, t).catch(function () {});
}
function wecken() { if (!geraet()) return false; clearTimeout(ruh); if (C.state !== 'running') C.resume(); ruhe(30000); return true; }
function ersatz(m, t, te, stark) {
  var g = C.createGain(), f = 440 * Math.pow(2, (m - 69) / 12), O = [1, 2, 3, 4].map(function (k) { var o = C.createOscillator(), og = C.createGain(); o.frequency.value = f * k; og.gain.value = 0.5 / (k * k); o.connect(og); og.connect(g); o.start(t); o.stop(te + 0.6); return o; });
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(stark * 0.6, t + 0.005); g.gain.setTargetAtTime(0.0001, t + 0.01, 0.35); g.connect(P.bus);
  return { still: function (at) { g.gain.cancelScheduledValues(at); g.gain.setTargetAtTime(0.0001, at, 0.05); O.forEach(function (o) { try { o.stop(at + 0.3); } catch (e) {} }); } };
}
/* Ton m jetzt oder in „in“ Sekunden, dauer in Sekunden */
function tippen(m, stark, dauer, spaet) {
  if (!wecken()) return; if (!P.ready && P.keys && P.keys.length) P.ready = true;
  var t = C.currentTime + (spaet || 0), s = P.ready ? P.note(m, t, t + dauer, stark) : ersatz(m, t, t + dauer, stark);
  TL = TL.filter(function (x) { return x.bis > C.currentTime; }); if (s) TL.push({ s: s, bis: t + dauer + 1 });
}
function tippStill() { if (C) TL.forEach(function (x) { try { x.s.still(C.currentTime); } catch (e) {} }); TL = []; }
function halt() { clearInterval(uhr); uhr = 0; neu(); ruhe(30000); }
root.KTKlang = {
  start: function (o) { K = o; var v = o.v; v.addEventListener('play', los); v.addEventListener('pause', halt); v.addEventListener('ended', halt); v.addEventListener('seeking', neu); v.addEventListener('ratechange', takt); document.addEventListener('visibilitychange', function () { if (document.hidden) ruhe(500); }); },
  vorab: vorab, wecken: wecken, tippen: tippen, tippStill: tippStill, uhr: function () { return C ? C.currentTime - verzug() : 0; },   /* 30.12. (start30) */
  /* nach einem Wechsel von Stufe, Stück oder Stummschaltung */
  neu: function () { neu(); if (K && K.an()) { holen(true).catch(function () {}); if (!K.v.paused) los(); } },
  /* schon beim Antippen eines Stücks laden, dann ist der Klang beim ersten Abspielen da */
  holen: function () { holen(true).catch(function () {}); }, ohne: function () { return ohne; },
  enden: enden, bereit: bereit, stand: function () { return { an: !!(K && K.an()), bereit: bereit(), aktiv: L.length, i: i, zustand: C && C.state }; }
};
})(window);
