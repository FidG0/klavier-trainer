/* Klavier Trainer: Noten als MIDI-Datei speichern (30.12.2026, Schalter midi30, seit 30.12. an, Rückfall ?midi30=0). Gegenstück zu ktmididatei.js.
   Format 1, 120 Schläge je Minute, 960 Teile je Schlag (ein Teil ist 0,52 ms). Kopfspur mit Titel und Tempo, dann eine Spur rechte Hand (Kanal 1) und eine linke (Kanal 2).
   Der erste Ton liegt am Anfang der Datei. Gespeichert wird, was gerade gespielt wird, also auch die gewählte Schwierigkeit.
   Rechnen läuft auch in node. Prüfung: tests/klang/pruefen.js (Rundlauf durch ktmididatei.js) und tests/klang/midi_lesen.py (eigener Leser). Ansehen: ?midi30=1 */
(function (G) {
'use strict';
var TEILER = 960, PRO = TEILER * 2;   /* Teile je Sekunde bei 120 */
function zahl(n) { var r = [n & 127]; while (n >>= 7) r.unshift(n & 127 | 128); return r; }
function u32(n) { return [n >>> 24 & 255, n >> 16 & 255, n >> 8 & 255, n & 255]; }
function utf8(s) { return Array.from(unescape(encodeURIComponent(String(s)))).map(function (c) { return c.charCodeAt(0); }); }
function meta(t, typ, b) { return [t, 0, [0xFF, typ].concat(zahl(b.length), b)]; }
/* Ereignisse [Zeit, Rang, Bytes] nach Zeit. Gleichzeitig: Texte, dann loslassen, dann Pedal, dann anschlagen */
function spur(L) {
  var b = [], t = 0; L.map(function (x, i) { return [x, i]; }).sort(function (a, c) { return a[0][0] - c[0][0] || a[0][1] - c[0][1] || a[1] - c[1]; }).forEach(function (q) { var x = q[0]; zahl(x[0] - t).forEach(function (z) { b.push(z); }); x[2].forEach(function (z) { b.push(z); }); t = x[0]; });
  b.push(0, 0xFF, 0x2F, 0); return [0x4D, 0x54, 0x72, 0x6B].concat(u32(b.length), b);
}
/* N: Noten {s, e, p, h, a}. o: titel, vel (Stärke 1 bis 127 je Ton), pedal (Zeiten, an denen es neu getreten wird), recht (Namensnennung), rechts und links (Spurnamen) */
function bauen(N, o) {
  o = o || {}; var ab = N.reduce(function (m, n) { return Math.min(m, n.s); }, Infinity), ende = 0, X = { R: [], L: [] };
  function tick(s) { return Math.max(0, Math.round((s - ab) * PRO)); }
  /* Dieselbe Taste in derselben Hand endet spätestens beim nächsten Anschlag. In der Sammlung überlappen manche um 1 ms: Das Loslassen des alten Tons schnitt sonst den neuen ab */
  var nach = {}, zu = [];
  N.map(function (n, i) { return i; }).sort(function (a, b) { return N[b].s - N[a].s || b - a; }).forEach(function (i) { var n = N[i], k = (n.h === 'L' || n.h !== 'R' && n.p < 60 ? 'L' : 'R') + n.p; zu[i] = nach[k] == null ? Infinity : nach[k]; if (tick(n.s) !== nach[k]) nach[k] = tick(n.s); else zu[i] = -1; });
  N.forEach(function (n, i) {
    if (zu[i] === -1) return;   /* doppelt im selben Augenblick: einmal reicht */
    var h = n.h === 'L' || n.h !== 'R' && n.p < 60 ? 'L' : 'R', c = h === 'L' ? 1 : 0, a = tick(n.s), e = Math.max(a + 1, Math.min(zu[i], tick(n.e))), v = o.vel ? o.vel[i] : 80;
    ende = Math.max(ende, e); X[h].push([a, 3, [0x90 | c, n.p, Math.max(1, Math.min(127, Math.round(v)))]], [e, 1, [0x80 | c, n.p, 64]]);
  });
  /* Pedal: am neuen Bass kurz hoch und 60 ms später wieder runter, in beiden Kanälen, weil ein Klavier nur eines hat */
  (o.pedal || []).forEach(function (s, i) { var t = tick(s); [['R', 0], ['L', 1]].forEach(function (q) { if (i) X[q[0]].push([t, 2, [0xB0 | q[1], 64, 0]]); X[q[0]].push([i ? t + Math.round(0.06 * PRO) : t, 2.5, [0xB0 | q[1], 64, 127]]); }); });
  if (o.pedal && o.pedal.length) [['R', 0], ['L', 1]].forEach(function (q) { X[q[0]].push([ende + PRO, 2, [0xB0 | q[1], 64, 0]]); });
  var kopf = [meta(0, 3, utf8(o.titel || 'Klavier Trainer')), meta(0, 0x51, [0x07, 0xA1, 0x20]), meta(0, 0x58, [4, 2, 24, 8])]; if (o.recht) kopf.push(meta(0, 2, utf8(o.recht)));
  ['R', 'L'].forEach(function (h) { X[h].unshift(meta(0, 3, utf8((h === 'R' ? o.rechts : o.links) || (h === 'R' ? 'Rechte Hand' : 'Linke Hand'))), [0, 0, [0xC0 | (h === 'L' ? 1 : 0), 0]]); });
  return new Uint8Array([0x4D, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 1, 0, 3, TEILER >> 8, TEILER & 255].concat(spur(kopf), spur(X.R), spur(X.L)));
}
/* Gespeicherte Stärke zurück in 1 bis 127: Umkehrung von ktmididatei.js (Stand m1) und ktnotes.js ausOhr (t7), sonst wird aus 0,9 (überall gleich) 80 */
function staerken(N, erk) {
  return N.map(function (n) { var a = n.a > 0 && n.a <= 1 ? n.a : 0.9; return Math.max(1, Math.min(127, Math.round(erk === 'm1' ? (a - 0.35) * 180 : erk === 't7' ? (a - 0.4) * 160 : a * 89))); });
}
/* Zeiten, an denen das Pedal neu getreten wird: gleiche Regel wie enden() in ktklang.js (der Bass wechselt) */
function pedal(N) {
  var W = [], vor = -1, tz = -9;
  N.forEach(function (x) { if (x.h !== 'L' || x.p > 55 || x.s - tz < 0.04) return; if (x.p % 12 !== vor || x.s - tz > 2.5) { if (vor < 0 || x.s - tz > 0.45) { W.push(x.s); vor = x.p % 12; tz = x.s; } } });
  return W;
}
var X = { bauen: bauen, staerken: staerken, pedal: pedal };
if (typeof module !== 'undefined' && module.exports) { module.exports = X; return; }

/* ---------- Seite: Zeile in „Dieses Stück“ ---------- */
var $ = function (id) { return document.getElementById(id); }, Q = (/[?&]midi30=([01])/.exec(location.search) || [])[1];
function t(s) { return (G.KTt || String)(s); }
X.an = function () { var K = G.KTCore; return Q ? Q === '1' : !!(K && K.S.set.midi30 !== false); };
/* Text der Zeile, app.js ruft das beim Öffnen des Blatts auf (syncSheetPages) */
X.zeile = function (da) {
  var r = $('rowmidiaus'); if (!r) return; r.style.display = da && X.an() ? '' : 'none';
  var K = G.KTCore; sagen((K && K.S.orig ? (K.S.nurTon ? 'Als MIDI, in der gewählten Tonart' : 'Als MIDI, in der gewählten Schwierigkeit') : 'Als MIDI, für Notenprogramme und E-Pianos') + (gesperrt() ? '. Geschütztes Stück: nur für dich, nicht weitergeben' : ''));
};
function gesperrt() { return !!(G.KTExport && KTExport.gesperrt && KTExport.gesperrt()); }
function sagen(s) { $('midiausinfo').textContent = s; }
X.datei = function () {
  var K = G.KTCore, S = K.S, N = S.notes.slice().sort(function (a, b) { return a.s - b.s || a.p - b.p; }), sm = G.KTSammlung && KTSammlung.ausId(S.name), A = S.presetRev && G.KTAusdruck ? KTAusdruck.fuer(N) : null, titel = KTExport.titel();
  /* Sätze der Sammlung unter CC BY und CC BY-SA: Name und Lizenz stehen mit in der Datei */
  return (sm && sm.noten ? KTSammlung.noten(sm.id).catch(function () { return null; }) : Promise.resolve(null)).then(function (d) {
    var b = bauen(N, { titel: titel, vel: A ? A.map(function (v) { return v * 100; }) : staerken(N, S.erk), pedal: S.ped ? pedal(N) : null, rechts: t('Rechte Hand'), links: t('Linke Hand'), recht: d && d.liz ? t('Notensatz') + ': ' + d.satz + ' (Mutopia), ' + d.liz + ', ' + t('bearbeitet') : '' });
    return { name: titel + (gesperrt() ? ' privat' : '') + '.mid', blob: new Blob([b], { type: 'audio/midi' }) };
  });
};
function speichern() {
  var priv = gesperrt(), K = G.KTCore; if (!K.S.notes.length) return;
  X.datei().then(function (f) {
    if (G.KTNative && KTExport.nativ(f.blob, f.name, 'share', sagen)) return;   /* wie die Sicherung: Android fragt, wohin */
    var u = URL.createObjectURL(f.blob), a = document.createElement('a'); a.href = u; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 30000);
    sagen(priv ? 'Gespeichert in deinen Downloads. Geschütztes Stück: nur für dich, nicht weitergeben' : 'Gespeichert in deinen Downloads');
  }).catch(function () { sagen('Das hat nicht geklappt. Versuch es nochmal.'); });
}
function init() { if ($('midiaus')) $('midiaus').onclick = speichern; }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
G.KTMidiAus = X;
})(typeof window !== 'undefined' ? window : this);
