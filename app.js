(function () {
'use strict';
var VERSION = '6.6.65';
/* Alte Seite aus dem Zwischenspeicher kennt ktnetz.js noch nicht: bis sie frisch geholt ist, lädt die App ohne Zeitgrenze wie früher */
if (!window.KTNetz) window.KTNetz = { hol: function (u, o) { return fetch(u, { cache: o && o.cache || 'default', signal: o && o.signal || null }); }, skript: function (u) { return loadScript(u); }, TOT: {}, tot: function () {} };
/* 26.12. (Paket Technik): Die Seite nennt ihre Fassung (index.html, meta kt-fassung, tests/sw_liste.py schreibt sie). Passt sie nicht zu dieser Datei, sind zwei Fassungen gemischt.
   Gemessen (tests/update/pruefen.js live): die sw.js bis 6.6.54 holt Skripte frisch aus dem Netz, die Seite selbst kommt bis 10 Minuten lang aus dem Zwischenspeicher des Browsers.
   Dann wird die Seite einmal frisch geholt, unter eigener Adresse am Zwischenspeicher vorbei. Ohne Netz passiert nichts. Je Paarung höchstens zwei Versuche mit 10 Minuten Abstand, nie im Kreis.
   Regel dazu: app.js und alle Module müssen auch mit der Seite der Fassung davor starten und umgekehrt (tests/update/mischung.js prüft beide Mischungen). */
(function () {
  var seite = '', K = 'kt:frisch', hat = /[?&]frisch=\d/.test(location.search);
  try { var me = document.querySelector('meta[name="kt-fassung"]'); seite = (me && me.getAttribute('content')) || ''; } catch (e) {}
  if (seite === VERSION) {
    if (hat) { try { history.replaceState(history.state, '', location.pathname + location.search.replace(/([?&])frisch=\d+&?/, '$1').replace(/[?&]$/, '') + location.hash); } catch (e) {} }
    return;
  }
  if (hat || !/^https?:$/.test(location.protocol) || !window.fetch) return;   /* das hier ist schon der frische Versuch */
  var paar = seite + '>' + VERSION, m = null;
  try { m = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) {}
  if (!m || m.p !== paar) m = { p: paar, n: 0, t: 0 };
  if (m.n >= 2 || Math.abs(Date.now() - m.t) < 600000) return;
  fetch('manifest.webmanifest?net=' + Date.now(), { method: 'HEAD', cache: 'no-store' }).then(function (r) {
    if (!r.ok) return;
    m.n++; m.t = Date.now();
    try { localStorage.setItem(K, JSON.stringify(m)); if (JSON.parse(localStorage.getItem(K)).t !== m.t) return; } catch (e) { return; }   /* lässt sich der Versuch nicht merken, gibt es keinen */
    var q = location.search.replace(/^\?/, '');
    location.replace(location.pathname + '?' + (q ? q + '&' : '') + 'frisch=' + m.t + location.hash);
  }).catch(function () {});
})();
/* 6.5.5 (Marvin 12.12.: "Notenbezeichnungen in den Noten selbst ganz unten, einfach verschwinden mit der Note"): Name sitzt unten in der fallenden Note; ?nm=row holt die feste Reihe von 6.4.0 zurück, ?nm=txt zeigt nur den Buchstaben ohne Plättchen */
var NMV = ((/[?&]nm=(\w+)/.exec(location.search) || [])[1]) || 'in';
if (window.KTSplash) KTSplash.status('Einstellungen werden wiederhergestellt …');
var RMON = false;
var $ = function (id) { return document.getElementById(id); };
/* Paket B Teil 3: Hand-Ebene für die Grafikprobe, pr = Pixel je Punkt (null = wie das Gerät), y = Ebene beginnt erst so weit unten (CSS-Pixel). Normal null und 0.
   6.6.2 (Marvins Leistungstest 6.6.1: große Hand-Ebene 54 Bilder/s, nur unten bei den Händen 119): auf der neuen Bühne deckt die Ebene nur noch den Streifen ab knapp über den Tasten (auto).
   Darüber zeichnet die 2D-Ebene dort nichts (Noten, Funken, Leuchten macht der Grafikchip); nur die Trennfuge der geteilten Tastatur reicht nach oben, die übernimmt dort ein schmales Element (HL.gap). */
var HL = { pr: null, xpr: 0, y: 0, force: false, auto: !/[?&]hl=0/.test(location.search), gap: null, gk: '' };
var POSTF = null;   /* Videoaufnahme: wird direkt nach jedem gezeichneten Bild aufgerufen (KTCore.post) */
var v = $('v'), cv = $('stage'), cx = cv.getContext('2d'), tl = $('tl'), tcx = tl.getContext('2d');
var hl = document.createElement('canvas'), hcx = hl.getContext('2d');
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

/* ============ Symbole ============ */
function svg(body, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ' + (extra || '') + '>' + body + '</svg>'; }
var ICO = {
  target: svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
  flame: '<svg viewBox="0 0 24 24" width="15" height="15"><path d="M12 2c1 3.5 5 5.6 5 10.6A5 5 0 0 1 7 12.8c0-2 1-3.6 2.2-4.7.2 1.6 1 2.7 2.1 3.2C11 8.5 11 5 12 2z" fill="#ff9a3d"/></svg>',
  logo: '<svg viewBox="0 0 32 32" width="22" height="22"><rect x="7" y="2.5" width="6.5" height="9" rx="2" fill="#ffa24c"/><rect x="18.5" y="5" width="6.5" height="6.5" rx="2" fill="#4db3ff"/><rect x="3.5" y="13" width="25" height="15.5" rx="3.2" fill="#f3f1ec"/><rect x="10" y="13" width="2.6" height="8.5" rx="1" fill="#12151c"/><rect x="15.4" y="13" width="2.6" height="8.5" rx="1" fill="#12151c"/><rect x="20.8" y="13" width="2.6" height="8.5" rx="1" fill="#12151c"/></svg>',
  video: svg('<rect x="3" y="6" width="12.5" height="12" rx="3"/><path d="M15.5 10.5l5-3v9l-5-3"/>'),
  folder: svg('<path d="M3 8a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  sliders: svg('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>'),
  play: '<svg viewBox="0 0 24 24"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4.2" height="14" rx="1.4" fill="currentColor"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.4" fill="currentColor"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><rect x="5" y="5" width="2.6" height="14" rx="1.1" fill="currentColor"/><path d="M19 6v12a1 1 0 0 1-1.55.83l-8.4-6a1 1 0 0 1 0-1.66l8.4-6A1 1 0 0 1 19 6z" fill="currentColor"/></svg>',
  next: '<svg viewBox="0 0 24 24"><rect x="16.4" y="5" width="2.6" height="14" rx="1.1" fill="currentColor"/><path d="M5 6v12a1 1 0 0 0 1.55.83l8.4-6a1 1 0 0 0 0-1.66l-8.4-6A1 1 0 0 0 5 6z" fill="currentColor"/></svg>',
  repeat: svg('<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4.5V9h4.5"/>'),
  step: svg('<path d="M3.5 19h5.5v-5h5.5V9H20V5"/><path d="M17 7.5l3-3 3 3" transform="translate(-1.5 0)"/>'),   /* Treppe: Ton für Ton weiter */
  stepc: svg('<path d="M19.6 9.2A8 8 0 1 1 15.3 4.7"/><path d="M15.6 2.4l.2 3.9-3.8.9"/><circle cx="12" cy="12.4" r="2.1" fill="currentColor" stroke="none"/>'),   /* 6.5.0 Referenz: Kreispfeil mit Punkt (Ton für Ton) */
  listen: svg('<circle cx="12" cy="12" r="8.6"/><path d="M6.6 12.6c1-2.4 2-2.4 2.9 0s1.9 2.4 2.9 0 1.9-2.4 2.9 0 .9 1.2 1.4 1"/>'),   /* 6.5.0 Referenz: Kreis mit Welle (Mithören) */
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/>'),
  back: svg('<path d="M15 5l-7 7 7 7"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  handR: svg('<path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'),
  handL: svg('<g transform="translate(24 0) scale(-1 1)"><path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>'),
  hands2: '<svg viewBox="0 0 44 24" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 22.5C6.5 21.5 5.2 19.5 4.8 17.5L2.2 11.2C1.8 10 3.3 9.3 4 10.4L6.4 14.2 6.2 4.5C6.2 3 8.4 3 8.5 4.5L9.4 11.6 10.6 2.8C10.8 1.3 13 1.4 12.9 2.9L12.6 11.4 14.9 3.9C15.3 2.5 17.3 2.9 17 4.4L15.6 12.2 18.6 7.2C19.3 6 21 6.8 20.5 8.1L17.6 15.8C16.9 19.6 15.2 22.5 12 22.5Z" stroke="#FFA45C"/><path d="M8.5 22.5C6.5 21.5 5.2 19.5 4.8 17.5L2.2 11.2C1.8 10 3.3 9.3 4 10.4L6.4 14.2 6.2 4.5C6.2 3 8.4 3 8.5 4.5L9.4 11.6 10.6 2.8C10.8 1.3 13 1.4 12.9 2.9L12.6 11.4 14.9 3.9C15.3 2.5 17.3 2.9 17 4.4L15.6 12.2 18.6 7.2C19.3 6 21 6.8 20.5 8.1L17.6 15.8C16.9 19.6 15.2 22.5 12 22.5Z" stroke="#B48CFF" transform="translate(44 0) scale(-1 1)"/></svg>',   /* 6.5.0 Einführung: zwei Neon-Umrisshände mit gespreizten Fingern wie im Referenzbild */
  hands: svg('<path d="M6.2 20.5c-2 0-3.4-1.5-3.6-3.4l-.6-4.6c-.1-.7.9-.9 1.1-.2l.9 2.6V6.6a.9.9 0 0 1 1.8 0v5.2V4.8a.9.9 0 0 1 1.8 0v7V5.6a.9.9 0 0 1 1.8 0v6.6V7.4a.9.9 0 0 1 1.8 0v8.3c0 2.7-2 4.8-4.8 4.8z" stroke="#FF9A4D"/><path transform="translate(24 0) scale(-1 1)" d="M6.2 20.5c-2 0-3.4-1.5-3.6-3.4l-.6-4.6c-.1-.7.9-.9 1.1-.2l.9 2.6V6.6a.9.9 0 0 1 1.8 0v5.2V4.8a.9.9 0 0 1 1.8 0v7V5.6a.9.9 0 0 1 1.8 0v6.6V7.4a.9.9 0 0 1 1.8 0v8.3c0 2.7-2 4.8-4.8 4.8z" stroke="#A97BFF"/>', 'stroke-width="1.5"'),
  star: '<svg viewBox="0 0 24 24"><path d="M12 2.6l2.85 5.9 6.45.86-4.72 4.48 1.2 6.4L12 17.1l-5.78 3.14 1.2-6.4L2.7 9.36l6.45-.86z" fill="currentColor"/></svg>',
  heart: svg('<path d="M12 20s-7-4.4-9-8.6C1.6 8.3 3.6 5 6.9 5c2 0 3.4 1.1 5.1 3 1.7-1.9 3.1-3 5.1-3 3.3 0 5.3 3.3 3.9 6.4C19 15.6 12 20 12 20z"/>'),
  expand: svg('<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/>'),
  power: svg('<path d="M12 3v8"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0"/>'),   /* Paket U 17.12.: Beenden in der vollen Leiste */
  loop: svg('<path d="M17 3l3 3-3 3"/><path d="M20 6H9a5 5 0 0 0-5 5"/><path d="M7 21l-3-3 3-3"/><path d="M4 18h11a5 5 0 0 0 5-5"/>'),
  chart: svg('<path d="M4 20V11M10 20V5M16 20v-6M22 20H2"/>'),
  gear: svg('<circle cx="12" cy="12" r="3.2"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4.9a7.6 7.6 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.4a7.6 7.6 0 0 0-2.6 1.5l-2.4-.9-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-.9a7.6 7.6 0 0 0 2.6 1.5l.4 2.4h4l.4-2.4a7.6 7.6 0 0 0 2.6-1.5l2.4.9 2-3.4z"/>'),
  library: svg('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
  music: svg('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
  home: svg('<path d="M3.5 11L12 4l8.5 7"/><path d="M5.5 9.5V20h4.5v-6h4v6h4.5V9.5"/>'),
  user: svg('<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/>'),
  trophy: svg('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4.5a3.5 3.5 0 0 0 3.6 4M16 6h3.5a3.5 3.5 0 0 1-3.6 4M12 13v4M8.5 20h7M10 17h4v3h-4z"/>'),
  skip: svg('<path d="M5 5.5l7 6.5-7 6.5zM12.5 5.5l7 6.5-7 6.5z"/>'),
  search: svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>'),
  list: svg('<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01" stroke-width="2.6"/>'),
  grid: svg('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>'),
  x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  cloudoff: svg('<path d="M3 3l18 18"/><path d="M8.5 7.3A6 6 0 0 1 17.6 10a4 4 0 0 1 2.9 6.2"/><path d="M17 19H7a4.5 4.5 0 0 1-1.2-8.8"/>'),
  gauge: svg('<path d="M4.5 17a8.5 8.5 0 1 1 15 0"/><path d="M12 13l4-5"/><circle cx="12" cy="13" r="1.4" fill="currentColor"/>'),
  sprout: svg('<path d="M12 21v-8"/><path d="M12 13c0-4 3-7 8-7 0 4-3 7-8 7z"/><path d="M12 15c0-3-2.5-5.5-7-5.5 0 3 2.5 5.5 7 5.5z"/>'),
  bolt: svg('<path d="M13 2.5L4.5 14H11l-1 7.5 8.5-11.5H12z"/>'),
  sparkle: svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>'),
  hourglass: svg('<path d="M6 3h12M6 21h12M7 3v3a5 5 0 0 0 10 0V3M7 21v-3a5 5 0 0 1 10 0v3"/>'),
  eye: svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  wave: svg('<path d="M3 12h2.5l2-6 3 12 3-9 2 6 1.5-3H21"/>'),
  phone: svg('<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M11 18.5h2"/>'),
  trash: svg('<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>'),
  edit: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
  more: svg('<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>'),
  playc: svg('<circle cx="12" cy="12" r="9.5"/><path d="M10 8.4v7.2l5.8-3.6z" fill="currentColor" stroke="none"/>'),
  cal: svg('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>')   /* Fortschritt: Tage mit Übung */
};
Array.prototype.forEach.call(document.querySelectorAll('[data-i]'), function (el) { el.insertAdjacentHTML('afterbegin', ICO[el.dataset.i] || ''); });
function setPlayIcon(paused) { var b = $('play'), n = paused ? 'Abspielen' : 'Pause'; b.innerHTML = paused ? ICO.play : ICO.pause; if (b.title !== n) { b.title = n; b.setAttribute('aria-label', n); } }   /* 26.12. (Fund F41): hieß für Vorleseprogramme auch beim Spielen „Abspielen“ */

/* ============ Tastatur-Geometrie (88 Tasten) ============ */
var FIRST = 21, LAST = 108, TW = 52;
var isBlack = [], wl = [];
(function () {
  var w = 0, m;
  for (m = FIRST; m <= LAST; m++) {
    var blk = [1, 3, 6, 8, 10].indexOf(m % 12) >= 0;
    isBlack[m] = blk;
    if (!blk) { wl[m] = w; w++; }
  }
  var shift = { 1: -0.08, 3: 0.08, 6: -0.10, 8: 0, 10: 0.10 };
  for (m = FIRST; m <= LAST; m++) if (isBlack[m]) wl[m] = wl[m - 1] + 1 + shift[m % 12] - 0.29;
})();
var NAMES_DE = ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'B', 'H'], NAMES_EN = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'], NAMES = NAMES_DE;
var KTS = window.KTSprache || {}, KTt = window.KTt || function (s) { return s; };   /* Sprachschicht (ktsprache.js): fehlt sie in einer alten Seite, bleibt alles deutsch */
function mixc(a, b, t) { return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)]; }
function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
var WHITE = [255, 255, 255], BLACK = [0, 0, 0];
/* ============ Themen: jedes Lied hat eine Stimmung mit eigenem Farbpaar der Hände (ktthemes.js) ============ */
var KTT = window.KTThemes;
var COLS = { R: {}, L: {} };
/* THM: aktives Thema, Farben der Bühne und ein weicher Übergang von 0,6 s zwischen zwei Themen */
var THM = { key: '', from: null, to: null, t0: -9, dur: 0.6, ui: [164, 107, 255], bg: [18, 14, 31], sp: null };
function themeColors(key) {
  var t = KTT.THEMES[key] || KTT.THEMES[KTT.DEFAULT];
  return { L: KTT.rgb(t.L), R: KTT.rgb(t.R), ui: KTT.rgb(t.ui), bg: KTT.rgb(t.bg), sp: t.sp ? KTT.rgb(t.sp) : null };
}
function setCols(c) {
  ['L', 'R'].forEach(function (k) {
    var o = COLS[k], rgb = c[k]; o.rgb = rgb; o.light = mixc(rgb, WHITE, 0.55); o.dark = mixc(rgb, BLACK, 0.45); o.mid = mixc(rgb, BLACK, 0.2);
    o.hex = '#' + rgb.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  });
  THM.ui = c.ui; THM.bg = c.bg; THM.sp = c.sp;
}
function lerpCols(a, b, f) {
  return { L: mixc(a.L, b.L, f), R: mixc(a.R, b.R, f), ui: mixc(a.ui, b.ui, f), bg: mixc(a.bg, b.bg, f), sp: b.sp ? mixc(a.sp || b.sp, b.sp, f) : null };
}
/* Welches Thema gilt: fest in den Einstellungen, sonst für dieses Lied gewählt, sonst automatisch erkannt */
function themeKeyFor(id) {
  var g = S.set.theme;
  if (g && g !== 'auto' && KTT.THEMES[g]) return g;
  if (!id) return KTT.DEFAULT;
  try {
    var own = localStorage.getItem('kt:theme:' + id); if (own && KTT.THEMES[own]) return own;
    var au = localStorage.getItem('kt:themeauto:' + id); if (au && KTT.THEMES[au]) return au;
  } catch (e) {}
  return KTT.DEFAULT;
}
function applyTheme(instant, force) {
  var key = force || themeKeyFor(S.demo ? '' : S.songId), to = themeColors(key);
  if (key === THM.key && !instant) return;
  var now = performance.now() / 1000;
  if (instant || !THM.to) { THM.from = to; THM.t0 = -9; setCols(to); THM.cur = to; }
  else { THM.from = THM.cur || THM.to; THM.t0 = now; }
  THM.to = to; THM.key = key;
  var ui = to.ui, st = { setProperty: function (k, v) { document.documentElement.style.setProperty(k, v); document.body.style.setProperty(k, v); } };   /* Wurzel: --L2/--R2 rechnen dort; Body: schlägt die Neon-Vorgaben */
  st.setProperty('--lh', '#' + to.L.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''));
  st.setProperty('--rh', '#' + to.R.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''));
  st.setProperty('--ac', ui.join(','));
  st.setProperty('--acL', mixc(ui, WHITE, 0.4).join(','));
  st.setProperty('--acD', mixc(ui, BLACK, 0.45).join(','));
  st.setProperty('--acDD', mixc(ui, BLACK, 0.65).join(','));
  st.setProperty('--bgD', mixc(to.bg, BLACK, 0.4).join(','));
  /* 6.5.0 Spielansicht nach Referenz: Weinrot für "Beide", gedämpfte Teil-Segmente, Rand am Vorschaubild, Grund unter der Bühne */
  /* Runde 4: Handwahl in Teich und Kristall violett wie auf den Themenbildern, nicht in der Handfarbe (grün, türkis) */
  var selR = (key === 'teich' || key === 'kristall' || key === 'mondnacht') ? [150, 96, 255] : to.R;   /* Runde 14: Mondnacht hat jetzt eine blaue rechte Hand (Referenzbild 6 und 7), die Handwahl bleibt dort violett wie im Bild */
  var rv = mixc(selR, [200, 140, 255], 0.45), sb = [14, 10, 24];
  st.setProperty('--wine', mixc(selR, BLACK, 0.665).join(','));
  st.setProperty('--wine2', mixc(selR, BLACK, 0.635).join(','));
  st.setProperty('--wineB', mixc(rv, WHITE, 0.25).join(','));
  st.setProperty('--seg0', mixc(rv, sb, 0.77).join(','));
  st.setProperty('--seg1', mixc(rv, sb, 0.63).join(','));
  st.setProperty('--segC', mixc(rv, sb, 0.22).join(','));   /* Runde 5: aktive Abschnittsmarke gedämpft wie auf der Referenz (Prüfer: grell) */
  /* Runde 5: Akzent für Abspielkopf, Tempo-Chip und Abschnittsnummern je Thema (Prüfer: überall dasselbe Pink) */
  THM.ph = ({ glut: [226, 68, 133], mondnacht: [156, 60, 252], teich: [94, 247, 200], kristall: [87, 199, 255] })[key] || [226, 68, 133];
  st.setProperty('--ph', THM.ph.join(','));
  THM.wv = mixc(rv, WHITE, 0.12);   /* Paket U 17.12. (Blindset 9: Leiste wirkt wie ein Standard-Abspieler): Wellenfarbe der Zeitleiste je Thema wie auf den Themenbildern */
  if (typeof tlDims === 'object' && tlDims) tlDims.w = -1;
  st.setProperty('--thb', mixc(to.L, BLACK, 0.22).join(','));
  st.setProperty('--stb', mixc(to.bg, [24, 16, 22], 0.5).join(','));
  document.body.dataset.theme = key;
  if (typeof applyFocusUI === 'function') applyFocusUI();
  var sel = document.getElementById('sThemeSong'); if (sel) syncThemeUI();
  dirty();
}
/* jedes Bild: Übergang weiterrechnen */
function themeStep() {
  if (!THM.to || THM.cur === THM.to) return;   /* fertig: nichts neu mischen */
  var f = THM.t0 < 0 ? 1 : clamp((performance.now() / 1000 - THM.t0) / THM.dur, 0, 1);
  f = f * f * (3 - 2 * f);
  THM.cur = f >= 1 ? THM.to : lerpCols(THM.from, THM.to, f);
  setCols(THM.cur);
  if (f < 1) wake = Math.max(wake, 2);
}
/* Automatische Wahl aus dem Vorschaubild des Liedes, nur einmal pro Lied */
function autoTheme(id, url) {
  if (!id || !url) return;
  try { if (localStorage.getItem('kt:themeauto:' + id)) return; } catch (e) { return; }
  var im = new Image();
  im.onload = function () {
    try {
      var c = document.createElement('canvas'), w = 96, h = Math.max(1, Math.round(96 * im.height / im.width)); c.width = w; c.height = h;
      var g = c.getContext('2d'); g.drawImage(im, 0, 0, w, h);
      var k = KTT.pick(g.getImageData(0, 0, w, h).data);
      localStorage.setItem('kt:themeauto:' + id, k);
      if (S.songId === id) applyTheme(false);
    } catch (e) {}
  };
  im.src = url;
}
setCols(themeColors(KTT.DEFAULT));

/* ============ Zustand ============ */
var S = {
  notes: [], events: [], vnotes: [], vevents: [], range: { lo: 14, hi: 34 }, raw: null, file: null, key: '', name: '',
  maxDur: 1, A: null, B: null, loopOn: false, stepOn: false, stopAt: null, speed: 1, focus: 'B', demo: true, backend: '',
  set: { sens: 50, fall: 2.2, hands: true, handStyle: 'ref', fing: false, names: true, fx: true, ghost: false, video: false, width: 'auto', sync: 0, cam: true, split: true, bloom: true, part: true, veil: true, refl: true, bgm: true, rm: 'auto', micfb: true, nameStyle: 'de', speed0: 1 }
};
var SKEY = 'kt:settings:v3';
try { var ss = JSON.parse(localStorage.getItem(SKEY) || 'null'); if (ss && typeof ss === 'object' && !Array.isArray(ss)) for (var k in ss) S.set[k] = ss[k]; } catch (e) {}
if (KTS.en && !(ss && ss.nameStyle)) S.set.nameStyle = 'en';   /* Englisch: Notennamen C D E F G A B, solange nichts anderes gespeichert ist */
S.set.fing = false;
var NTV = { mhL: 5.5, mh: 3.4, gap: 6, fw: 0.9, fm: 0.82, mh2: 2.4, mhL2: 3.0, ww2: 1.0 };   /* Paket B 17.12. (nt2, an; Niveau-Tafel: Noten gedrängt und überlappend): kurze Töne kürzer (Referenz Thema 3 und 5 etwa 1,5 bis 3 Notenbreiten), weiße Noten 1,0 Tastenbreiten (0,92 war dem Blindprüfer zu dünn), damit Nachbarn eine Lücke behalten */   /* 15.12. Noten wie im Vorbild (nt15): Mindesthöhe in Notenbreiten, Abstand zur nächsten Note derselben Taste (pt), Buchstabe höchstens/mindestens so breit */
var RSTV = { kh: 4.5, kc: 0.3, hz: 0.8, ps: 0.38, nf: 1.35, nk: 12, nkm: 2, nkx: 18, nkm2: 0.5, nkx2: 22, hs: 1.35, ty: 0.3, rim: 1.0, gl: 0.5 }, RSTON = false, RSTG = {};
if (!S.set.hs2) { S.set.handStyle = 'photo'; S.set.hs2 = true; }
if (!S.set.st640) { S.set.stage3d = true; S.set.st640 = true; }
if (!S.set.hs650) { S.set.handStyle = 'ref'; S.set.hs650 = true; }   /* 6.5.0: Hände wie auf den Referenzbildern sind Standard; die feine gezeichnete Hand und die 3D-Hand bleiben wählbar */   /* 6.4.0: neue Bühne (feste Notennamen, neue Hände) ist jetzt Standard; der Schalter bleibt als Rückfall */   /* 3.6.1: echte Hand wieder als Standard */
if (!S.set.rs14) { S.set.rstage = true; S.set.hspr = true; S.set.rs14 = true; }   /* 14.12. (Marvin, Karte: „Ja, direkt an“): große Klaviatur und echte Hände für alle an, beide Schalter bleiben in den Einstellungen */
if (!S.set.r610) { S.set.nt15 = true; S.set.ls15 = true; S.set.nsArt = true; S.set.hf15 = true; S.set.lf15 = true; S.set.bgArt = true; S.set.bgvG = 2; S.set.bgvM = 2; S.set.bgvK = 0; S.set.hpart = 'B'; S.set.hfx = true; S.set.r610 = true; }   /* 15.12. 6.6.10 (Marvin 07:46 UTC: „Alles neue ein“): neue Optik für alle an. Hände aus Teilen (B), Licht um die Hände (K), Noten wie im Vorbild (nt15, ls15, lf15, hf15), gemalte Notenstreifen (nsArt), neue Bühnenbilder (bgArt, bgvG/bgvM 2, Kristall bleibt 0). Einmalig umgestellt, jeder Schalter bleibt einzeln zurücknehmbar (Wert in den gespeicherten Einstellungen auf false/''/0 setzen). */
if (!S.set.r611) { S.set.fs15 = true; S.set.r611 = true; }   /* 15.12. 6.6.11 (Marvin 07:46 UTC „Alles neue ein“, Koordinator 08:07): Feinschliff Anschlag an (Mondnacht Hülle löst sich auf + Seidenbänder, Glasrand, Kristallsplitter). Einmalig, zurücknehmbar über fs15 = false. */
if (!S.set.r612) { if (S.set.hpart === 'B' || !S.set.hpart) S.set.hpart = 'D'; S.set.r612 = true; }   /* 15.12. Hand D (ganze Hand aus Marvins Handblatt) als Standard: Blindprüfung Runde 2, 3 Prüfer je Thema, D vor B in Glut 60,5:47,5, Kristall 57,5:50, Mondnacht 60:43. Einmalig; B und die anderen bleiben im Menü wählbar. Wer bewusst A oder C gewählt hat, behält es. */
if (!S.set.r626) { S.set.vp20 = 3; S.set.r626 = true; }   /* 21.12. 6.6.26 (Marvin 00:08 UTC: „Stufe 3 aber haut bisschen leuchten, und mehr cartoon artig/glatt“): Spielansicht wie im Video für alle an (flache Klaviatur, 19-22 Tasten, Hände 4,8 Tasten breit, Hochformat ohne Leisten beim Spielen, glatte Cartoon-Haut mit warmem Leuchten). Einmalig, zurück über vp20 = 0 in den Einstellungen oder ?vp20=0 für einen Aufruf. */
/* 14.12. Startseite Variante A (weniger doppelte Wege, große Fläche „Neues Video“): erst hinter Schalter, Standard aus, bis Marvin Okay sagt. Zum Ansehen: ?startseite=a (an) oder ?startseite=0 (aus), gilt nur für diesen Aufruf. */
if (!S.set.hA14) { S.set.homeA = true; S.set.hA14 = true; }   /* Marvin 14.12. 22:59 UTC: ‚A in noch schöner und ausgefüllter‘. A ist jetzt für alle Standard (einmalig umgestellt), ?startseite=0 zeigt für einen Aufruf die alte Startseite */
var _hA = S.set.homeA === true; try { var _hq = /[?&]startseite=(a|0)\b/.exec(location.search); if (_hq) _hA = _hq[1] === 'a'; }   /* nur für diesen Aufruf, nicht speichern: gespeicherte Einstellungen zählen sonst als „schon benutzt“ und die Einführung fiele weg */ catch (e) {}
document.documentElement.classList.toggle('kt-homeA', _hA);   /* 14.12.: Aufruf-Wert nur in _hA, sonst hätte ein späteres saveSettings ?startseite=0 dauerhaft gespeichert */
/* 26.12. (Paket Technik, befund-funktion Nr 35): Bei vollem Speicher gingen Einstellungen ohne Hinweis verloren, bei gesperrtem Speicher (privater Modus mancher Browser)
   kam gar kein Hinweis. Jetzt einmal je Sitzung deutlich, beim ersten Schreiben, das scheitert, und einmal kurz nach dem Start (speicherProbe). */
var SPSAGT = false;
function speicherSagen(e) {
  if (SPSAGT) return; SPSAGT = true;
  var n = 0; try { n = localStorage.length; } catch (x) {}
  if (isQuota(e) && n > 0) toast('Der Speicher ist voll. Einstellungen und neue Sterne gelten gerade nur, bis du die App schließt. Lösche alte Stücke, dann wird wieder gespeichert.', 'Lieder', function () { showHome(); homeView('lib'); });
  else toast('Hier kann die App gerade nichts speichern, zum Beispiel im privaten Modus. Einstellungen, Sterne und Lieder gelten nur, bis du die App schließt.', 'OK');
}
function speicherProbe() { try { localStorage.setItem('kt:probe', '1'); localStorage.removeItem('kt:probe'); } catch (e) { speicherSagen(e); } }
function saveSettings() { try { localStorage.setItem(SKEY, JSON.stringify(S.set)); } catch (e) { speicherSagen(e); } }
var TXT = { tc: '', nc: '' };   /* zuletzt geschriebene Zeit- und Tonanzeige (13.12.) */
function fmt(t, d) {
  if (t == null || isNaN(t)) return '-';
  /* 13.12.: erst runden, sonst wurde 9,97 s zu „0:010“ (Lernweg im Üben-Blatt) */
  var q = Math.pow(10, d == null ? 1 : d); t = Math.round(t * q) / q;
  var m = Math.floor(t / 60), s = t - m * 60;
  return m + ':' + (s < 10 ? '0' : '') + s.toFixed(d == null ? 1 : d);
}
var toastT = null;
function toast(msg, action, fn) {
  var el = $('toast'); el.textContent = msg;
  if (action) { var b = document.createElement('button'); b.textContent = action; b.onclick = function () { el.style.display = 'none'; if (fn) fn(); }; el.appendChild(b); }
  el.style.display = 'block'; clearTimeout(toastT); toastOrt(el);
  toastT = setTimeout(function () { el.style.display = 'none'; }, action ? 9000 : 3600);
}
/* 26.12. (F30): Meldungen lagen im Spiel über der Handwahl und bei offenem Blatt über dessen Kopf. Jetzt: im Spiel am oberen Rand der Bühne
   (dort sind die Noten noch weit weg), bei einem offenen Blatt im freien Streifen darüber, auf der Startseite wie bisher über der Leiste unten */
function toastOrt(el) {
  el.style.top = ''; el.style.bottom = '';
  try {
    var blatt = document.querySelector('.micdeny .p,.smenu .p,.stfblatt .p'), y = null, einst = false;
    if (!blatt) ['isheet', 'asheet'].some(function (i) { var e = $(i); if (e && !e.hidden) { blatt = e.querySelector('.p'); return true; } return false; });
    if (!blatt) ['xsheet', 'wsheet', 'psheet', 'sheet'].some(function (i) { var e = $(i); if (e && e.style.display === 'block') { blatt = e.querySelector('.p'); einst = i === 'sheet'; return true; } return false; });
    if (blatt) {
      var bt = blatt.getBoundingClientRect().top;
      if (bt < el.offsetHeight + 14) {
        /* kein freier Streifen über dem Blatt. Einstellungen über die ganze Höhe: oben stünde die Meldung auf Pfeil und Titel, also unten wie auf
           der Startseite. Sonst (Querformat: Blatt beginnt knapp unter dem Rand, Üben hat unten seinen Hauptknopf) ganz oben über der Überschrift */
        if (einst && bt < 20) { el.style.top = 'auto'; el.style.bottom = 'calc(env(safe-area-inset-bottom) + ' + (PERF.hud ? 70 : 18) + 'px)'; return; }
        y = 0;
      }
      else y = bt - el.offsetHeight - 8;
    }
    else if (!document.body.classList.contains('home-on')) {
      y = $('stagewrap').getBoundingClientRect().top + 8;
      /* Lektion: nicht auf die Hinweiskarte, sondern knapp darunter. Ohne Karte unter die Zeile „Rechte Hand“ oben links auf der Bühne */
      var lk = $('lkarte'); if (lk) y = Math.max(y, lk.getBoundingClientRect().bottom + 8); else if (lekt() && innerWidth < 520) y += 30;
      /* 26.12. (Prüfung 2, K3): im Querformat lag der Starthinweis genau auf der Hörleiste („C, Spiel jetzt, Ton 1 von 5“). Steht sie da, kommt der Hinweis darunter */
      var mb = $('micbar'); if (mb && !lk && mb.style.display !== 'none' && mb.offsetHeight) y = Math.max(y, mb.getBoundingClientRect().bottom + 8);
    }
    if (y != null) { el.style.bottom = 'auto'; el.style.top = 'max(calc(env(safe-area-inset-top) + 6px), ' + Math.round(y) + 'px)'; }
  } catch (e) {}
}
var wake = 120;
function dirty() { wake = 120; }

/* ============ Demo-Stück für die leere Ansicht ============ */
var DEMO_LEN = 16;
function makeDemo() {
  var N = [], ch = [[48, 52, 55], [45, 48, 52], [41, 45, 48], [43, 47, 50]];
  var mel = [[72, 76, 79, 76], [72, 76, 81, 76], [72, 77, 81, 77], [74, 77, 79, 83]];
  for (var rep = 0; rep < 2; rep++) for (var b = 0; b < 4; b++) {
    var t0 = (rep * 4 + b) * 2, c = ch[b];
    N.push({ s: t0, e: t0 + 0.9, p: c[0] - 12, a: 0.7 });
    c.forEach(function (p) { N.push({ s: t0 + 1, e: t0 + 1.9, p: p, a: 0.7 }); });
    mel[b].forEach(function (p, i) { N.push({ s: t0 + i * 0.5, e: t0 + i * 0.5 + 0.45, p: p + (rep ? 0 : 0), a: 0.7 }); });
  }
  return N;
}

/* 26.12. (Endprüfung 10): War kt:lib unlesbar (kaputter Text), startete die App mit leerer Liste, und das nächste Speichern überschrieb den Rest.
   Jetzt wird der unlesbare Text zuerst weggesichert (kt:lib:unlesbar) und die Liste aus den gespeicherten Noten (kt:song:v7:…) neu aufgebaut.
   Sterne zählen aus dem gespeicherten Fortschritt. Lektionen gehören nicht in die Liste. Läuft einmal beim Laden, vor jedem Speichern. */
var LIBRETT = -1;
/* 27.12. (Runde 6, W4 d): Scheiterte der Neuaufbau am vollen Speicher, blieb kt:lib unlesbar, die App zeigte eine leere Liste, und das nächste Speichern (ein Import,
   ein Löschen) schrieb eine Teilliste über den unlesbaren Text, ohne dass er gerettet war. Jetzt bleibt die neu aufgebaute Liste im Arbeitsspeicher (LIBNEU) und gilt
   für die Sitzung: libList liest sie, libSave ändert sie und versucht sie zu sichern. Dabei gilt: erst die Rettung des unlesbaren Texts (kt:lib:unlesbar), dann die Liste.
   Eine kürzere Liste als die neu aufgebaute wird nie ohne Rettung geschrieben. Passt es nicht, bleibt kt:lib unberührt, und der nächste Start baut wieder neu auf.
   LIBROH: der unlesbare Text, LIBRK: freier Rettungsschlüssel ('-' = liegt schon gerettet, '' = alle fünf belegt), LIBNEU0: Kennungen der neu aufgebauten Liste. */
var LIBNEU = null, LIBROH = '', LIBRK = '', LIBNEU0 = [], LIBNT = 0;
/* 26.12. (Prüfung 2, W4): Die neu aufgebaute Liste sagte Falsches. a) Eigene Videos, die noch in der App liegen, standen als „Video fehlt“ da: Jetzt fragt die App
   nach dem Aufbau, welche Videos gespeichert sind (libRettVideos). b) Sterne zählten „allB“ mit (8 statt 5) und kannten die Stufen nicht: jetzt wie libTouch und
   besteStufe. c) Der eigene Name ging verloren, obwohl er im unlesbaren Text noch stand: Was dort lesbar ist (Name, zuletzt geöffnet), wird übernommen.
   d) Bei vollem Speicher scheiterte der Aufbau ohne ein Wort: Jetzt macht die App Platz (Bühnenfotos entstehen neu) und sagt es, wenn es trotzdem nicht geht.
   e) Eine ältere Rettung unter kt:lib:unlesbar wird nie überschrieben, ein neuer Schaden bekommt einen eigenen Schlüssel (kt:lib:unlesbar:2 bis :5). */
(function () {
  try {
    var roh = localStorage.getItem('kt:lib'); if (roh == null) return;
    var heil = false; try { heil = Array.isArray(JSON.parse(roh)); } catch (e) {}
    if (heil) return;
    var RK = '', ri, rk;
    for (ri = 1; ri <= 5 && !RK; ri++) { rk = 'kt:lib:unlesbar' + (ri > 1 ? ':' + ri : ''); var da = localStorage.getItem(rk); if (da === roh) RK = '-'; else if (da == null) RK = rk; }
    var rett = function () { if (!RK || RK === '-') return RK === '-'; try { localStorage.setItem(RK, roh); return true; } catch (e) { return false; } }, gerettet = rett();
    /* was im unlesbaren Text noch lesbar ist: ganze Einträge, und Kennung mit Name auch aus einem abgeschnittenen */
    var ALT = {}, zahl = function (q) { return typeof q === 'number' && isFinite(q) && q > 0; };
    try { (roh.match(/\{[^{}]*\}/g) || []).forEach(function (t) { try { var o = JSON.parse(t); if (o && typeof o.id === 'string' && !ALT[o.id]) ALT[o.id] = o; } catch (e) {} }); } catch (e) {}
    try { roh.replace(/"id":"((?:[^"\\]|\\.)*)","name":"((?:[^"\\]|\\.)*)"/g, function (_, a, b) { try { var i = JSON.parse('"' + a + '"'), n = JSON.parse('"' + b + '"'); if (!ALT[i]) ALT[i] = { id: i, name: n }; } catch (e) {} return ''; }); } catch (e) {}
    var L = [], jetzt = Date.now();
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i); if (!k || k.indexOf('kt:song:v7:') !== 0) continue;
      var id = k.slice(11), m = /^(.+):(\d+)$/.exec(id); if (!m || /^Sammlung - lektion-\d/.test(id)) continue;
      var got = 0, tot = 0;
      ['', 's1:', 's2:', 's3:'].forEach(function (st) {
        try { var pr = JSON.parse(localStorage.getItem('kt:prog:' + st + id) || 'null'); if (!pr || !pr.st) return; var g = 0, t = pr.n > 0 ? pr.n * 9 : 0; for (var q in pr.st) if (q !== 'allB') g += +pr.st[q] || 0;
          if (st === '') { got = g; tot = t; } else if (t > 0 && g / t > (tot ? got / tot : 0)) { got = g; tot = t; } } catch (e) {}
      });
      var o = ALT[id] || {}, nm = typeof o.name === 'string' && o.name ? o.name.slice(0, 200) : prettyName(m[1]);
      L.push({ id: id, name: nm, file: m[1], size: +m[2], type: typeof o.type === 'string' && o.type ? o.type : 'video/mp4', t: zahl(o.t) ? o.t : jetzt, added: zahl(o.added) ? o.added : jetzt, got: got, tot: tot, saved: /^Sammlung - /.test(m[1]) });
    }
    L.sort(function (a, b) { return b.t - a.t; });
    var js = JSON.stringify(L), steht = false;
    try { localStorage.setItem('kt:lib', js); steht = true; }
    catch (e) {
      /* Speicher voll: die eben geschriebene Rettung und die Bühnenfotos (entstehen neu) machen Platz, die Liste geht vor */
      try { if (gerettet && RK !== '-') { localStorage.removeItem(RK); gerettet = false; } heroPurge(''); localStorage.setItem('kt:lib', js); steht = true; } catch (e2) {}
      if (steht && !gerettet) gerettet = rett();
    }
    if (!steht) {
      LIBRETT = -2; SPSAGT = true;   /* die allgemeine Meldung „Speicher voll“ käme sonst gleich danach und würde diese hier verdecken */
      LIBNEU = L; LIBROH = roh; LIBRK = gerettet ? '-' : RK; LIBNEU0 = L.map(function (x) { return x.id; });
      setTimeout(libRettVideos, 0);
      setTimeout(function () { try { toast('Deine Liederliste ist beschädigt, und der Speicher ist voll. Die App zeigt sie neu aufgebaut, kann sie aber erst speichern, wenn Platz ist. Deine Noten sind noch gespeichert.', 'Lieder', function () { showHome(); homeView('lib'); }); } catch (e) {} }, 3000);
      return;
    }
    LIBRETT = L.length;
    setTimeout(libRettVideos, 0);
    setTimeout(function () { try { toast(LIBRETT === 1 ? 'Deine Liederliste war beschädigt. Die App hat sie neu aufgebaut: 1 Stück mit seinen Noten ist wieder da.' : 'Deine Liederliste war beschädigt. Die App hat sie neu aufgebaut: ' + LIBRETT + ' Stücke mit ihren Noten sind wieder da.', 'OK'); } catch (e) {} }, 3000);
  } catch (e) {}
})();
/* gilt die Liste aus dem Arbeitsspeicher noch? Nur solange kt:lib der unlesbare Text von vorhin ist (eine eingespielte Sicherung schreibt kt:lib selbst) */
/* 27.12. (Runde 7): Schreibt jemand anderes kt:lib (eingespielte Sicherung, „Wieder aufnehmen“), fiel der unlesbare Text ohne Rettung aus dem Arbeitsspeicher.
   Jetzt wird die Rettung an dieser Stelle noch einmal versucht. Die Sicherung liest und schreibt in diesem Zustand die Liste, die die App zeigt (KTCore.libLies). */
function libNeuAn() { if (!LIBNEU) return false; var r = null; try { r = localStorage.getItem('kt:lib'); } catch (e) {} if (r !== LIBROH) { if (LIBRK && LIBRK !== '-') { try { localStorage.setItem(LIBRK, LIBROH); LIBRK = '-'; } catch (e) {} } LIBNEU = null; return false; } return true; }
function libLies() { return libNeuAn() ? JSON.parse(JSON.stringify(LIBNEU)) : readArr('kt:lib'); }
/* die Liste aus dem Arbeitsspeicher sichern. Liefert true, wenn sie in kt:lib steht */
function libNeuSichern() {
  if (!libNeuAn()) return true;
  var js = JSON.stringify(LIBNEU), da = {}, ok = false, hatte = LIBRK === '-' || !LIBRK, key = LIBRK;
  LIBNEU.forEach(function (x) { da[x.id] = 1; }); var kurz = LIBNEU0.some(function (id) { return !da[id]; });
  var rett = function () { if (LIBRK === '-' || !LIBRK) return true; try { localStorage.setItem(LIBRK, LIBROH); LIBRK = '-'; return true; } catch (e) { return false; } }, ger = rett();
  if (!ger && kurz) return false;   /* eine kürzere Liste nie ohne Rettung */
  try { localStorage.setItem('kt:lib', js); ok = true; } catch (e) {}
  if (!ok && ger && !hatte && !kurz) {   /* vollständige Liste: sie geht vor (wie beim Start). Rettung kurz weg, Liste schreiben, Rettung wieder versuchen */
    try { localStorage.removeItem(key); LIBRK = key; localStorage.setItem('kt:lib', js); ok = true; } catch (e) {}
    rett();
  }
  if (!ok) return false;
  rett();   /* die vollständige Liste steht: die Rettung noch einmal versuchen (der unlesbare Text liegt noch im Arbeitsspeicher) */
  LIBRETT = LIBNEU.length; LIBNEU = null; return true;
}
/* welche Videos liegen noch in der App? Nach dem Neuaufbau einmal nachsehen und in der Liste vermerken, sonst stünde dort „Video fehlt“ */
function libRettVideos() {
  try {
    libDB().then(function (db) { return new Promise(function (res) { var q = db.transaction('v').objectStore('v').getAllKeys(); q.onsuccess = function () { res(q.result || []); }; q.onerror = function () { res([]); }; }); }).then(function (K) {
      var L = libList(), n = 0; L.forEach(function (x) { if (!x.saved && K.indexOf(x.id) >= 0) { x.saved = true; n++; } });
      if (n) { if (libNeuAn()) LIBNEU = L; else libSave(L); try { renderLib(); } catch (e) {} }
    }).catch(function () {});
  } catch (e) {}
}
/* ============ Datei laden ============ */
var objUrl = null;
function openFile(f, direct) {
  if (!f) return;
  if (midiOn(f)) { showImport(f); return; }   /* 28.12.: Abo-Grenze und volle Liste prüft midiLos, erst dort steht die Kennung des Stücks fest */
  if (!songCached(f) && aboSperre(f, direct)) return;   /* 13.12.: Abo-Grenze, solange ABO.an aus ist, ohne Wirkung */
  if (libVollFrage(f, function () { openFile(f, direct); })) return;   /* 26.12. (F18): erst fragen, dann das Import-Fenster */
  if (!direct && !songCached(f)) { showImport(f); return; }
  openFileGo(f);
}
/* 26.12. (F18): Beim 151. Stück flog das am längsten nicht geöffnete samt Noten und Sternen heraus, nur eine Meldung danach. Jetzt fragt die App
   vorher, nennt das Stück und seine Sterne, und ohne Ja kommt das neue Stück nicht dazu. Liefert true, wenn gefragt wird (dann öffnet erst das Ja). */
/* 26.12. (Endprüfung 1): „Entfernen“ löschte das alte Stück sofort. Brach man danach den Import ab oder scheiterte die Analyse, war es samt Noten und
   Sternen weg und kein neues da. Jetzt merkt sich das Ja nur, welches Stück gehen soll (LIBWEG). Es geht erst, wenn das neue sicher gespeichert ist
   (libWegJetzt aus saveSong und libAdd). Abbruch, Fehler oder ein Neustart mitten im Import lassen das alte Stück liegen. */
var LIBWEG = null;
function libWegJetzt() {
  var w = LIBWEG; if (!w || !S.songId || w.fuer !== S.songId) return;
  if (!libList().some(function (x) { return x.id === w.fuer; })) return;   /* das neue steht noch nicht sicher in der Liste */
  LIBWEG = null; if (w.weg !== S.songId) libRemove(w.weg);
}
function libVollFrage(f, weiter) {
  var id = f.name + ':' + f.size, L = libList();
  if (LIBWEG && LIBWEG.fuer !== id) LIBWEG = null;
  if (LIBWEG) { if (L.some(function (x) { return x.id === LIBWEG.weg; })) return false; LIBWEG = null; }   /* für dieses Stück ist die Frage schon mit Ja beantwortet */
  if (L.length < LIBMAX || L.some(function (x) { return x.id === id; }) || (window.KTLektion && KTLektion.von(id))) return false;
  var fv = favList(), kand = L.filter(function (x) { return x.id !== S.songId && fv.indexOf(x.id) < 0; }).sort(function (a, b) { return (a.t || 0) - (b.t || 0); })[0];
  if (!kand) { S.nameOverride = null; toast('Deine Liste ist voll (' + LIBMAX + ' Stücke) und alle sind Favoriten. Lösche unter „Lieder“ ein Stück oder nimm bei einem das Herz weg, dann ist Platz für das neue.', 'OK'); return true; }   /* mit Knopf: bleibt stehen, bis man es gelesen hat */
  var nm = S.nameOverride, own = BSP.own, st = kand.got || 0;
  confirmDlg('Deine Liste ist voll',
    st === 1 ? 'In die Liste passen ' + LIBMAX + ' Stücke. Damit das neue Platz hat, muss „' + kand.name + '“ gehen. Du hast es am längsten nicht geöffnet. Seine Noten und sein Stern gehen dabei verloren.'
      : st > 1 ? 'In die Liste passen ' + LIBMAX + ' Stücke. Damit das neue Platz hat, muss „' + kand.name + '“ gehen. Du hast es am längsten nicht geöffnet. Seine Noten und seine ' + st + ' Sterne gehen dabei verloren.'
        : 'In die Liste passen ' + LIBMAX + ' Stücke. Damit das neue Platz hat, muss „' + kand.name + '“ gehen. Du hast es am längsten nicht geöffnet und noch keine Sterne darin gesammelt.',
    'Entfernen', function () { LIBWEG = { weg: kand.id, fuer: id }; S.nameOverride = nm; BSP.own = own; try { weiter(); } finally { BSP.own = false; } }, 'Behalten');
  S.nameOverride = null;
  return true;
}
function openFileGo(f) {
  if (libVollFrage(f, function () { openFileGo(f); })) return;
  closeSongLayers();
  /* 22.12. (Gegenprüfung): ein noch laufender Import endet hier immer. Sonst schrieb er seine Töne in das Stück, das inzwischen offen ist, und speicherte sie dort */
  BK.gen++; bpStop(); S.scan = S.preset = null; busy(false); impMarkOff();
  if (objUrl) URL.revokeObjectURL(objUrl);
  objUrl = URL.createObjectURL(f);
  v.src = objUrl; S.speed = S.set.speed0 || 1; v.playbackRate = S.speed;
  VORP = null; S.korr = null; S.fwl = null; S.zw = null; S.noPreset = false; S.demo = false; S.presetRev = null; S.presetWeg = false; S.presetUpd = false; S.erk = null; S.diag = null; S.vidHands = null; S.vidHandsOk = false; S.file = f; S.name = f.name; S.key = 'kt:song:v7:' + f.name + ':' + f.size;
  S.notes = []; S.raw = null; S.orig = null; S.um = 0; S.ped = 0; S.s3 = null; S.still = KTStill(f.name); S.basis = smVon(f.name).basis || 3; S.ton = window.KTTonart ? KTTonart.lies(f.name + ':' + f.size) : 0; S.stufe = stufeLesen(f.name + ':' + f.size) || (f.name === BSP_FILE ? bspStufe(f.name + ':' + f.size) : S.basis); S.A = S.B = null; S.loopOn = false; S.stepOn = false; S.stopAt = null; S.focus = 'B';
  S.songId = f.name + ':' + f.size; var _known = libList().filter(function (x) { return x.id === S.songId; })[0]; S.isNew = !_known;
  setSongName(S.nameOverride || (_known && _known.name) || prettyName(f.name)); SEC = []; if (P.active) pracStop(); BK.later = null; libAdd(f); S.nameOverride = null;
  $('empty').style.display = 'none'; homeOn(false); awakeSet(true); awakeSync();
  captureThumb(objUrl, S.songId); applyTheme(false); autoTheme(S.songId, thumbOf(S.songId));
  syncSpeedUI(); applyFocusUI();
  var frisch = f.ktFrisch; f.ktFrisch = false;   /* 28.12.: Hände im Blatt der Noten-Datei neu gewählt, dann gilt die neue Wahl */
  if (!frisch && loadSong()) {
    finishNotes(false); progStempel();
    if (RESTORE && RESTORE.id === S.songId) { var rt = RESTORE.t, go2 = function () { seekDisp(rt); updateUI(); dirty(); }; RESTORE = null; if (v.readyState >= 1 && v.duration) go2(); else v.addEventListener('loadedmetadata', go2, { once: true }); toast('Weiter, wo du warst'); setTimeout(function () { if (S.file === f) erkHinweis(); }, 3800); }
    else if (!erkHinweis()) toast('Gespeicherte Noten geladen');
  }
  else { finishNotes(false); if (BSP.own || S.still) bspLoad(f); else analyze(); }
  if (S.basis < 3 && !S.s3) KTSammlung.schwer(smVon(f.name).id).then(function (n) { if (S.file === f) { S.s3 = n; if (S.stufe === 3) { stufeAnwenden(); updateUI(); dirty(); } } }, function () { if (S.file === f && S.stufe === 3) { S.stufe = S.basis; stufeZeigen(); toast('Die schwere Fassung braucht beim ersten Mal kurz Internet.'); } });
  tonAus(false);
  dirty();
}
/* 13.12. (Old Doll): Stand der Erkennung, mit dem ein Stück erkannt wurde, je Weg (v = aus den Video-Blöcken, t = Tonerkennung).
   Ton 2 und Video 2: Erkennung beim Import (PR 26). Video 3: Hände im Video unter farbigem Licht, Rauch, breite Blöcke, Akkordbilder.
   Ältere Stücke (ohne Marke oder mit kleinerer Zahl) bekommen beim Öffnen einmal den Hinweis „Neu analysieren“: Marvin hatte Old Doll mit der
   alten Erkennung importiert, und die Bibliothek hätte die alten Töne und Hände für immer behalten. */
/* 13.12. (Old Doll 2, Video 4 / Ton 3): Auslesen auch, wenn das Handy das Video nicht abspielt (Bild für Bild), Erkennungsbericht. Marvin hatte
   den Hinweis „Neu analysieren“ übersehen (verschwand nach Sekunden) und sah weiter die alten Noten: ältere Stücke werden jetzt beim Öffnen
   einmal von selbst neu erkannt; „Abbrechen“ behält die alten Noten. */
/* 27.12. (Marvin 04:59: „die noten stimmen nicht komplett (auxh bei aria math z.b.)“, Video 5): Blöcke mit hellen Flecken im Muster gaben Geistertöne
   auf der schwarzen Nachbartaste, Tonwiederholungen mit sich berührenden Blöcken verschmolzen zu einem langen Ton, ein Block zwischen zwei Spalten
   zählte doppelt (ktvideo.js, Extractor.add). An seinem Video gemessen: 32 falsche oder fehlende Töne von 1342 auf 4, keiner mehr auf der falschen Taste. Stücke aus Videos werden
   beim nächsten Öffnen einmal von selbst neu erkannt, „Abbrechen“ und „Vorige Noten“ führen zurück. */
var ERK_VER = { v: 5, t: 3 }, OHR_VER = { v: 6, t: 7 };
/* 27.12. (Marvin 19:54: „springt manchmal komisch ... einige Noten von der falschen Hand“): Sind im Video echte Hände zu sehen, hält die App
   jetzt fest, was dort klar zu sehen ist (ktvideo.js, handsNeu, hc 2). Vorher war das nur ein Hinweis mit Gewicht 2, und die Hand-KI hat ihn
   überstimmt: Bei Aria Math lag das halbe Glissando in der linken Hand, die an der Stelle weit weg im Bass war. Die Hand-KI füllt weiter alles,
   was das Video nicht klar zeigt. Gemessen an seinem Video, drei Importe: 14 Töne in der falschen Hand auf 0 bis 1 (von 1235 an Standbildern
   geprüften). Rückfall: ?handfest=0 (alte Zuteilung aus dem Video, nichts steht fest). Der Schalter wirkt beim Erkennen: Ein schon gespeichertes Stück
   behält seine Hände, bis man es mit dem Schalter neu analysiert. */
var HANDFEST = !/[?&]handfest=0\b/.test(location.search);
/* 22.12.: Klavier-KI (ktki.js, klavier-ki.bin) statt der allgemeinen Tonerkennung. Gemessen an 36 Aufnahmen mit zwei verschiedenen Klavieren:
   Töne 87,9 auf 96,9 %, Old Doll nur aus dem Ton 83 auf 94 %. Seit 22.12. an (Marvins Ja per Karte). Rückfall: S.set.ki22 = false, für einen Aufruf ?ki=0.
   Stand der Erkennung mit der Klavier-KI: t4. Klappt sie auf einem Gerät nicht, rechnet die bisherige weiter und der Bericht nennt den Grund. */
var KI_Q = (/[?&]ki=([01])/.exec(location.search) || [])[1];
function kiOn() { return KI_Q ? KI_Q === '1' : S.set.ki22 !== false; }
/* 28.12.2026 (Marvin 15:22: „finde endlich einen Weg, dass das richtig gut funktioniert“): genaue Ton-KI (ktohr.js) vor der Klavier-KI. Gemessen nur aus dem Ton:
   sein Aria-Math-Video 209 auf 33 Fehler von 1342 Tönen, Old Doll fehlend 1 von 962. Bei Videos mit fallenden Noten prüft sie jetzt jeden Ton aus dem Bild gegen
   den Ton (KTNotes.abgleich). Stand der Erkennung damit: v6 (Bild und Ton) und t7 (nur Ton), ältere Stücke werden beim Öffnen einmal neu erkannt.
   Rückfall: S.set.ohr28 = false, für einen Aufruf ?ohr=0. Klappt sie auf einem Gerät nicht oder ist es zu langsam, rechnet die Klavier-KI wie bisher. */
var OHR_Q = (/[?&]ohr=([01])/.exec(location.search) || [])[1];
function ohrOn() { return kiOn() && typeof WebAssembly === 'object' && (OHR_Q ? OHR_Q === '1' : S.set.ohr28 !== false); }
/* 28.12.2026 Seite „Noten prüfen“ (ktpruefen.js). An seit 29.12. (Marvins Karte 13:11 „Ja, einschalten“). Rückfall: S.set.pruef28 = false, für einen Aufruf ?pruefen=0 */
var PRUEF_Q = (/[?&]pruefen=([01])/.exec(location.search) || [])[1];
function pruefOn() { return !!window.KTPruefen && (PRUEF_Q ? PRUEF_Q === '1' : S.set.pruef28 !== false); }
/* 28.12.2026 Noten-Dateien (.mid, ktmididatei.js): jeder Ton steht genau drin, nichts wird erkannt. An seit 29.12. (Marvins Karte 13:11 „Ja, einschalten“).
   Rückfall: S.set.midi28 = false, für einen Aufruf ?midi=0. Solche Stücke tragen den Stand m1 und werden nie neu erkannt */
var MIDI_Q = (/[?&]midi=([01])/.exec(location.search) || [])[1];
function midiDateiAn() { return !!window.KTMidiDatei && (MIDI_Q ? MIDI_Q === '1' : S.set.midi28 !== false); }
function midiOn(f) { return midiDateiAn() && KTMidiDatei.ist(f); }
function pruefListe() { return pruefOn() && !S.demo && !S.still && !S.presetRev ? window.KTPruefen.stellen(S.orig || S.notes, S.zw) : []; }
/* Berichtigungen von Hand überleben „Neu analysieren“: auf die frischen Noten anwenden, bevor Hände und Finger verteilt werden */
function korrAnwenden() {
  if (!S.korr || !S.korr.length || !window.KTPruefen) return;
  window.KTPruefen.anwenden(S.notes, S.korr);
  if (S.zw) S.zw = S.zw.filter(function (z) { return !S.korr.some(function (k) { return k.p === z.p && Math.abs(k.s - z.s) < 0.13; }); });
}
/* 30.12.2026 eigene Finger (ktfinger.js, Schalter finger30 an, Rückfall ?finger30=0): S.fwl sind die gewählten, n.fw steht am Ton. FSV zählt mit, damit Hand und Fingersatz neu gerechnet werden */
var FSV = 0;
function finger30On() { return !!window.KTFinger && KTFinger.an(S.set); }
function fingerFest() { if (!finger30On() || !(S.fwl || FSV)) return; FSV++; KTFinger.anwenden(S.notes, S.demo ? null : S.fwl, S.um); }
function pruefOeffnen() {
  if (S.demo || !S.notes.length || !window.KTPruefen) return; v.pause();
  if (S.orig) { S.notes = S.orig; S.orig = null; }   /* geprüft werden immer alle Töne, nicht die vereinfachte Stufe */
  var id = S.songId, fwl = (S.fwl || []).slice();
  window.KTPruefen.oeffnen({ finger: finger30On() ? { L: fwl, rechne: function () { FSV++; KTFinger.anwenden(S.notes, fwl, 0); handPlans(); } } : null, noten: S.notes, zweifel: S.zw, korr: S.korr || [], datei: S.file, video: isVideoFile(S.file), name: songName(), farben: { L: getComputedStyle(document.body).getPropertyValue('--left').trim() || '#FFA04C', R: getComputedStyle(document.body).getPropertyValue('--right').trim() || '#5DB9FF' }, fertig: function (neu, K, rest, fneu) {
    if (S.songId !== id) return;
    if (neu) { S.korr = K.length ? K : null; S.zw = rest.length ? rest : null; S.notes.forEach(function (n) { n.f = null; }); }
    if (fneu) S.fwl = fwl.length ? fwl : null;
    finishNotes(false);
    if (neu || fneu) { saveSong(); toast(S.erk === 'm1' ? 'Gespeichert' : 'Gespeichert. Deine Änderungen bleiben auch nach „Neu analysieren“.'); }
  } });
}
/* Grund merken. Nur nicht geladen (kein Netz) heißt nicht, dass es auf diesem Gerät nie geht: beim nächsten Öffnen neu versuchen, sofern Netz da ist (erkAlt) */
function kiAus(msg) {
  if (!S.diag) return; S.diag.kiaus = String(msg || '').slice(0, 120);
  if (/fetch|network|load failed|importScripts/i.test(S.diag.kiaus)) S.diag.kinetz = 1;
}
function ohrAus(msg) {
  if (!S.diag) return;
  S.diag.ohraus = String(msg || '').slice(0, 120);
  if (/fetch|network|load failed|importScripts|: [45]\d\d$/i.test(S.diag.ohraus)) S.diag.kinetz = 1;
}
/* Bis 27.12. behielten ältere Stücke aus dem Ton ihre Noten. Seit 28.12. (Marvin 15:22: „dass das dann auch immer funktioniert“) erneuert die App jedes ältere
   eigene Stück beim nächsten Öffnen einmal von selbst, auch die beiden mit der alten eingebauten Liste (PRESET_WEG). „Vorige Noten“ führt zurück.
   Hat jemand an einem Stück Noten von Hand berichtigt (S.korr), bleibt es stehen, bis man selbst „Neu analysieren“ tippt. Ging die Ton-KI auf diesem Gerät nicht
   (ohraus), gilt der Stand davor, nur ohne Netz wird es später nochmal versucht. */
function erkAlt() {
  if (S.demo || !S.notes.length || S.korr || navigator.onLine === false) return false;   /* ohne Netz fehlt womöglich die Ton-KI, dann wäre das Neue nicht besser */
  if (S.presetWeg) return true;
  if (S.presetRev || S.erk === 'm1') return false;
  var m = /^([vt])(\d+)$/.exec(S.erk || ''), D = S.diag, V = ohrOn() && !(D && D.ohraus && !D.kinetz) ? OHR_VER : ERK_VER;
  if (m && D && D.kinetz && +m[2] < OHR_VER[m[1]]) return true;
  return !m || +m[2] < V[m[1]];
}
/* Der Versuch gilt erst als erledigt, wenn er zu Ende ging. Schließt man die App mittendrin, kommt er beim nächsten Öffnen wieder, höchstens dreimal */
function erkFertig() { var k = 'kt:erkHint:' + S.songId; try { var x = localStorage.getItem(k); if (x && x.indexOf('~') > 0) localStorage.setItem(k, x.split('~')[0]); } catch (e) {} }
function erkMarke() { return ERK_VER.v + '.' + ERK_VER.t + (ohrOn() ? '.' + OHR_VER.v + '.' + OHR_VER.t : '') + (S.diag && S.diag.kinetz ? 'n' : ''); }
function erkHinweis() {
  if (ERKRUHE && ERKRUHE !== S.songId) ERKRUHE = '';
  if (ERKRUHE || !erkAlt() || !S.file) return false;
  var k = 'kt:erkHint:' + S.songId, ver = erkMarke();
  try {
    var war = (localStorage.getItem(k) || '').split('~'), n = war[0] === ver ? (war.length > 1 ? +war[1] || 0 : 9) : 0; if (n >= 3) return false;
    if (!platzFuer((localStorage.getItem(S.key) || '').length * 2 + 4000)) return false;   /* ohne Platz für „Vorige Noten“ nicht von selbst neu erkennen */
    localStorage.setItem(k, ver + '~' + (n + 1));
  } catch (e) {}
  var f = S.file; toast('Die Erkennung ist besser geworden. Das Stück wird neu erkannt.');
  setTimeout(function () { if (S.file === f && getComputedStyle($('busy')).display === 'none') { BK.auto = true; BK.autoV = S.presetWeg || /^v/.test(S.erk || ''); reanalyzeNow(); } }, 1200);
  return true;
}
function reanalyzeNow() { if (S.file) { S.noPreset = true; vorMerk(); try { localStorage.removeItem('kt:backend'); } catch (e) {} analyze(); } else toast('Erst ein Video wählen'); }
/* 27.12. (Marvin 05:07: „Wieso kann ich aria math nicht neu analysieren lassen?“): Bis zum 12.12. lieferte die App für zwei Videos eine eingebaute Notenliste mit
   (Paket F hat sie entfernt). Wer so ein Video davor geladen hatte, trägt die Liste noch im Speicher, mit der Marke „eingebaut“. Für eingebaute Listen
   versteckt die Seite „Dieses Stück“ das Neu-Analysieren, hier also bei einem eigenen Video, dessen Liste es gar nicht mehr gibt. Solche Stücke gelten
   jetzt als eigene: „Neu analysieren“ ist da. Seit 28.12. werden sie beim Öffnen auch von selbst einmal neu erkannt (erkAlt): Marvin sah an Aria Math weiter
   falsche Hände und Noten, und genau in dieser alten Liste stehen 13 Töne in der falschen Hand und 25 fehlen, die meisten nach Sekunde 48. */
var PRESET_WEG = { 'aria-math': 1, 'beanie': 1 };
/* Vorige Noten: Neu analysieren ersetzte die Noten ohne Weg zurück, auch wenn das Ergebnis schlechter war (bei den entfernten Listen wären die alten Noten
   für immer weg). Jetzt merkt sich die App vor jedem Neu-Analysieren die gespeicherten Noten des Stücks und
   zeigt auf der Seite „Dieses Stück“ die Zeile „Vorige Noten“, solange sie sich von den jetzigen unterscheiden. Zurückholen tauscht: der Weg geht in beide Richtungen.
   Seit 28.12. hat jedes Stück seinen Platz: das zuletzt neu analysierte in kt:vor, bis zu acht frühere in kt:vor:<Stück>. Ist der Speicher voll, gehen
   erst die Bühnenfotos, dann die älteste Sicherung (saveSong). */
function vorLies(id) {
  var gut = function (k) { try { var o = JSON.parse(localStorage.getItem(k) || 'null'); return o && typeof o.id === 'string' && typeof o.d === 'string' ? o : null; } catch (e) { return null; } }, o = gut('kt:vor');
  return id && !(o && o.id === id) ? gut('kt:vor:' + id) : o;
}
function vorPlaetze() { var r = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^kt:vor:/.test(k)) r.push(k); } } catch (e) {} return r; }
/* Passt noch so viel in den Speicher? Bühnenfotos machen Platz, die lassen sich neu malen */
function platzFuer(n) {
  for (var i = 0; i < 2; i++) { try { localStorage.setItem('kt:platz', new Array(n + 1).join('x')); localStorage.removeItem('kt:platz'); return true; } catch (e) { try { localStorage.removeItem('kt:platz'); } catch (e2) {} if (!isQuota(e) || !heroPurge(S.songId)) return false; } }
  return false;
}
function vorAlt() { var L = vorPlaetze().map(function (k) { var t = 0; try { t = JSON.parse(localStorage.getItem(k)).t || 0; } catch (e) {} return [t, k]; }).sort(function (a, b) { return a[0] - b[0]; }); if (!L.length) return false; localStorage.removeItem(L[0][1]); return true; }   /* die älteste Sicherung geht zuerst */
function vorPlatz(k, w) { for (;;) { try { localStorage.setItem(k, w); return true; } catch (e) { if (!isQuota(e) || !(heroPurge(S.songId) || vorAlt())) return false; } } }
function vorSetz(d) {
  var o = vorLies();
  if (o && o.id !== S.songId) {
    vorPlatz('kt:vor:' + o.id, JSON.stringify(o)); if (vorPlaetze().length > 8) vorAlt();
  }
  localStorage.removeItem('kt:vor:' + S.songId);
  vorPlatz('kt:vor', JSON.stringify({ id: S.songId, t: Date.now(), d: d }));
}
/* Gemerkt wird beim Start (VORP), festgehalten erst, wenn wirklich andere Noten gespeichert werden (vorFest aus saveSong). Bricht man die Analyse ab
   oder scheitert sie, bleibt der Platz, wie er war: sonst überschriebe ein abgebrochener zweiter Versuch die einzigen alten Noten mit den jetzigen */
var VORP = null;
function vorMerk() { VORP = null; if (S.still || S.demo || !S.songId) return; try { var d = localStorage.getItem(S.key); if (d) VORP = { id: S.songId, d: d }; } catch (e) {} }
function vorFest(js) {
  var p = VORP; if (!p || p.id !== S.songId) return;
  try { if (JSON.stringify(JSON.parse(p.d).n) === JSON.stringify(JSON.parse(js).n)) return; VORP = null; vorSetz(p.d); } catch (e) { VORP = null; }
}
function vorDa() {
  var o = vorLies(S.songId); if (!o || o.id !== S.songId || S.still || S.demo) return false;
  try { var a = JSON.parse(o.d), b = JSON.parse(localStorage.getItem(S.key) || 'null'); return !!(a && a.n && a.n.length && b && b.n && JSON.stringify(a.n) !== JSON.stringify(b.n)); } catch (e) { return false; }
}
var ERKRUHE = '';   /* dieses Stück hat seine vorigen Noten zurück: nicht von selbst wieder neu erkennen */
function vorTausch() {
  var o = vorLies(S.songId), f = S.file, jetzt = null; if (!o || o.id !== S.songId || !f) return;
  try { jetzt = localStorage.getItem(S.key); } catch (e) {}
  try { localStorage.setItem(S.key, o.d); } catch (e) { storeFull(e); return; }
  try { if (jetzt) vorSetz(jetzt); } catch (e) {}
  VORP = null; ERKRUHE = S.songId; openFileGo(f);
  try { localStorage.setItem('kt:erkHint:' + S.songId, erkMarke()); } catch (e) {}
  toast('Die vorigen Noten sind wieder da.');
}
/* Stand der eingebauten Tonlisten (songs.js). Wird eine Liste korrigiert, steigt die Zahl: gespeicherte alte Fassungen werden dann ersetzt. */
/* 12.12. (Paket F): nur noch gemeinfreie Beispiel-Stücke mit selbst erzeugten Noten (tests/beispiel-lieder). Ältere Speicher ohne Marke werden nicht mehr zugeordnet. */
var PRESET_REV = { 'fuer-elise': 1, 'praeludium-c': 1 }, PRESET_OLD_N = {};
function saveSong() {
  var ab = typeof P === 'object' && P && P.active && P.ab && P.ab[2] === S.songId ? P.ab : [S.A, S.B];   /* 26.12. (Fund F22): Anfang und Ende einer laufenden Übung nicht als eigene Schleife speichern */
  if (S.still && !S.demo) { try { localStorage.setItem(S.key, JSON.stringify({ v: 2, sm: 1, A: ab[0], B: ab[1] })); } catch (e) {} libWegJetzt(); return; }   /* Noten der Sammlung kommen aus der App, nicht aus dem Speicher */
  if (S.demo || !S.notes.length) return;   /* 12.12.: leere Notenlisten nicht speichern (sonst blieb ein Eintrag ohne Töne in der Bibliothek) */
  var js = JSON.stringify({
    v: 2, pr: S.presetRev || null, ev: S.presetRev ? null : (S.erk || null), dg: S.diag && S.diag.weg ? S.diag : null, n: (S.orig || S.notes).map(function (n) { var r = [+n.s.toFixed(3), +n.e.toFixed(3), n.p, +n.a.toFixed(2), n.h, n.f, n.hx ? 1 : 0]; var hs = typeof n.hs === 'number' && isFinite(n.hs); if (hs || n.u) r.push(hs ? +n.hs.toFixed(1) : null); if (n.u) r.push(n.u); return r; }), A: ab[0], B: ab[1], hk: S.hki ? 1 : 0, kr: S.korr && S.korr.length ? S.korr : undefined, fw: S.fwl && S.fwl.length ? S.fwl : undefined, zw: S.zw && S.zw.length ? S.zw : undefined
  });
  /* 27.12. (Runde 6, W3): Das offene Stück hat keinen Platz bekommen (UNGES). Solange die Liste voll ist, werden seine Noten nicht lose gespeichert */
  if (UNGES === S.songId && !libList().some(function (x) { return x.id === S.songId; }) && libList().length >= LIBMAX) { ungesSag(); return; }
  vorFest(js);
  try { localStorage.setItem(S.key, js); }
  catch (e) {
    /* 13.12. (Prüfer): Bühnenfotos (je bis 150 KB) füllten den Speicher, dann fehlten nach dem Neustart die Noten neuer Stücke.
       Noten gehen vor: erst die Bühnenfotos anderer Stücke wegwerfen (werden bei Bedarf neu gemacht), dann nochmal. */
    /* 28.12. (Prüfer): danach die gemerkten vorigen Noten, die ältesten zuerst und nur so viele wie nötig. Vorher flogen alle auf einmal, noch vor den Fotos */
    while (isQuota(e) && (heroPurge(S.songId) || vorAlt() || vorLies() && (localStorage.removeItem('kt:vor'), true))) { try { localStorage.setItem(S.key, js); libWegJetzt(); return; } catch (e2) { e = e2; } }
    if (isQuota(e) && libTausch(js)) return;
    if (isQuota(e) && UNGES === S.songId) { ungesSag(); return; }
    storeFull(e); return;
  }
  libWegJetzt();   /* 26.12. (Endprüfung 1): erst jetzt, mit gespeicherten Noten, macht das alte Stück Platz */
  if (UNGES === S.songId) {   /* jetzt war Platz: das Stück kommt mit seinem Namen in die Liste. Passt der Eintrag nicht, bleiben auch die Noten nicht lose liegen */
    var drin = function () { return libList().some(function (x) { return x.id === S.songId; }); };
    if (!drin() && S.file) libAdd(S.file);
    if (!drin()) { try { localStorage.removeItem(S.key); } catch (e3) {} ungesSag(); return; }
    UNGES = ''; try { renderLib(); } catch (e4) {}
    toast('Jetzt ist Platz: „' + SONGNAME + '“ ist gespeichert.');
  }
}
/* 27.12. (Runde 6, W3): Kennung des offenen Stücks, das keinen Platz im Speicher bekommen hat. Es lebt nur im Arbeitsspeicher, bis Platz ist.
   Die Meldung sagt das klar und führt zur Liederliste. Wird dort ein Stück gelöscht, speichert die App das offene sofort nach (libRemove). */
var UNGES = '';
function ungesSag() {
  if (Date.now() - STF < 20000) return; STF = Date.now();
  toast('Der Speicher ist voll. Dieses Stück bleibt nur, bis du die App schließt oder ein anderes Stück öffnest. Schaff Platz, dann speichert die App es.', 'Platz schaffen', function () { showHome(); homeView('lib'); });
}
/* 26.12. (Prüfung 2, W3): Volle Liste und voller Speicher. Das Ja zu „Entfernen“ wirkte nicht: Die neuen Noten passten nicht mehr in den Speicher, also blieb das alte
   Stück liegen (es geht erst, wenn das neue sicher steht), die Liste hatte 151 Einträge und das neue Stück 0 Noten. Jetzt macht das alte Stück hier wirklich Platz:
   alles, was zu ihm gespeichert ist, kurz im Arbeitsspeicher merken, entfernen und die neuen Noten speichern. Klappt das, geht das alte Stück ganz (Liste, Video).
   Klappt es auch so nicht, kommt das alte vollständig zurück, das neue verlässt die Liste (sonst stünde es ohne Noten da) und die App sagt es ehrlich.
   Nie beide verlieren, nie mehr als LIBMAX Einträge, nie ein Eintrag ohne Noten. Liefert true, wenn der Fall hier erledigt ist (gespeichert oder mit eigener Meldung abgelehnt). */
function libTausch(js) {
  var w = LIBWEG; if (!w || !S.songId || w.fuer !== S.songId || w.weg === S.songId) return false;
  var L = libList(), alt = L.filter(function (x) { return x.id === w.weg; })[0], neuDrin = L.some(function (x) { return x.id === w.fuer; }); if (!alt) return false;
  var MK = {}, k, i, ok = false, neu = S.songId;
  try { for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (k && k.indexOf('kt:') === 0 && k !== 'kt:lib' && k.slice(-w.weg.length - 1) === ':' + w.weg) MK[k] = localStorage.getItem(k); } } catch (e) {}
  try { for (k in MK) localStorage.removeItem(k); localStorage.setItem(S.key, js); ok = true; } catch (e) {}
  if (ok) {
    if (neuDrin) { libWegJetzt(); return true; }
    LIBWEG = null; libRemove(w.weg); if (S.file) libAdd(S.file);   /* schon die Liste mit dem neuen Eintrag passte nicht in den Speicher: erst jetzt ist Platz dafür */
    return true;
  }
  try { localStorage.removeItem(S.key); } catch (e) {}
  for (k in MK) { try { localStorage.setItem(k, MK[k]); } catch (e) {} }
  LIBWEG = null; if (neuDrin) libRemove(neu);
  STF = Date.now(); UNGES = neu;
  toast('Der Speicher ist voll. „' + alt.name + '“ bleibt deshalb in deiner Liste. Das neue Stück bleibt nur, bis du die App schließt oder ein anderes Stück öffnest. Schaff Platz, dann speichert die App es.', 'Platz schaffen', function () { showHome(); homeView('lib'); });
  return true;
}
function heroPurge(keepId) {
  var n = 0;
  try { for (var i = localStorage.length - 1; i >= 0; i--) { var k = localStorage.key(i); if (k && /^kt:hero(T)?:/.test(k) && k.slice(k.indexOf(':', 3) + 1) !== keepId) { localStorage.removeItem(k); n++; } } } catch (e) {}
  return n > 0;
}
/* 12.12. (Import härten): Speicher voll wurde still verschluckt, das Stück fehlte nach dem Neustart ohne Hinweis */
var STF = 0;
function isQuota(e) { return !!e && (e.name === 'QuotaExceededError' || e.code === 22 || e.code === 1014 || /quota/i.test(String(e.message || e.name || ''))); }
function storeFull(e) {
  if (e && !isQuota(e)) return;
  if (Date.now() - STF < 20000) return; STF = Date.now();
  toast('Speicher voll: Neues wird nicht gespeichert. Lösche alte Stücke.', 'Lieder', function () { showHome(); homeView('lib'); });
}
function loadSong() {
  try {
    var d = JSON.parse(localStorage.getItem(S.key) || 'null');
    if (d && d.sm && S.still) { S.A = d.A; S.B = d.B; }
    if (!d || !d.n || !d.n.length) return false;
    /* aus einer eingebauten Liste, die inzwischen korrigiert wurde: neu laden (alte Speicher ohne Marke erkennt man an der Tonzahl) */
    var pid = d.pr ? d.pr.split(':')[0] : PRESET_OLD_N[d.n.length], prev = d.pr ? +d.pr.split(':')[1] : 1;
    if (pid && PRESET_REV[pid] && prev < PRESET_REV[pid]) { S.presetUpd = true; return false; }
    S.presetRev = d.pr || null; S.presetWeg = !!(d.pr && PRESET_WEG[d.pr.split(':')[0]]); S.erk = d.ev || null; S.diag = d.dg || null; S.hki = !!d.hk; S.korr = d.kr && d.kr.length ? d.kr : null; S.fwl = window.KTFinger && d.fw ? KTFinger.rein(d.fw) : null; S.zw = d.zw && d.zw.length ? d.zw : null;
    S.notes = d.n.map(function (r) { var n = { s: r[0], e: r[1], p: r[2], a: r[3], h: r[4], f: r[5], hx: !!r[6] }; if (typeof r[7] === 'number') n.hs = r[7]; if (r[8]) n.u = r[8]; return n; });   /* 26.12.: achter Wert = Sicherheit der Hand (über 0 rechts, unter 0 links), fehlt bei älteren Stücken */
    S.A = d.A; S.B = d.B; return true;
  } catch (e) { return false; }
}

/* ============ Analyse (KI-Tonerkennung) ============ */
var BACKEND_TXT = { video: 'aus den Video-Blöcken', liste: 'geprüfte Notenliste', wasm: 'schneller Rechenweg', gpu: 'Grafikchip', gpu2: 'Grafikchip (sicherer Modus)', cpu: 'Prozessor (langsam)' };
function loadScript(src) {
  return new Promise(function (res, rej) {
    var s = document.createElement('script'); s.src = src; s.onload = res;
    s.onerror = function () { rej(new Error('Konnte ' + src + ' nicht laden')); };
    document.head.appendChild(s);
  });
}
function ensureEngine() {
  if (window.BP) return Promise.resolve();
  /* erst holen (gibt bei Stillstand auf), dann ausführen. bp.bundle.js sucht seinen Rechenkern neben der eigenen Adresse, darum danach als normales Skript aus dem Zwischenspeicher */
  return KTNetz.skript('model-data.js').then(function () { return KTNetz.hol('bp.bundle.js'); }).then(function () { return loadScript('bp.bundle.js'); });
}
function decode(ab) {
  var AC = window.AudioContext || window.webkitAudioContext, ac = new AC();
  return new Promise(function (res, rej) {
    var p = ac.decodeAudioData(ab, res, rej); if (p && p.catch) p.catch(rej);
  }).then(function (b) { try { ac.close(); } catch (e) {} return b; }, function () {
    try { ac.close(); } catch (e) {}
    throw new Error('Der Ton dieses Videos konnte nicht gelesen werden (Format nicht unterstützt).');
  });
}
var songsP = null;
function findPreset(dur) {
  if (S.noPreset) return Promise.resolve(null);
  songsP = songsP || KTNetz.skript('songs.js').catch(function () { songsP = null; });
  return songsP.then(function () {
    var L = window.KT_SONGS || [];
    /* Paket F: eigene Beispiel-Stücke nur bei passender Länge UND passendem Dateinamen, damit fremde Aufnahmen gleicher Länge nie eine falsche Liste bekommen */
    var nm = ((S.file && S.file.name) || '').toLowerCase();
    for (var i = 0; i < L.length; i++) if (Math.abs(L[i].dur - dur) < (L[i].tol || 0.35) && (!L[i].match || L[i].match.some(function (m) { return nm.indexOf(m) >= 0; }))) return L[i];
    return null;
  });
}
/* 12.12. (Import härten): Tonerkennung im Hintergrund-Rechenstrang. Vorher stand die App bei einem 8-Minuten-Stück gut 3 Minuten still
   (KI im Vordergrund gut 70 s, Herausziehen der Noten über 100 s), „Abbrechen“ reagierte nicht. Jetzt: KI in ktbpw.js, Noten mit ktnotes.js
   (gleiches Ergebnis, Sekundenbruchteile), Abbrechen beendet den Strang sofort. Ohne Hintergrund-Strang (sehr alte Geräte) alter Weg. */
var BPW = { w: null, ohne: null };   /* ohne(): ohne den Ton weitermachen, die Noten aus dem Bild stehen schon fest */
/* Die Ton-KI braucht je Rechenstrang gut 200 MB. Stürzt die Seite dabei ab, steht die Marke kt:ohrlauf beim nächsten Mal noch da: Dann rechnet das Gerät mit halb so
   vielen Strängen, nach einem Absturz mit nur einem bis zur nächsten Fassung der App ohne die Ton-KI. Nach je drei guten Läufen darf es wieder einer mehr sein.
   Kein Absturz sind ein zweiter Tab (der hält die Sperre kt-ohr), selbst geschlossen und im Hintergrund beendet (dann ist die Marke weg). */
var OHRL = null;
function ohrMax(neu) {
  try { if (neu) { localStorage.setItem('kt:ohrmax', JSON.stringify(neu)); return neu; } var o = JSON.parse(localStorage.getItem('kt:ohrmax') || 'null'); if (o && o.v === VERSION && typeof o.n === 'number') return o; } catch (e) {}
  return null;
}
function ohrMarke(an) { try { if (an && OHRL) localStorage.setItem('kt:ohrlauf', String(OHRL.n || 0)); else localStorage.removeItem('kt:ohrlauf'); } catch (e) {} }
/* cb(Stränge): 0 = das Gerät entscheidet, -1 = hier nicht */
function ohrStart(cb) {
  var war = false;
  function los(sperre) {
    war = true; var m = ohrMax(), alt = null; if (sperre === null) { cb(m ? m.n || -1 : 0); return null; }   /* rechnet gerade in einem anderen Tab */
    try { alt = localStorage.getItem('kt:ohrlauf'); } catch (e) {}
    if (alt != null) m = ohrMax({ v: VERSION, n: (+alt || 2) >> 1, gut: 0 });
    if (m && !m.n) { ohrMarke(false); cb(-1); return null; }
    return new Promise(function (ende) { OHRL = { n: m ? m.n : 0, ende: ende }; if (!document.hidden) ohrMarke(true); cb(OHRL.n); });
  }
  if (navigator.locks && navigator.locks.request) navigator.locks.request('kt-ohr', { ifAvailable: true }, los).catch(function () { if (!war) los(); }); else los();
}
function ohrEnde(gut) {
  if (!OHRL) return; var m = ohrMax(); ohrMarke(false); OHRL.ende(); OHRL = null;
  if (gut && m && m.n) ohrMax({ v: VERSION, n: m.gut >= 2 && m.n < 4 ? m.n + 1 : m.n, gut: m.gut >= 2 ? 0 : m.gut + 1 });
}
window.addEventListener('pagehide', function () { if (OHRL) ohrMarke(false); });
document.addEventListener('visibilitychange', function () { if (OHRL) ohrMarke(!document.hidden); });
function bpStop() { ohrEnde(false); BPW.ohne = null; if (BPW.w) { try { BPW.w.terminate(); } catch (e) {} BPW.w = null; } }
function bpRun(pcm, th, onP, onBk, onKi) {
  return new Promise(function (res, rej) {
    var w; try { w = new Worker('ktbpw.js'); } catch (e) { rej({ noWorker: true, e: e }); return; }
    bpStop(); BPW.w = w; BPW.ohne = function () { bpStop(); res(null); }; var started = false, si = 0;
    try { si = parseInt(localStorage.getItem('kt:backend'), 10) || 0; } catch (e) {}
    w.onmessage = function (ev) {
      var m = ev.data || {};
      if (m.t === 'loaded') started = true;
      else if (m.t === 'bk') { if (m.n && OHRL) { OHRL.n = m.n; if (!document.hidden) ohrMarke(true); } onBk(m.id); }
      else if (m.t === 'ohraus') { ohrEnde(false); onKi && onKi(m.t, m.msg); }
      else if (m.t === 'kilad' || m.t === 'kiaus' || m.t === 'ohrlad') onKi && onKi(m.t, m.msg);
      else if (m.t === 'netz') KTNetz.tot(m.u, m.ja);
      else if (m.t === 'lad') onKi && onKi('lad', m);
      else if (m.t === 'p') onP(m.p);
      else if (m.t === 'ls') { try { if (m.v == null) localStorage.removeItem(m.k); else localStorage.setItem(m.k, m.v); } catch (e) {} }
      else if (m.t === 'done' && m.N) { ohrEnde(true); bpStop(); var N = [], a = m.N; for (var i = 0; i < a.length; i += 5) N.push({ s: a[i], e: a[i + 1], p: a[i + 2], g: a[i + 3], v: a[i + 4] }); N.nah = []; for (i = 0, a = m.nah; i < a.length; i += 3) N.nah.push({ s: a[i], p: a[i + 1], g: a[i + 2] }); res({ raw: { ohr: 1, N: N, backend: 'wasm' }, backend: 'wasm' }); }
      else if (m.t === 'done') { bpStop(); res({ raw: { F: m.F, O: m.O, n: m.n, ki: m.ki || 0, backend: m.backend }, notes: m.notes, backend: m.backend }); }
      else if (m.t === 'err') { bpStop(); rej(started && !/Tonerkennung nicht m/.test(m.msg) ? impErr(m.mem ? 'speicher' : /network: /.test(m.msg) ? 'netz' : 'ki', m.msg) : { noWorker: true, e: m.msg }); }
    };
    w.onerror = function (e) { e.preventDefault && e.preventDefault(); bpStop(); rej(started ? impErr('ki', (e && e.message) || 'Worker') : { noWorker: true, e: e && e.message }); };
    var los = function (n) {
      if (BPW.w !== w) { ohrEnde(false); return; }   /* inzwischen abgebrochen */
      if (n < 0 && onKi) onKi('ohraus', 'auf diesem Gerät abgestürzt');
      w.postMessage({ cmd: 'run', tot: Object.keys(KTNetz.TOT), pcm: pcm, start: si, fail: window.__BP_FAIL || null, th: th, ki: kiOn(), nurKi: !!S.scan, ohr: n != null && n >= 0, straenge: n > 0 ? n : 0, nurOhr: !!S.scan && !cutKeys(S.scan), grenze: S.scan ? 200 : 420 });
    };
    if (ohrOn()) ohrStart(los); else los(null);
  });
}
function impErr(code, msg) { var e = new Error(msg || code); e.code = code; return e; }
/* 13.12.2026 (Erkennung beim Import, gemessen an 16 selbst erzeugten Aufnahmen mit bekannten Tönen): Rahmen-Schwelle 0,3 statt 0,4 minus ...,
   Mindest-Stärke 0,3 statt 0,45, Mindest-Dauer 60 statt 120 ms, Zusammenlegen gleicher Töne nur unter 60 statt 120 ms. Vorher fielen leise
   Töne, Akkordtöne und schnelle Läufe weg (Trefferquote 64 %). Töne ohne eigenen Anschlag nur noch ab Empfindlichkeit 75. */
function sensTh() { var sv = S.set.sens / 100; return { onset: 0.7 - 0.4 * sv, frame: 0.3 - 0.2 * sv, minLen: 5, melodia: sv >= 0.75 }; }
/* Geprüfte Tonliste übernehmen (Import eines erkannten Stücks und eingebautes Beispiel) */
function usePreset(p) {
  S.raw = null; S.erk = null; S.backend = p.src === 'eigen' ? 'liste' : 'video'; setSongName(p.name); S.presetRev = p.id + ':' + (PRESET_REV[p.id] || 1);
  S.ped = p.ped || 0;
  /* Sammlung aus Noten (24.12.): [Anfang, Ende, Taste, Hand 0/1, Stärke], die Hände stehen im Notensatz und gelten fest */
  if (S.still) { S.notes = p.n.map(function (r) { return { s: r[0], e: r[1], p: r[2], a: r[4], h: r[3] ? 'R' : 'L', hx: true }; }); return; }
  S.notes = p.n.map(function (r) { return { s: r[0], e: r[1], p: r[2], a: 0.9, h: r[3] || null, fe: r[4] || 0, hx: !!r[5] }; });
}
/* 22.12.: Für Elise ist eingebaut. Vorher lief trotzdem der ganze Import („Video importieren“, „Tastatur im Video wird gesucht“) und der Ton wurde
   entschlüsselt, nur um die Länge zu vergleichen. Jetzt kommt die Tonliste direkt, die Bühne steht sofort. Fehlt die Liste, läuft der alte Weg. */
/* 26.12.: Lektion erst vorstellen, wenn auch die Spur zum Springen bereit ist */
/* 26.12. (F51): Kam die Länge der Tonspur spät oder gar nicht (langsames Gerät, Fehler beim Laden), blieb die Lektion ohne Karte stehen. Jetzt wartet die App
   höchstens 2,5 s darauf und stellt die Lektion dann trotzdem vor. Die Noten sind da, die Tonspur kommt nach */
function bspBereit(f) {
  var war = false, los = function () { if (war) return; war = true; clearTimeout(uhr); v.removeEventListener('loadedmetadata', los); v.removeEventListener('error', los); if (S.file === f) KTLektion.bereit(); }, uhr = 0;
  if (v.readyState >= 1 && v.duration) { los(); return; }
  v.addEventListener('loadedmetadata', los); v.addEventListener('error', los); uhr = setTimeout(los, 2500);
}
function bspLoad(f) {
  songsP = songsP || KTNetz.skript('songs.js').catch(function () { songsP = null; });
  (S.still ? KTSammlung.noten(smVon(f.name).id) : songsP).then(function (d) {
    if (S.file !== f) return;
    var sm = window.KTSammlung && KTSammlung.ausId(f.name), pid = sm ? sm.id : 'fuer-elise', p = d && d.n ? d : (window.KT_SONGS || []).filter(function (x) { return x.id === pid; })[0];
    if (!p) { analyze(); return; }
    usePreset(p); finishNotes(true); progStempel(); saveSong(); dirty(); stufeTempo(); if (lekt()) { bspBereit(f); return; }
    if (RESTORE && RESTORE.id === S.songId) { var rt = RESTORE.t, go2 = function () { seekDisp(rt); updateUI(); dirty(); }; RESTORE = null; if (v.readyState >= 1 && v.duration) go2(); else v.addEventListener('loadedmetadata', go2, { once: true }); }
  }).catch(function () { toast('Beim ersten Mal braucht das Stück kurz Internet. Danach geht es auch offline.'); });
}
function analyze() {
  var f = S.file; if (!f) return; if (S.still) { bspLoad(f); return; }
  if (f.ktNoten === undefined && window.KTMidiDatei && /\.wav$/i.test(f.name)) {   /* selbst erzeugte Aufnahme ohne gespeicherte Noten: Sie trägt ihre Noten in sich */
    var g0 = ++BK.gen; KTMidiDatei.ausWav(f).then(function (r) { f.ktNoten = r; if (S.file === f && g0 === BK.gen) analyze(); }); return;
  }
  if (f.ktNoten) {   /* aus einer Noten-Datei: die Töne stehen fest */
    S.raw = null; S.scan = null; S.vidHands = null; S.hHint = null; S.presetRev = null; S.presetWeg = false; S.backend = 'liste'; S.erk = 'm1'; S.diag = { app: VERSION, t0: Date.now(), geraet: diagGeraet() };
    S.notes = f.ktNoten.n.map(function (n) { return Object.assign({}, n); }); diagEnd('datei', S.notes.some(function (n) { return n.hx; }) ? 'aus der Datei' : 'nach Logik'); finishNotes(true); saveSong(); progStempel(); updateUI(); dirty();
    toast(S.notes.length === 1 ? '1 Ton aus der Noten-Datei geladen' : S.notes.length + ' Töne aus der Noten-Datei geladen'); erfolgNachImport(); return;
  }
  S.vidHands = null; S.vidHandsOk = false; S.scan = null; S.hHint = null;
  S.diag = { app: VERSION, ev: null, weg: null, t0: Date.now(), geraet: diagGeraet() };
  BK.dead = false; var g = ++BK.gen, CX = { cancel: true }, alive = function () { if (g !== BK.gen) throw CX; }, isAlive = function () { return g === BK.gen; };
  bkReset(); BK.vid = isVideoFile(f); BK.kick = BK.vid ? 'Video importieren' : 'Aufnahme importieren'; var kk0 = document.querySelector('#busy .bk-kick'); if (kk0) kk0.textContent = BK.kick;
  busy(true, BK.vid ? 'Video wird analysiert' : 'Aufnahme wird analysiert', 'Datei wird gelesen …', 0.02);
  /* Merkzeichen: stürzt die Seite beim Import ab, startet die App danach nicht denselben Import automatisch neu */
  try { localStorage.setItem('kt:importing', JSON.stringify({ id: S.songId, neu: !!S.isNew })); } catch (e) {}
  awakeSync();
  var pcm = null;
  if (!window.KTAudio) { busyFail(impErr('altBrowser', 'ktaudio.js fehlt')); return; }
  KTAudio.read(f, { alive: isAlive, progress: function (p) { if (isAlive()) busy(true, null, 'Datei wird gelesen … ' + Math.round(p * 100) + ' %', 0.02 + 0.05 * p); }, decoding: function () { if (isAlive()) busy(true, null, 'Ton wird entschlüsselt …', 0.07); } }).then(function (r) {
    alive();
    busy(true, null, 'Ton wird entschlüsselt …', 0.08);
    pcm = r.pcm; var buf = KTAudio.asBuffer(r);
    return findPreset(buf.duration).then(function (p) {
      if (p) { S.preset = p; return null; }
      if (!isVideoFile(S.file)) return buf;
      /* Falling-Notes-Video? Dann Noten direkt aus den Bildern lesen */
      return scanVideo(buf).then(function (r) {
        alive();
        if (r && r.notes.length >= 30) { S.scan = r; return ohrOn() || kiOn() && cutKeys(r) ? buf : null; }
        if (r && S.diag && !S.diag.grund) S.diag.grund = r.why === 'keine Bewegung' || !r.notes.length ? 'Tastatur gefunden, aber keine fallenden Noten (gefilmtes Klavier)' : 'nur ' + r.notes.length + ' fallende Noten gelesen';
        /* 13.12.: kein Falling-Notes-Video, aber Tastatur erkannt (gefilmtes Klavier, Tutorial): Töne kommen aus der Tonerkennung,
           die Hände aus dem Video (buildFromRaw) */
        S.vidHands = r && r.ex || null;
        return buf;
      });
    });
  }).then(function (buf) {
    alive();
    if (!buf) return null;
    /* Ton liegt schon in 22050 Hz mono vor (ktaudio.js), keine zweite Umrechnung nötig */
    busy(true, isVideoFile(S.file) ? 'Video wird analysiert' : 'Aufnahme wird analysiert', 'Ton wird vorbereitet …', S.scan ? 0.66 : 0.14);
    var tP = 0, p0 = 0, prog = function (p) {
      if (!isAlive()) return;
      if (!tP) { tP = Date.now(); p0 = p; }
      var left = p - p0 > 0.04 ? Math.round((Date.now() - tP) / 1000 * (1 - p) / (p - p0)) : null;
      busy(true, null, (S.scan ? 'Bild und Ton werden verglichen: ' : 'Töne werden erkannt: ') + Math.round(p * 100) + '%' + (left != null && left > 4 ? ' (noch etwa ' + left + ' s)' : ''), S.scan ? 0.7 + 0.24 * p : 0.2 + 0.72 * p);
    }, onBk = function (id) { S.backend = id; if (isAlive()) busy(true, null, 'KI-Modell wird gestartet …'); };
    busy(true, null, 'KI-Modell wird geladen …', S.scan ? 0.67 : 0.18);
    return bpRun(pcm, null, prog, onBk, function (was, msg) {
      if (!isAlive()) return;
      if (was === 'lad') { busy(true, null, (msg.was === 'ohr' ? 'Tonerkennung' : 'Klavier-KI') + ' wird geladen: ' + Math.floor(msg.da / 1e6) + ' von ' + Math.round(msg.ganz / 1e6) + ' MB', (S.scan ? 0.68 : 0.19) + 0.01 * msg.da / msg.ganz); return; }
      if (was === 'ohrlad') { busy(true, null, 'Tonerkennung wird geladen (beim ersten Mal 17 MB) …', S.scan ? 0.68 : 0.19); return; }
      if (was === 'ohraus') { tP = 0; ohrAus(msg);
        if (/^network: /.test(msg || '') && !BK.later) BK.later = S.scan ? 'Dein Netz war für den Vergleich mit dem Ton zu langsam. Die Noten kommen nur aus dem Bild.' : 'Dein Netz war für die genaue Tonerkennung zu langsam. Die einfachere hat übernommen.';
        if (/^zu langsam/.test(msg || '') && !BK.later) BK.later = S.scan ? 'Dein Gerät war für den Vergleich mit dem Ton zu langsam. Die Noten kommen nur aus dem Bild.' : 'Dein Gerät war für die genaue Tonerkennung zu langsam. Die einfachere hat übernommen.'; return; }
      if (was === 'kilad') { busy(true, null, 'Klavier-KI wird geladen (beim ersten Mal 11 MB) …', S.scan ? 0.68 : 0.19); return; }
      tP = 0; kiAus(msg);
    }).catch(function (e) {
      /* Noten stehen schon aus dem Video fest, nur der Rand aus der Tonspur fehlt: ohne ihn weiter */
      if (S.scan && isAlive()) { kiAus(e && (e.message || e.e) || e); return null; }
      if (!e || !e.noWorker) throw e;
      alive();
      /* kein Hintergrund-Strang möglich: alter Weg im Vordergrund (friert bei langen Stücken, geht aber) */
      if (window.console) console.warn('Hintergrund-Strang nicht nutzbar, Vordergrund:', e.e);
      return ensureEngine().catch(function (x) { throw impErr(x && x.still ? 'netz' : 'laden', x && x.message); }).then(function () {
        alive();
        return window.BP.transcribe(pcm, {}, prog, onBk).then(function (res) {
          return { raw: { F: packRows(res.frames), O: packRows(res.onsets), n: res.frames.length, backend: res.backend }, backend: res.backend };
        });
      });
    });
  }).then(function (res) {
    alive(); pcm = null;
    if (S.scan) {
      var sc = S.scan; S.scan = null; S.raw = null; S.backend = 'video';
      var ohr = res && res.raw && res.raw.ohr, nOut = 0, ab = null;
      if (ohr) { ab = window.KTNotes.abgleich(sc.notes, res.raw.N, cutKeys(sc)); sc.notes = ab.notes; nOut = ab.rand; if (S.diag) { S.diag.ki = 'genaue Tonerkennung'; S.diag.abgl = [ab.einig, ab.nurBild, ab.nurTon, ab.weg].join('/'); } }
      else if (res && res.raw && res.raw.ki) nOut = addCut(sc, res.raw);
      S.zw = ab && ab.zweifel.length ? ab.zweifel : null;
      if (S.diag && kiOn()) S.diag.rand = nOut || 0;
      S.notes = sc.notes.map(function (n) { var m = { s: n.s, e: n.e, p: n.p, a: 0.9, h: n.h || null, hc: n.hc || 0 }; if (n.u) m.u = n.u; return m; }); S.erk = 'v' + (ohr ? OHR_VER : ERK_VER).v; S.hHint = sc.hands; S.presetRev = null; S.presetWeg = false;
      diagEnd('video', sc.hands === 'video' ? 'aus dem Video' : sc.hands === 'color' ? 'nach Farbe' : 'nach Logik');
      korrAnwenden(); finishNotes(true); saveSong(); busyDone(S.notes.length + ' Töne aus dem Video gelesen' + (sc.hands === 'video' ? ', Hände aus dem Video' : sc.hands === 'color' ? ', Hände nach Farbe' : '') + (nOut ? ', ' + nOut + ' außerhalb des Bildes ergänzt' : ''));
      return 'done';
    }
    if (!res && S.preset) {
      var p = S.preset; S.preset = null; usePreset(p);
      diagEnd('liste', 'aus der Liste');
      finishNotes(true); saveSong(); busyDone();
      /* 14.12. (Startseite): wer während des Ladens schon zurück zur Startseite ist, bekommt den Hinweis nicht mehr als Blase über die Karten */
      if (!document.body.classList.contains('home-on')) toast(S.presetUpd ? 'Verbesserte Tonliste geladen (' + S.notes.length + ' Töne, geprüft)' : S.notes.length + ' Töne geladen, Noten geprüft'); S.presetUpd = false; return 'done';
    }
    S.raw = res.raw; S.backend = res.backend; if (S.diag) S.diag.ki = res.raw.ohr ? 'genaue Tonerkennung' : res.raw.ki ? 'Klavier-KI' : 'allgemeine Tonerkennung';
    busy(true, null, 'Hände und Finger werden zugeordnet …', 0.95);
    return new Promise(function (r) { setTimeout(r, 30); });
  }).then(function (r) {
    if (r === 'done') return;
    alive();
    /* 27.12. (Endprüfung): Die App erkennt ein älteres Stück von selbst neu, dessen Noten aus dem Video gelesen waren, kann das Video diesmal aber
       nicht lesen. Noten nur aus dem Ton sind schlechter als die alten aus dem Bild: Dann bleiben die alten, ohne Meldung. Wer selbst „Neu analysieren“
       drückt, bekommt weiter das neue Ergebnis (und „Vorige Noten“ als Weg zurück). Prüfung: tests/rundum/neuwahl.js, Teil 3 */
    if (BK.auto && BK.autoV) { BK.autoV = false; busyAbbruch(true); return; }
    buildFromRaw();
    diagEnd('ton', S.vidHandsOk ? 'aus dem Video' : 'nach Logik'); saveSong();
    if (!S.notes.length) { busyFail(impErr('keineToene', 'keine Töne über der Schwelle')); }
    else busyDone(S.notes.length + (S.notes.length === 1 ? ' Ton' : ' Töne') + (isVideoFile(S.file) ? ' aus dem Ton erkannt' : ' erkannt') + (S.vidHandsOk ? ', Hände aus dem Video' : '') + (isVideoFile(S.file) && !S.vidHands && S.diag && S.diag.grund ? '. Video nicht gelesen: ' + S.diag.grund : '') + (window.innerHeight > window.innerWidth ? '. Tipp: Quer halten für größere Tasten' : ''));
  }).catch(function (err) {
    pcm = null;
    if (err && err.cancel) return;
    if (!isAlive()) return;
    busyFail(err);
  });
}
function packRows(rows) { var K = 88, a = new Float32Array(rows.length * K); for (var i = 0; i < rows.length; i++) a.set(rows[i], i * K); return a; }

/* ============ Noten direkt aus dem Video lesen (Falling-Notes-Stil) ============ */
/* 22.12.: Der Kopf ist schmal, „Beethoven: Für Eli…“ war immer abgeschnitten. Er zeigt den kurzen Namen, gespeichert und exportiert wird der ganze. */
var SONGNAME = '';
function songName() { return SONGNAME; }
function setSongName(n) { SONGNAME = n || ''; $('fname').textContent = shortName(SONGNAME); $('fname').title = SONGNAME; }
function prettyName(n) {
  n = String(n || '').replace(/\.[a-z0-9]{2,4}$/i, '').replace(/^[0-9a-f]{6,}[-_ ]+/i, '').replace(/_+/g, ' ').replace(/\s+-\s+|\s*-\s*-\s*/g, ' – ').replace(/\s{2,}/g, ' ').trim();
  return n || 'Klavierstück';
}
/* 13.12. (Old Doll 2): Erkennungsbericht je Stück. Marvin sah am Handy falsche Noten, im Container lief alles richtig; ohne Bericht war nicht
   zu sehen, welcher Weg am Handy lief. Steht in den Einstellungen unter „Neu analysieren“ und ist kopierbar. */
function diagGeraet() {
  var u = navigator.userAgent || '', m = /Android [\d.]+/.exec(u), c = /Chrome\/(\d+)/.exec(u);
  return (m ? m[0] : /iPhone|iPad/.test(u) ? 'iOS' : /Windows/.test(u) ? 'Windows' : 'anderes') + (/; wv\)/.test(u) || /KlavierTrainerApp/.test(u) ? ' App' : '') + (c ? ' Chrome ' + c[1] : '') + ', ' + screen.width + 'x' + screen.height + '@' + (Math.round((window.devicePixelRatio || 1) * 100) / 100);
}
function diagEnd(weg, haende) {
  var D = S.diag; if (!D) return;
  D.weg = weg; D.ev = S.erk; D.toene = S.notes.length; D.haende = haende; D.dauer = Math.round((Date.now() - (D.t0 || Date.now())) / 1000);
  var hL = 0, hR = 0; S.notes.forEach(function (n) { if (n.h === 'L') hL++; else if (n.h === 'R') hR++; }); D.lr = hL + '/' + hR;
  delete D.t0;
}
var WEG_TXT = { video: 'aus den Video-Blöcken', ton: 'aus dem Ton (KI)', liste: 'aus der geprüften Liste' };
function diagKurz(D) {
  if (!D || !D.weg) return '';
  return 'Erkannt ' + (WEG_TXT[D.weg] || D.weg) + ': ' + D.toene + ' Töne, Hände ' + (D.haende || '?') + (D.weg === 'video' && D.bps ? ', ' + D.bps + ' Bilder je Videosekunde' : '') + (D.grund ? '. Video nicht gelesen: ' + D.grund : '');
}
function diagText(D) {
  if (!D) return 'Kein Bericht: Dieses Stück wurde mit einer älteren Fassung erkannt. Einmal „Neu analysieren“ tippen.';
  var L = { app: 'Erkannt mit Version', ev: 'Erkennungsstand', weg: 'Weg', ki: 'Tonerkennung', kiaus: 'Klavier-KI lief nicht, weil', grund: 'Video nicht gelesen, weil', geraet: 'Gerät', vw: 'Videobreite', vh: 'Videohöhe', dur: 'Länge s', ohraus: 'Genaue Tonerkennung lief nicht, weil', abgl: 'Bild gegen Ton (einig/nur Bild/nur Ton/entfernt)', kalBilder: 'Probebilder', leer: 'davon leer', tastatur: 'Tastatur', weise: 'Auslesen per', tempo: 'Abspieltempo', abspielen: 'Abspielen klappte nicht', nachlesen: 'nachgelesene Stellen', bilder: 'Bilder gelesen', bps: 'Bilder je Videosekunde', lesen: 'Auslesen s', toeneVideo: 'Blöcke im Video', hand: 'Hände im Video', oktave: 'Oktave verschoben', abgleich: 'Tonspur-Abgleich', toene: 'Töne', haende: 'Hände', dauer: 'Dauer s', lr: 'links/rechts' };
  var o = []; for (var k in D) if (D[k] != null && D[k] !== '') o.push((L[k] || k) + ': ' + (k === 'weg' ? WEG_TXT[D[k]] || D[k] : Array.isArray(D[k]) ? D[k].join(' bis ') : D[k]));
  return 'Klavando ' + VERSION + ', Erkennungsbericht „' + songName() + '“\n' + o.join('\n');
}
function isVideoFile(f) { return !!f && !f.ktNurTon && (/^video\//.test(f.type || '') || /\.(mp4|m4v|mov|webm|mkv)$/i.test(f.name || '')); }   /* ktNurTon: Datei mit Video-Endung, in der nur Ton steckt (setzt das Import-Blatt) */
function scanVideo(buf) {
  var BREIT = ohrOn() ? 0.48 : 0.78;   /* Anteil am Balken: danach vergleicht die Ton-KI noch Bild und Ton, das dauert ähnlich lange */
  return new Promise(function (resolve) {
    if (!window.KTVideo) { resolve(null); return; }
    var url = URL.createObjectURL(S.file), vid = document.createElement('video'), holder = $('scanv'), done = false, timer = null;
    vid.muted = true; vid.defaultMuted = true; vid.playsInline = true; vid.setAttribute('playsinline', ''); vid.setAttribute('muted', ''); vid.preload = 'auto';
    holder.innerHTML = ''; holder.appendChild(vid); holder.style.display = 'block';
    var cv = document.createElement('canvas'), ctx = null, W = 640, H = 360;
    var D = S.diag || {};   /* 13.12. (Old Doll 2): Diagnose, damit das Handy selbst meldet, was beim Auslesen passiert ist */
    function cleanup() { clearInterval(timer); try { vid.pause(); } catch (e) {} vid.removeAttribute('src'); try { vid.load(); } catch (e) {} holder.style.display = 'none'; holder.innerHTML = ''; URL.revokeObjectURL(url); }
    function fail(why) { if (done) return; done = true; if (why && !D.grund) D.grund = why; cleanup(); resolve(null); }
    window.__ktScanFail = fail;
    function grab() { ctx.drawImage(vid, 0, 0, W, H); return ctx.getImageData(0, 0, W, H); }
    function seekTo(t) {
      return new Promise(function (res) {
        var ok = false, to = setTimeout(function () { if (!ok) { ok = true; res(false); } }, 4000);
        /* 13.12. (Old Doll 2): nach dem Springen auf das neue Bild warten (Bildmeldung), sonst zeichnen manche Handys noch das alte */
        vid.onseeked = function () { vid.onseeked = null; if (ok) return; ok = true; clearTimeout(to); var fin = false, go = function () { if (!fin) { fin = true; res(true); } }; if (vid.requestVideoFrameCallback && !vid.__noRvfcSeek) { vid.requestVideoFrameCallback(function () { go(); }); setTimeout(go, 120); } else setTimeout(go, 30); };
        vid.currentTime = t;
      });
    }
    vid.onerror = function () { fail('Video lässt sich nicht abspielen (Fehler ' + ((vid.error && vid.error.code) || '?') + ')'); };
    vid.onloadedmetadata = function () {
      var vw = vid.videoWidth, vh = vid.videoHeight, dur = vid.duration;
      D.vw = vw; D.vh = vh; D.dur = Math.round(dur * 10) / 10;
      if (!vw || !vh || !(dur > 5)) { fail('Video ohne Bild oder kürzer als 5 s'); return; }
      H = Math.round(W * vh / vw); if (H < 200 || H > 1200) { fail('Seitenverhältnis ' + vw + 'x' + vh + ' nicht lesbar'); return; }
      cv.width = W; cv.height = H; ctx = cv.getContext('2d', { willReadFrequently: true });
      busy(true, null, 'Tastatur wird gesucht …', 0.1);   /* 26.12. (N29): die Überschrift bleibt „Video wird analysiert“, vorher sprang sie hier um */
      var frames = [], i = 0;
      (function next() {
        if (done) return;   /* abgebrochen: nicht weiterlaufen (sonst stört der alte Lauf einen neuen Import) */
        if (i >= 12) return calib();
        seekTo(dur * (0.1 + 0.8 * i / 11)).then(function (ok) { if (done) return; if (ok) frames.push(grab()); i++; next(); });
      })();
      function calib() {
        if (done) return;
        D.kalBilder = frames.length;
        if (frames.length < 6) { fail('Springen im Video klappt nicht (' + frames.length + ' von 12 Bildern)'); return; }
        /* leere Bilder: der Decoder liefert der Leinwand nichts (z. B. Hardware-Video auf manchen Handys) */
        var dark = frames.filter(function (f) { var d = f.data, m = 0; for (var q = 0; q < d.length; q += 4 * 97) m = Math.max(m, d[q], d[q + 1], d[q + 2]); return m < 12; }).length;
        D.leer = dark;
        if (dark > frames.length / 2) { fail('Bilder kommen leer aus dem Video (' + dark + ' von ' + frames.length + ')'); return; }
        var cal = window.KTVideo.calibrate(frames);
        if (cal && !HANDFEST) cal.handneu = 0;
        frames = null;
        D.tastatur = cal.ok ? (cal.keys ? cal.keys.length : 1) + ' Tasten' : 'nicht gefunden';
        if (!cal.ok) { fail('Tastatur im Bild: ' + (cal.why || 'nicht gefunden')); return; }
        window.__scanT = [];
        var ex = window.__ex = new window.KTVideo.Extractor(cal), lastT = -1, lastProg = Date.now(), t0 = Date.now();
        busy(true, null, 'Fallende Noten werden gelesen …', 0.14);
        function onFrame(t) {
          if (done || gapping) return;   /* während des Nachlesens zählt nur fillGaps (sonst springt die Anzeige zurück) */
          if (t > lastT + 0.001) { var q0 = performance.now(), im = grab(), q1 = performance.now(); ex.add(t, im); var q2 = performance.now(); window.__perf = window.__perf || [0, 0, 0]; window.__perf[0] += q1 - q0; window.__perf[1] += q2 - q1; window.__perf[2]++; lastT = t; lastProg = Date.now(); (window.__scanT = window.__scanT || []).push(t); }
          var p = Math.min(1, t / dur), left = p > 0.05 ? Math.round((Date.now() - t0) / 1000 * (1 - p) / p) : null;
          busy(true, null, 'Fallende Noten werden gelesen: ' + Math.round(p * 100) + '%' + (left != null && left > 3 ? ' (noch etwa ' + left + ' s)' : ''), 0.14 + BREIT * p);
        }
        function finish() {
          if (done) return; done = true;
          var r = ex.finish();
          cleanup();
          r.ex = ex;
          var T = (window.__scanT || []);
          D.bilder = ex.frames; D.bps = dur ? Math.round(10 * T.length / dur) / 10 : 0; D.lesen = Math.round((Date.now() - t0) / 100) / 10; D.toeneVideo = r.notes.length; D.hand = ex.handMode || null;
          if (!r.notes.length) { resolve(r); return; }
          busy(true, null, 'Abgleich mit der Tonspur …', 0.16 + BREIT);
          setTimeout(function () {
            try {
              var x = buf.getChannelData(0), sr = buf.sampleRate;
              if (buf.numberOfChannels > 1) { var x2 = buf.getChannelData(1), m = new Float32Array(x.length); for (var q = 0; q < x.length; q++) m[q] = 0.5 * (x[q] + x2[q]); x = m; }
              var al = window.KTVideo.alignAudio(r.notes, x, sr); window.KTVideo.applyAlign(r.notes, al);
              var pc = window.KTVideo.pitchCheck(r.notes, x, sr, { full: r.cal && r.cal.full });
              if (pc.shift) r.notes.forEach(function (n) { n.p += pc.shift; });
              r.notes = r.notes.filter(function (n) { return n.p >= 21 && n.p <= 108 && n.e > n.s; });
              r.align = al; r.shift = pc.shift; D.oktave = pc.shift || 0; D.abgleich = al && al.conf != null ? Math.round(al.conf * 10) / 10 : null;
            } catch (e) { /* ohne Tonspur-Abgleich weiter */ }
            r.hands = ex.handMode;
            resolve(r);
          }, 30);
        }
        /* Lücken (Ruckler beim schnellen Abspielen) gezielt nachholen */
        var gapping = false;
        /* 13.12. (Old Doll 2): Lücken bis zu 5 Bildern je Videosekunde nachlesen (vorher bei mehr als 400 Lücken gar nicht).
           Spielt das Video gar nicht oder liefert kaum Bilder (Handy), wird das ganze Video Bild für Bild per Springen gelesen. */
        function fillGaps(all) {
          if (done || gapping) return; gapping = true;   /* nur ein Nachlesen gleichzeitig */
          var T = (window.__scanT || []).slice().sort(function (p, q) { return p - q; }), want = [], prev = 0;
          if (all) { D.weise = 'springen'; delete D.tempo; for (var q0 = 0.05; q0 < dur - 0.05; q0 += 0.125) want.push(q0); }
          else T.concat([dur]).forEach(function (t) { if (t - prev > 0.34) for (var q = prev + 0.2; q < t - 0.1; q += 0.2) want.push(q); prev = t; });
          D.nachlesen = want.length;
          if (!want.length || (!all && want.length > dur * 5 + 50)) { finish(); return; }
          vid.pause(); var k = 0, ts0 = Date.now();
          busy(true, null, all ? 'Video wird Bild für Bild gelesen …' : 'Lücken werden nachgelesen …', all ? 0.14 : 0.14 + BREIT);
          (function nx() {
            if (done) return;
            if (k >= want.length) { finish(); return; }
            if (k % 10 === 0) { var pp = k / want.length, lf = pp > 0.05 ? Math.round((Date.now() - ts0) / 1000 * (1 - pp) / pp) : null; busy(true, null, (all ? 'Video wird Bild für Bild gelesen: ' : 'Lücken werden nachgelesen: ') + Math.round(pp * 100) + '%' + (lf != null && lf > 3 ? ' (noch etwa ' + lf + ' s)' : ''), all ? 0.14 + BREIT * pp : 0.14 + BREIT + 0.02 * pp); }
            seekTo(want[k]).then(function (ok) { if (done) return; if (ok) { var tt = vid.currentTime; ex.add(tt, grab()); (window.__scanT = window.__scanT || []).push(tt); } k++; nx(); });
          })();
        }
        vid.onended = function () { if (!gapping) fillGaps(); };
        seekTo(0).then(function () {
          if (window.__ktSeekScan) { fillGaps(true); return; }   /* nur für Tests: Springen-Weg erzwingen */
          vid.playbackRate = 4; D.weise = vid.requestVideoFrameCallback ? 'abspielen' : 'abspielen ohne Bildmeldung'; D.tempo = [4, 4];
          var pr = vid.play(); if (pr && pr.catch) pr.catch(function (e) { D.abspielen = String((e && e.name) || e).slice(0, 40); if (!done && !gapping) fillGaps(true); });
          /* Wachhund: kommen nach 6 s kaum Bilder, Bild für Bild weiterlesen statt still auf den Tonweg zu fallen */
          setTimeout(function () { if (!done && !gapping && ex.frames < 6) { D.abspielen = D.abspielen || ('nur ' + ex.frames + ' Bilder in 6 s'); fillGaps(true); } }, 6000);
          if (vid.requestVideoFrameCallback) {
            var cb = function (now, meta) { onFrame(meta.mediaTime); if (!done) vid.requestVideoFrameCallback(cb); };
            vid.requestVideoFrameCallback(cb);
          } else {
            (function loop() { if (done) return; onFrame(vid.currentTime); requestAnimationFrame(loop); })();
          }
          var lastFrames = 0, lastVT = 0;
          timer = setInterval(function () {
            if (done || gapping) return;
            /* Tempo anpassen: genug Bilder pro Videosekunde, aber so schnell wie möglich */
            var nf = ex.frames - lastFrames, dv = vid.currentTime - lastVT; lastFrames = ex.frames; lastVT = vid.currentTime;
            if (dv > 0.2) { var fps = nf / dv; if (fps < 9 && vid.playbackRate > 1.5) vid.playbackRate = Math.max(1.5, vid.playbackRate * 0.75); else if (fps > 16 && vid.playbackRate < 8) vid.playbackRate = Math.min(8, vid.playbackRate * 1.25); D.tempo = [Math.min(D.tempo[0], vid.playbackRate), Math.max(D.tempo[1], vid.playbackRate)].map(function (x) { return Math.round(x * 10) / 10; }); }
            if (vid.paused && !vid.ended) { var p2 = vid.play(); if (p2 && p2.catch) p2.catch(function () {}); }
            if (Date.now() - lastProg > 9000) fillGaps();
          }, 1000);
        });
      }
    };
    vid.src = url;
  });
}
/* 22.12.2026: Zeigt das Video nur einen Ausschnitt der Tastatur (Hochformat, herangezoomt), fehlten alle Töne außerhalb des Bildes. Mit der
   Klavier-KI kommen sie aus der Tonspur dazu. Grenzen des Bildes als [tiefster, höchster] Ton, null = ganze Klaviatur sichtbar. */
function cutKeys(r) {
  var c = r.cal; if (!c || c.full || !c.keys || !c.keys.length) return null;
  var ps = c.keys.map(function (k) { return k.m; }), sh = r.shift || 0;
  return [Math.min.apply(null, ps) + sh, Math.max.apply(null, ps) + sh];
}
/* 24.12.2026: Sortier-Netz gegen Geistertöne (ktnotes.js, extractSort). Rückfall: ?sort=0 */
var SORT24 = !/[?&]sort=0/.test(location.search);
/* 26.12.2026: Tonlänge genauer und schnelle Tonwiederholungen getrennt (ktnotes.js). Gemessen an 18 Aufnahmen je Klavier: richtige Länge 49 auf 65 % (Klavier der App)
   und 49 auf 62 % (fremdes Klavier), fehlende Töne 103 auf 97 und 97 auf 90, Geistertöne gleich.
   Rückfall für einen Aufruf, beides zusammen: ?laenge=0. Stand t6. Gespeicherte Stücke behalten ihre Noten bis „Neu analysieren“ (ERK_VER bleibt). */
var LAENGE26 = !/[?&]laenge=0/.test(location.search); if (!LAENGE26 && window.KTNotes) window.KTNotes.laenge = false;
function addCut(sc, raw) {
  var B = cutKeys(sc); if (!B) return 0;
  var V = sc.notes, add = (SORT24 ? window.KTNotes.extractSort(raw, 0.5) : window.KTNotes.extractKi(raw, 0.5)).filter(function (n) {
    if (n.p >= B[0] && n.p <= B[1]) return false;
    /* Oberton eines sichtbaren Tons (Oktave, Duodezime, Doppeloktave) nur, wenn der Anschlag sehr sicher ist */
    return n.a > 0.94 || !V.some(function (v) { var d = n.p - v.p; return (d === 12 || d === 19 || d === 24) && Math.abs(v.s - n.s) < 0.06; });
  });
  add.forEach(function (n) { V.push({ s: n.s, e: n.e, p: n.p, h: null }); });
  V.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
  return add.length;
}
function dedupe(notes, win) {
  var by = {};
  notes.forEach(function (n) { (by[n.p] = by[n.p] || []).push(n); });
  var out = [];
  Object.keys(by).forEach(function (p) {
    var arr = by[p].sort(function (a, b) { return a.s - b.s; }), cur = null;
    arr.forEach(function (n) {
      if (cur && n.s - cur.s < win) { if (n.a > cur.a) cur.a = n.a; cur.e = Math.max(cur.e, n.e); }
      else { cur = { s: n.s, e: n.e, p: n.p, a: n.a }; out.push(cur); }
    });
  });
  return out;
}
function buildFromRaw() {
  if (!S.raw || S.demo) return;
  var sv = S.set.sens / 100, th = sensTh();
  S.presetRev = null; S.presetWeg = false;   /* frisch erkannte Noten sind nie eine eingebaute Liste (27.12., entfernte Listen) */
  var amin = 0.45 - 0.3 * sv, dmin = 0.09 - 0.06 * sv;
  /* ktnotes.js: gleiches Ergebnis wie BP.extract, aber ohne minutenlangen Stillstand bei langen Stücken */
  if (S.raw.ohr) { S.notes = window.KTNotes.ausOhr(S.raw.N, sv); S.erk = 't' + OHR_VER.t; }
  else if (S.raw.ki) { S.notes = SORT24 ? window.KTNotes.extractSort(S.raw, 3 - 6 * sv) : window.KTNotes.extractKi(S.raw, 0.6 - 0.5 * sv); S.erk = SORT24 ? (LAENGE26 ? 't6' : 't5') : 't4'; }
  else {
    S.notes = dedupe(window.KTNotes.extract(S.raw, th), 0.06).filter(function (n) { return n.a >= amin && n.e - n.s >= dmin; });
    S.erk = 't' + ERK_VER.t;
  }
  if (S.vidHands) { try { var hm = S.vidHands.handsForNotes(S.notes); S.vidHandsOk = !!(hm && hm.mode === 'video'); } catch (e) { S.vidHandsOk = false; } }
  S.zw = null; korrAnwenden(); finishNotes(true); saveSong();
}

/* Handregeln: keine Hand spannt mehr als eine Oktave, und eine Hand springt nicht blitzschnell weit.
   Nur wenn ein Ton dadurch klar besser zur anderen Hand passt, wechselt er die Hand. */
function fixHands() {
  var N = S.notes, nn = N.length, changed = [];
  function span(l) { var lo = 1e9, hi = -1; l.forEach(function (m) { if (m.p < lo) lo = m.p; if (m.p > hi) hi = m.p; }); return l.length ? hi - lo : 0; }
  /* 22.12.: held suchte für jeden Ton ab dem Liedanfang (12.000 Töne: 4,6 s Stillstand beim Öffnen). pe[j] = spätestes Ende aller Töne bis j,
     davor klingt nichts mehr nach, also dort anfangen. Gleiches Ergebnis, gleiche Reihenfolge. */
  var pe = new Float64Array(nn), at = new Map(); for (var pj = 0; pj < nn; pj++) { pe[pj] = Math.max(pj ? pe[pj - 1] : 0, N[pj].e || 0); at.set(N[pj], pj); }
  function held(h, n) { var r = [], x = n.s + 0.04, lo = 0, hi = nn; while (lo < hi) { var c = (lo + hi) >> 1; if (pe[c] > x) hi = c; else lo = c + 1; } for (var j = lo; j < nn; j++) { var m = N[j]; if (m.s > n.e - 0.04) break; if (m !== n && m.h === h && m.e > x) r.push(m); } return r; }
  function lastOf(h, n, ex) { for (var j = at.get(n) - 1; j >= 0; j--) { var m = N[j]; if (m.h === h && m.s < n.s - 0.02 && m !== ex) return m; if (n.s - m.s > 1.2) break; } return null; }
  for (var pass = 0; pass < 3; pass++) {
    var moved = 0;
    for (var i = 0; i < nn; i++) {
      var n = N[i], H = n.h, O = H === 'L' ? 'R' : 'L', mine = held(H, n), why = null;
      mine.push(n);
      if (span(mine) > 12) {
        var lo = 1e9, hi = -1; mine.forEach(function (m) { if (m.p < lo) lo = m.p; if (m.p > hi) hi = m.p; });
        var rest = mine.filter(function (m) { return m !== n; });
        var cl = mine.filter(function (m) { return m.p === lo; })[0], ch = mine.filter(function (m) { return m.p === hi; })[0];
        var refO = function (x) { var hh = held(O, x), q = lastOf(O, x); return hh.length ? hh.reduce(function (s, m) { return s + m.p; }, 0) / hh.length : (q && x.s - q.s < 1.5 ? q.p : (O === 'L' ? 50 : 70)); };
        var pick = Math.abs(cl.p - refO(cl)) <= Math.abs(ch.p - refO(ch)) ? cl : ch;
        if (n === pick && span(rest) < span(mine)) why = 'span';
      }
      if (!why && S.backend !== 'video' && S.backend !== 'liste') {
        var pv = lastOf(H, n);
        if (pv && n.s - pv.s < 0.25 && Math.abs(n.p - pv.p) > 15 && pv.e <= n.s + 0.04) {
          var po = lastOf(O, n);
          if (po && n.s - po.s < 0.9 && Math.abs(n.p - po.p) <= 12 && Math.abs(n.p - po.p) < Math.abs(n.p - pv.p) - 5) why = 'sprung';
        }
      }
      if (!why) continue;
      var oth = held(O, n); if (oth.length > 4) continue;
      oth.push(n); if (span(oth) > 12) continue;
      n.h = O; n.f = null; moved++; changed.push([n.s.toFixed(2), n.p, H + '>' + O, why]);
    }
    if (!moved) break;
  }
  S.handFix = changed; return changed.length;
}
/* ============ Schwierigkeitsstufen (24.12.2026, Marvin: „Mehrere schwierigkeitsstufen rein“) ============
   S.orig: Noten des Stücks, solange eine andere Stufe läuft (sonst null). S.notes: was gespielt, gezeigt, geübt und gehört wird.
   S.basis: Stufe, zu der die Aufnahme gehört (3, bei einfachen Liedern der Sammlung 2). S.s3: eigener schwerer Satz dieser Lieder.
   Gerechnet wird in ktstufen.js, der Klang kommt dann aus ktklang.js. Gespeichert wird immer das Original, je Stufe zählen eigene Sterne. */
function smVon(n) { return (window.KTSammlung && KTSammlung.ausId(n)) || {}; }
function KTStill(n) { return /^Sammlung - [a-z0-9-]+\.wav$/.test(n || ''); }
function stufeLesen(id) { try { var n = +localStorage.getItem('kt:stufe:' + id); return n >= 1 && n <= 3 ? n : 0; } catch (e) { return 0; } }
function stufeMerken(id, st) { try { localStorage.setItem('kt:stufe:' + id, String(st)); } catch (e) {} }
var TONAUS = false;
function klangAn() { return !S.demo && (S.still || !!S.orig); }
/* einziger Weg, das Stück stumm zu schalten: läuft der eigene Klavierklang, bleibt die Aufnahme immer stumm */
function tonAus(m) {
  var laut = TONAUS && !m; TONAUS = !!m; v.muted = TONAUS || (klangAn() && !(window.KTKlang && KTKlang.ohne() && !S.still && !S.um));   /* ohne Klavierklang und in der Tonart des Videos hilft die Aufnahme aus */
  if (laut && !v.paused && klangAn() && window.KTKlang) KTKlang.neu();
}
function stufeNoten(st) {
  var N = S.orig || S.notes; if (st === S.basis) return { n: N, um: 0, tempo: 1 };
  if (st === 3) return S.s3 ? { n: S.s3, um: 0, tempo: 1 } : null;
  return KTStufen.stufe(N, S.basis === 2 && st === 2 ? 3 : st, !!S.presetRev);
}
function stufeAnwenden() {
  if (S.demo || !S.notes.length) return;
  var N = S.orig || S.notes, r = stufeNoten(S.stufe); if (!r) return;
  if (!S.presetRev && r.n.length === N.length) r = { n: N, um: 0, tempo: 1 };   /* einfaches Video: Mittel hätte nichts wegzulassen, dann bleibt die Aufnahme */
  /* 30.12. Tonart (kttonart.js, Schalter tonart30): kommt auf die Stufe obendrauf. nurTon: sonst ist es das Original, dann zählen auch dessen Sterne */
  var ton = tonArt(), k = ton ? KTTonart.grenze(r.n, ton) : 0; if (S.tonK && !k) fingerTemplates.sig = ''; S.tonK = k; S.nurTon = r.n === N && !!k;
  if (r.n === N && !k) { if (!S.orig) return; S.orig = null; S.um = 0; S.stufeT = 1; S.notes = N; S._beat = null; fertigNotes(false); }
  else {
    var hk = S.hki; S.orig = N; S.um = r.um + k; S.stufeT = r.tempo; S.hki = true; S._beat = null;
    S.notes = r.n.map(function (n) { return { s: n.s, e: n.e, p: n.p + k, a: n.a, h: n.h, h0: n.h, hx: true, f: null }; }); fertigNotes(false); S.hki = hk;
  }
  tonAus(TONAUS); if (window.KTKlang) KTKlang.neu(); stufeZeigen();
}
/* Schnelle Stücke fangen in den leichteren Stufen langsamer an, das Tempo bleibt frei wählbar */
function stufeTempo() { S.speed = S.orig && S.stufeT < 1 ? S.stufeT : (S.set.speed0 || 1); v.playbackRate = S.speed; syncSpeedUI(); }
var STUFEW = 0;   /* der letzte Tipp gewinnt */
function stufeSetzen(st) {
  if (S.demo || !S.songId) return; var f = S.file, wunsch = ++STUFEW; if (st === S.stufe && (st !== 3 || S.basis === 3 || S.s3)) return;
  if (st === 3 && S.basis < 3 && !S.s3) { KTSammlung.schwer(smVon(S.file.name).id).then(function (n) { if (S.file !== f || wunsch !== STUFEW) return; S.s3 = n; stufeSetzen(st); }, function () { if (S.file === f) toast('Dafür braucht die App kurz Internet.'); }); return; }
  var t = T(), lief = !v.paused && !P.active; if (P.active) pracStop(); if (!v.paused) v.pause();
  S.stufe = st; stufeMerken(S.songId, st); S.stopAt = null; stufeAnwenden(); stufeTempo(); stufeZeigen(); seekDisp(t); libTouch(); updateUI(); dirty();
  if (M.on) { for (var k = 0; k < S.vevents.length && S.vevents[k].t < t - 0.05;) k++; if (k < S.vevents.length) micTarget(k, null); else micStop(); }   /* Mithören hört ab jetzt auf die Töne der neuen Stufe */
  else if (lief) { var pl = v.play(); if (pl && pl.catch) pl.catch(function () {}); }
  if (S.speed < 1 || S.um !== (S.tonK || 0)) toast(KTStufen.NAMEN[st] + (S.speed < 1 ? ', Tempo ' + Math.round(S.speed * 100) + ' Prozent' : '') + (S.um !== (S.tonK || 0) ? ', in einer leichteren Tonart' : ''));
}
function tonArt() { return window.KTTonart && KTTonart.an(S.set) && !S.demo && !lekt() ? S.ton || 0 : 0; }
function tonSetzen(k) {
  if (S.demo || !S.songId) return; var t = T(), lief = !v.paused && !P.active; if (P.active) pracStop(); if (!v.paused) v.pause();
  S.ton = k; KTTonart.merk(S.songId, k); S.stopAt = null; stufeAnwenden(); seekDisp(t); updateUI(); dirty();
  if (M.on) { for (var i = 0; i < S.vevents.length && S.vevents[i].t < t - 0.05;) i++; if (i < S.vevents.length) micTarget(i, null); else micStop(); }
  else if (lief) { var pl = v.play(); if (pl && pl.catch) pl.catch(function () {}); }
}
/* dieselbe Zeile im Übungsbogen (unter den Übungsarten) und in „Dieses Stück“ */
function tonZeilen() {
  var r = $('pton'), da = window.KTTonart && KTTonart.an(S.set) && !S.demo && S.notes.length > 0 && !lekt(), el = $('rowton'); if (el) el.style.display = da ? '' : 'none';
  if (!da) { if (r) r.remove(); return; }
  if (!r && ($('pmhelp') || $('pstufen'))) { r = document.createElement('div'); r.id = 'pton'; r.className = 'set'; var nach = $('pmhelp') || $('pstufen'); nach.parentNode.insertBefore(r, nach.nextSibling); }   /* unter den drei Übungsarten: auf kleinen Handys rutschten sie sonst hinter den großen Knopf */
  var k = S.orig && S.tonK || 0, lo = 999, hi = 0; S.notes.forEach(function (n) { lo = Math.min(lo, n.p); hi = Math.max(hi, n.p); });
  [r, el].forEach(function (z) { if (z) KTTonart.zeile(z, { k: k, tief: k > -KTTonart.MAX && (k > 0 || lo > 21), hoch: k < KTTonart.MAX && (k < 0 || hi < 108), leicht: !!S.orig && S.um !== k, ton: !S.still && S.erk !== 'm1', los: function (n) { tonSetzen(n); tonZeilen(); } }); });
}
function stufeZeigen() {
  var b = $('stufebtn'); if (!b) return; var an = !S.demo && S.notes.length > 0 && !lekt(); b.style.display = an ? '' : 'none'; if (!an) return;
  b.innerHTML = stufePunkte(S.stufe) + '<b>' + KTStufen.NAMEN[S.stufe] + '</b>'; b.setAttribute('aria-label', 'Schwierigkeit: ' + KTStufen.NAMEN[S.stufe] + ', ändern');
}
function stufePunkte(n) { return '<span class="stf-p p' + n + '" aria-hidden="true"><i></i><i></i><i></i></span>'; }
/* Auswahl als Blatt von unten: für das offene Stück und beim Antippen eines Stücks der Sammlung.
   o: {name, klein, bild, jetzt, basis, wahl: [null, {n, um, tempo} ...], los: function (stufe)} */
/* 26.12. (N33): „261 Töne in 209 Anschlägen“. Ein Anschlag ist alles, was zugleich gespielt wird, so zählen Leiste, Übung und Ergebnis */
function toeneText(N) {
  var n = N.length, a = groupEvents(N.slice().sort(function (x, y) { return x.s - y.s; })).length, z = function (x) { return x.toLocaleString('de-DE'); };
  return a === n ? (n === 1 ? '1 Ton' : z(n) + ' Töne') : z(n) + ' Töne in ' + z(a) + ' Anschlägen';
}
function stufenBlatt(o) {
  var alt = document.querySelector('.stfblatt'); if (alt) alt.remove();
  var TX = ['', 'Die Melodie und einzelne ruhige Bässe', 'Melodie mit Begleitton, einfache Griffe links', o.basis === 2 ? 'Volle Griffe rechts, weite Figuren links' : 'Alle Töne, nichts vereinfacht'], el = document.createElement('div');
  el.className = 'bsheet stfblatt';
  el.innerHTML = '<div class="p" role="dialog" aria-modal="true" aria-label="Schwierigkeit wählen"><div class="grab"></div><div class="smhead"><span class="sth"' + (o.bild ? ' style="background-image:url(\'' + o.bild + '\')"' : '') + '></span><div><h3>' + esc(o.name) + '</h3><small>' + esc(o.klein || '') + '</small></div></div><div class="stf-l" role="radiogroup" aria-label="Schwierigkeit">' +
    [1, 2, 3].map(function (st) {
      return '<button type="button" role="radio" aria-checked="' + (st === o.jetzt) + '" class="stf-k' + (st === o.jetzt ? ' on' : '') + '" data-st="' + st + '">' + stufePunkte(st) + '<span><b>' + KTStufen.NAMEN[st] + '</b><small>' + TX[st] + '</small><em></em></span></button>';
    }).join('') + '</div></div>';
  document.body.appendChild(el); var zu = function () { el.remove(); };
  el.zeilen = function (W) {
    Array.prototype.forEach.call(el.querySelectorAll('.stf-k em'), function (e, i) { var w = W[i + 1]; if (w) e.textContent = [toeneText(w.n), w.tempo < 1 ? 'startet mit ' + Math.round(w.tempo * 100) + ' % Tempo' : '', w.um ? 'weniger schwarze Tasten' : '', w.flott ? 'hat flotte Stellen' : ''].filter(Boolean).join(' · '); });
  };
  if (o.wahl) el.zeilen(o.wahl);
  el.onclick = function (e) { if (e.target === el) zu(); };
  Array.prototype.forEach.call(el.querySelectorAll('.stf-k'), function (b) { b.onclick = function () { zu(); o.los(+this.dataset.st); }; });
  return el;
}
/* dieselbe Wahl als Reihe im Übungsblatt */
function stufenReihe() {
  var h = $('pmodes'), r = $('pstufen'); if (!r) { r = document.createElement('div'); r.id = 'pstufen'; r.setAttribute('role', 'radiogroup'); r.setAttribute('aria-label', 'Schwierigkeit'); var k = h.previousElementSibling; h.parentNode.insertBefore(r, k && /^H\d$/.test(k.tagName) ? k : h); }
  r.innerHTML = [1, 2, 3].map(function (n) { return '<button type="button" role="radio" aria-checked="' + (n === S.stufe) + '"' + (n === S.stufe ? ' class="on"' : '') + ' data-st="' + n + '">' + stufePunkte(n) + KTStufen.NAMEN[n] + '</button>'; }).join('');
  Array.prototype.forEach.call(r.children, function (b) { b.onclick = function () { stufeSetzen(+this.dataset.st); openPractice(); }; });
}
function stufenWahl() {
  if (S.demo || !S.notes.length) return; var W = [null, stufeNoten(1), stufeNoten(2), stufeNoten(3)];
  stufenBlatt({ name: songName(), klein: 'Wie schwer soll es sein?', bild: songThumb(S.songId), jetzt: S.stufe, basis: S.basis, wahl: S.basis === 3 ? W : null, los: stufeSetzen });
}
function finishNotes(fresh) {
  S.orig = null; S.um = 0; S.tonK = 0; S.nurTon = false; fertigNotes(fresh);
  var andere = S.stufe && S.stufe !== S.basis; if (andere || tonArt()) { stufeAnwenden(); if (!fresh && andere) stufeTempo(); }
  if (!andere && !S.orig) { tonAus(TONAUS); if (window.KTKlang) KTKlang.neu(); }
  stufeZeigen();
}
function fertigNotes(fresh) {
  S.notes.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
  buildEvents(); if (window.KTAkkord) KTAkkord.neuRechnen();
  var needH = S.notes.some(function (n) { return !n.h; }), needF = S.notes.some(function (n) { return n.f == null; });
  S.notes.forEach(function (n) { if (n.h0 === undefined) n.h0 = n.h || ''; });   /* Hinweis aus dem Video merken */
  if (needH) { var keepH = S.notes.map(function (n) { return n.h; }); assignHands(); S.notes.forEach(function (n, i) { if (keepH[i]) n.h = keepH[i]; }); }
  /* 13.12.2026: Ohne Hinweis aus dem Video kannte splitHands die Zuteilung von assignHands nicht und warf sie weg. Auf richtigen Tönen
     gemessen: Präludium 87 auf 47 % richtige Hand, enges Stück 83 auf 62 %. Jetzt dient die Zuteilung von assignHands als schwacher Hinweis. */
  var noHint = !S.notes.some(function (n) { return n.h0; });
  /* 22.12.2026: Hand-KI (ktlr.js, gleicher Schalter wie die Klavier-KI). Gemessen an 147 echten Klavierstücken fremder Komponisten:
     richtige Hand 89 auf 93,5 %, enges Stück 81 auf 96 %. Farben oder Hände aus dem Video zählen als Hinweis mit. hki steht im Speicher,
     damit splitHands die Zuteilung beim nächsten Öffnen nicht wieder umwirft. */
  var hint = S.hHint; S.hHint = null;
  if (fresh && hint === 'video' && HANDFEST) S.notes.forEach(function (n) { if (n.h0 && n.hc >= 2) n.hx = true; });   /* im Video klar zu sehen: steht fest */
  if (fresh) S.hki = false;
  if (fresh && !S.demo && !S.presetRev && kiOn() && window.KTHandKi) {
    try {
      /* zwei Handfarben, die im Großen zur Spielweise passen: Farbe gilt fest (auch bei überkreuzten Händen), die KI füllt nur Lücken */
      var hin = S.notes.filter(function (n) { return n.h0; }), fest = false;
      if (hint === 'color' && hin.length > 20) { window.KTHandKi.assign(S.notes, 0); fest = hin.filter(function (n) { return n.h === n.h0; }).length > hin.length * 0.7; }
      window.KTHandKi.assign(S.notes, hint === 'color' ? 3 : 2);
      if (fest) hin.forEach(function (n) { n.h = n.h0; n.hx = true; });
      S.hki = true; needF = true;
    } catch (e) { S.hki = false; if (window.console) console.warn('Hand-KI:', e); }
  }
  if (!S.hki) {
    if (noHint) S.notes.forEach(function (n) { n.hv = n.h; });
    if (!S.demo && splitHands()) needF = true;
    if (noHint) S.notes.forEach(function (n) { delete n.hv; });
  }
  S.notes.forEach(function (n) { if (n.hx && n.h0 && n.h !== n.h0) { n.h = n.h0; needF = true; } });   /* vor der Nachkorrektur: die Nachbarn sollen die feste Hand sehen */
  /* 27.12.: Töne genau dort, wo sich im Video beide Daumen treffen, zeigt das Bild nicht klar, die Hand-KI rät sie, und sie rät bei derselben
     Figur mal so, mal so (Aria Math: dasselbe D der linken Begleitfigur lag abwechselnd links und rechts). Eine wiederholte Figur bleibt
     aber in einer Hand: Wird dieselbe Taste binnen zwei Sekunden davor und danach gespielt, gilt für einen geratenen Ton die Mehrheit
     (zwei Drittel, im Video klar gesehene Töne zählen dreifach; ist keiner dabei, müssen fast alle einig sein). Fest gesehene Töne ändert das nie. */
  if (fresh && hint === 'video' && HANDFEST) {
    /* bis zu drei Durchgänge: Kippt ein geratener Ton, ändert das die Mehrheit für seinen Nachbarn (zwei geratene Fehler nebeneinander
       hielten sich sonst gegenseitig, gemessen am E der Melodie bei 52 s) */
    for (var fr = 0; fr < 3; fr++) {
      var fig = [];
      S.notes.forEach(function (n, i) {
        if (n.hx) return;
        var gL = 0, gR = 0, xL = 0, xR = 0, j, m;
        function zaehl(q) { if (q.p !== n.p) return; if (q.h === 'L') { gL += q.hx ? 3 : 1; if (q.hx) xL++; } else { gR += q.hx ? 3 : 1; if (q.hx) xR++; } }
        for (j = i - 1; j >= 0 && n.s - S.notes[j].s < 2; j--) zaehl(S.notes[j]);
        for (j = i + 1; j < S.notes.length && S.notes[j].s - n.s < 2; j++) zaehl(S.notes[j]);
        /* Mehrheit: zwei Drittel, wenn ein im Video klar gesehener Ton dazugehört. Sind alle Nachbarn nur geraten, müssen sie einig sein,
           bis zu zwei Abweichler sind erlaubt, wenn mindestens sechs einig sind (Endprüfung 27.12.: Liegen die Hände eng und teilen sich
           Tasten, kippte die Regel sonst richtige Töne zur häufigeren Hand. Die Melodie in Aria Math, elfmal dasselbe E, davon je nach
           Import zwei oder drei falsch geraten, braucht die Abweichler). */
        var to = gL > gR ? 'L' : 'R', ges = gL + gR, mehr = Math.max(gL, gR);
        if (ges >= 3 && n.h !== to && ((to === 'L' ? xL : xR) ? mehr >= ges * 2 / 3 : mehr === ges || (ges - mehr <= 2 && mehr >= 6))) fig.push([n, to]);
      });
      if (!fig.length) break;
      fig.forEach(function (q) { q[0].h = q[1]; needF = true; });
    }
  }
  var fx = fixHands(); if (fx) needF = true;
  /* mit dem Originalvideo geprüft (echte Hände des Pianisten): diese Zuteilung steht fest */
  S.notes.forEach(function (n) { if (n.hx && n.h0 && n.h !== n.h0) { n.h = n.h0; needF = true; } });
  if (fresh || needH || needF) { S.notes.forEach(function (n) { n.f = null; }); fingering('L'); fingering('R'); }
  fingerFest();
  /* neues Stück: Kamera und Trennlinie neu beginnen (nichts vom vorigen Stück oder der Demo mitnehmen), Ausschnitt springt sofort richtig */
  AV.s = null; AV.w = null; AV.split = false; AV.a = {}; AV.b = {}; AV.off = null; AV.on = null; AV.t = -9; vis.a = null;
  applyView(); updateUI(); dirty();
  buildSections(); renderTimelineLayer();
  try { updateSub(); } catch (e) {}   /* Runde 7 (Prüfer r11): direkt nach dem Import fehlten "Teil 1 von 5" und die Teilleiste, die Ansicht sprang beim Wiederöffnen */
  fingerTemplates();
}
/* ============ Fingersatz-Vorlagen: echte Finger eines Pianisten, aus seinem Video erkannt (Ordner fingers/) ============
   Passt eine Vorlage zu den Tönen dieses Stücks (gleiche Töne zur gleichen Zeit), bekommt jeder erkannte Ton diesen Finger fest vorgegeben. */
function fingerTemplates() {
  if (S.demo || !S.notes.length || !window.fetch) return;
  var sig = S.notes.length + ':' + (S.songId || '') + ':' + S.notes[0].s;
  if (fingerTemplates.sig === sig) return; fingerTemplates.sig = sig;
  fetch('fingers/index.json').then(function (r) { return r.json(); }).then(function (L) {
    var n = S.notes.length, C = L.filter(function (e) { return Math.abs(e.n - n) <= e.n * 0.15; });
    (function next(i) {
      if (i >= C.length || fingerTemplates.sig !== sig) return;
      fetch('fingers/' + C[i].file).then(function (r) { return r.json(); }).then(function (T) {
        if (fingerTemplates.sig !== sig) return;
        var byP = {}; S.notes.forEach(function (m) { (byP[m.p] = byP[m.p] || []).push(m); });
        function near(q, off, win) { var arr = byP[q[1]], best = null, bd = win; if (!arr) return null; arr.forEach(function (m) { var d = Math.abs(m.s - (q[0] + off)); if (d < bd) { bd = d; best = m; } }); return best; }
        /* gemeinsamer Zeitversatz (anderes Auslesen desselben Videos) */
        var ds = []; T.notes.forEach(function (q) { var m = near(q, 0, 0.4); if (m) ds.push(m.s - q[0]); });
        ds.sort(function (a, b) { return a - b; }); var off = ds.length ? ds[ds.length >> 1] : 0, pairs = [];
        T.notes.forEach(function (q) { var m = near(q, off, 0.1); if (m) pairs.push([m, q]); });
        if (pairs.length < T.notes.length * 0.75) { next(i + 1); return; }
        S.notes.forEach(function (m) { delete m.fv; });
        var used = 0; pairs.forEach(function (pq) { if (pq[0].h === pq[1][3]) { pq[0].fv = pq[1][2]; used++; } });
        S.fvName = C[i].name; HPL.sig = ''; ['L', 'R'].forEach(function (k) { var o = hands[k]; o.fg = null; o.optKey = null; });
        toast('Fingersatz vom echten Pianisten übernommen: ' + used + ' Töne'); dirty();
      }).catch(function () { next(i + 1); });
    })(0);
  }).catch(function () {});
}

/* ============ Töne zu Ereignissen (Akkorde) ============ */
function groupEvents(N) {
  var evs = [], cur = null;
  for (var i = 0; i < N.length; i++) {
    if (!cur || N[i].s - cur.t > 0.055) { cur = { t: N[i].s, idx: [] }; evs.push(cur); }
    cur.idx.push(i);
  }
  return evs;
}
function buildEvents() {
  var N = S.notes; S.events = groupEvents(N);
  S.events.forEach(function (e) { e.idx.sort(function (a, b) { return N[a].p - N[b].p; }); });
}

/* ============ Hand-Zuordnung (links/rechts) per Viterbi ============ */
function assignHands() {
  var N = S.notes, E = S.events, K = E.length;
  if (!K) return;
  function stat(L, R) {
    var c = Math.max(0, L.length - 5) * 20 + Math.max(0, R.length - 5) * 20;
    [L, R].forEach(function (g) { if (g.length > 1) { var sp = g[g.length - 1] - g[0]; if (sp > 12) c += (sp - 12) * 2; } });
    L.forEach(function (p) { if (p > 60) c += (p - 60) * 0.6; else if (p > 54) c += (p - 54) * 0.12; });
    R.forEach(function (p) { if (p < 50) c += (50 - p) * 0.6; });
    return c;
  }
  function mean(a) { if (!a.length) return null; var s = 0; a.forEach(function (x) { s += x; }); return s / a.length; }
  var prev = [{ c: 0, lL: 48, lR: 72 }], layers = [];
  for (var k = 0; k < K; k++) {
    var ids = E[k].idx, ps = ids.map(function (i) { return N[i].p; }), n = ps.length, cur = [];
    for (var m = 0; m <= n; m++) {
      var L = ps.slice(0, m), R = ps.slice(m), mL = mean(L), mR = mean(R), sc = stat(L, R), best = null;
      for (var j = 0; j < prev.length; j++) {
        var pj = prev[j], c = pj.c + sc;
        if (mL != null) c += 0.18 * Math.abs(mL - pj.lL);
        if (mR != null) c += 0.18 * Math.abs(mR - pj.lR);
        if (!best || c < best.c) best = { c: c, b: j, lL: mL != null ? mL : pj.lL, lR: mR != null ? mR : pj.lR };
      }
      cur.push(best);
    }
    layers.push(cur); prev = cur;
  }
  var bi = 0; for (var q = 1; q < prev.length; q++) if (prev[q].c < prev[bi].c) bi = q;
  for (var kk = K - 1; kk >= 0; kk--) {
    var ids2 = E[kk].idx;
    for (var z = 0; z < ids2.length; z++) N[ids2[z]].h = z < bi ? 'L' : 'R';
    bi = layers[kk][bi].b;
  }
}

/* ============ Fingersatz-Vorschlag (Dynamische Programmierung) ============ */
var OFF = [0, 2, 4, 5, 7];
function combos(k) {
  var out = [];
  (function rec(st, cur) {
    if (cur.length === k) { out.push(cur.slice()); return; }
    for (var f = st; f <= 5; f++) { cur.push(f); rec(f + 1, cur); cur.pop(); }
  })(1, []);
  return out;
}
function fingering(hand) {
  var N = S.notes, seq = [];
  S.events.forEach(function (e) {
    var ii = e.idx.filter(function (i) { return N[i].h === hand; });
    if (ii.length) seq.push({ t: e.t, idx: ii });
  });
  if (!seq.length) return;
  var prev = null, layers = [];
  seq.forEach(function (st, si) {
    var use = st.idx.slice(0, 5), ps = use.map(function (i) { return N[i].p; }), cs = combos(use.length), cur = [];
    cs.forEach(function (cmb) {
      var fing = hand === 'R' ? cmb : cmb.slice().reverse();
      var T = [], tm = 0, cost = 0;
      for (var i = 0; i < ps.length; i++) {
        var t = hand === 'R' ? ps[i] - OFF[fing[i] - 1] : ps[i] + OFF[fing[i] - 1];
        T.push(t); tm += t;
        var nfe = N[use[i]].fe; if (nfe) cost += 0.55 * Math.abs(nfe - fing[i]);
        if (isBlack[ps[i]]) { if (fing[i] === 1) cost += 0.7; else if (fing[i] === 5) cost += 0.9; else if (fing[i] === 4) cost += 0.25; }
        if (ps.length === 1) cost += [0.35, 0.05, 0, 0.1, 0.4][fing[i] - 1];
      }
      tm /= ps.length;
      T.forEach(function (t) { cost += 0.9 * Math.abs(t - tm); });
      var best = null;
      if (!prev) best = { c: cost, b: -1 };
      else {
        var gap = st.t - seq[si - 1].t;
        for (var j = 0; j < prev.length; j++) {
          var pj = prev[j], d = Math.abs(tm - pj.tm), tc = 0.5 * d + Math.max(0, d - 5) * 0.6;
          if (gap > 1.2) tc *= 0.3;
          for (var a = 0; a < fing.length; a++) for (var b = 0; b < pj.fing.length; b++)
            if (fing[a] === pj.fing[b] && ps[a] !== pj.ps[b]) tc += 2.5;
          var c = pj.c + cost + tc;
          if (!best || c < best.c) best = { c: c, b: j };
        }
      }
      cur.push({ fing: fing, ps: ps, tm: tm, c: best.c, b: best.b });
    });
    layers.push({ use: use, st: cur }); prev = cur;
  });
  var bi = 0; for (var q = 1; q < prev.length; q++) if (prev[q].c < prev[bi].c) bi = q;
  for (var li = layers.length - 1; li >= 0; li--) {
    var s = layers[li].st[bi];
    seq[li].idx.forEach(function (i) { N[i].f = 0; });
    layers[li].use.forEach(function (ni, z) { N[ni].f = s.fing[z]; });
    bi = s.b;
  }
}

/* ============ Ansicht: Fokus auf eine Hand ============ */
function applyView() {
  var f = S.focus, N = S.notes;
  S.vnotes = f === 'B' ? N : N.filter(function (n) { return n.h === f; });
  S.vevents = groupEvents(S.vnotes);
  S.maxDur = 1; S.vnotes.forEach(function (n) { S.maxDur = Math.max(S.maxDur, n.e - n.s); });
  if (S.vnotes.length) {
    var lo = 99, hi = -1;
    S.vnotes.forEach(function (n) { lo = Math.min(lo, wl[n.p]); hi = Math.max(hi, wl[n.p] + (isBlack[n.p] ? 0.58 : 1)); });
    S.range = { lo: lo, hi: hi };
  } else S.range = { lo: 14, hi: 34 };
  renderTimelineLayer(); dirty();
}
var FOCUS_TXT = { B: 'Beide Hände', L: 'Linke Hand', R: 'Rechte Hand' };
function applyFocusUI() {
  Array.prototype.forEach.call(document.querySelectorAll('#focus button'), function (b) { b.classList.toggle('on', b.dataset.f === S.focus); });
  var chip = $('chip');
  if (S.focus === 'B') chip.style.display = 'none';
  else { chip.style.display = 'flex'; chip.querySelector('span').textContent = FOCUS_TXT[S.focus]; chip.querySelector('i').style.background = S.focus === 'L' ? COLS.L.hex : COLS.R.hex; }
}
function setFocus(f) {
  if (S.focus === f) return;
  if (uebLaeuft() && P.mode !== 'watch' && !P.start && f !== P.hand) return;   /* 26.12. (Fund F1): mitten in einer Übung wechselt die Hand nie, auch nicht über einen anderen Weg als die drei Knöpfe */
  S.focus = f; applyFocusUI(); applyView(); armStop(); updateUI();
  if (uebLaeuft() && P.mode === 'watch' && !P.start) ansehenHand(f); if (M.on) { $('chip').style.display = 'none'; micResync(); }
  hands.L.x = hands.R.x = null; hands.L.tips = []; hands.R.tips = []; AV.s = null;
  if (S.demo) return;
}
Array.prototype.forEach.call(document.querySelectorAll('#focus button'), function (b) { b.onclick = function () { if (handFest(this.dataset.f)) return; setFocus(this.dataset.f); }; });
/* 26.12. (Funde F1, F43): Hand, A, B und Schleife stehen fest, solange eine Übung läuft. Vorher zählte die App nach einem Tipp auf „Links“ mit den Tönen der
   anderen Hand weiter: Lektion sofort „geschafft, 0 %“, beim Stück Sterne für eine Hand, die nicht gespielt hat. Die Knöpfe sind dabei sichtbar blasser,
   ein Tipp sagt in einem Satz, warum. Ist die Übung vorbei und nur das Ergebnis weggetippt, endet sie hier ganz und alles ist wieder frei. */
function uebLaeuft() { return P.active && !P.fin; }
/* 26.12. (Fund N15): In einer Lektion gibt es nach „Jetzt spielen“ nur drei Knöpfe. Vorher standen dort über 20 (Hände, Tempo, A, B, Schleife …) für fünf Töne */
function lektLeiste(an) {
  var b = document.body.classList, da = b.contains('lk-nur'), l = $('lkleiste'); if (an === da && (!an || l)) return;
  if (an && !l) { l = document.createElement('div'); l.id = 'lkleiste';
    l.innerHTML = '<button type="button" data-w="z">' + ICO.back + '<span>Zurück</span></button><button type="button" data-w="h">' + ICO.play + '<span>Nochmal anhören</span></button><button type="button" data-w="s">' + ICO.next + '<span>Überspringen</span></button>';
    document.body.appendChild(l);   /* fest am unteren Rand: die Vollansicht blendet #controls beim Spielen aus, diese drei bleiben */
    l.onclick = function (e) { var k = e.target.closest ? e.target.closest('button') : null, w = k && k.dataset.w; if (!w) return;
      if (w === 's') { $('next').onclick(); return; }
      hhWeg(); pracStop(); v.pause(); if (w === 'h') KTLektion.ansehen(); else KTLektion.ueben(); }; }
  b.toggle('lk-nur', an); try { window.dispatchEvent(new Event('resize')); } catch (e) {}
}
var HAND_FEST = { R: 'In dieser Lektion spielst du mit der rechten Hand.', L: 'In dieser Lektion spielst du mit der linken Hand.', B: 'In dieser Lektion spielst du mit beiden Händen.' };
function handFest(f) {
  if (!P.active) return false;
  if (P.fin) { pracStop(); return false; }
  if (P.mode === 'watch') return false;   /* beim Ansehen zählt nichts, dort darf die Hand wechseln */
  if (f !== P.hand) { if (lekt()) toast(HAND_FEST[P.hand]); else toast('Die Hand steht für diese Übung fest.', 'Andere Hand', function () { $('pracbtn').click(); }); }
  return true;
}
/* 26.12. (Entscheidung zum Paket): Beim Ansehen gibt es kein Ergebnis und keine Sterne, Anfang und Ende hängen nicht an der Hand. Die Hand wechselt dort frei,
   die Schleife läuft weiter. Spielt die neue Hand in diesem Teil nichts, sagt es ein Satz. */
function ansehenHand(f) {
  P.hand = f; var E = S.vevents, k0 = -1, k1 = -1;
  for (var i = 0; i < E.length; i++) if (E[i].t >= S.A - 0.01 && E[i].t < S.B) { if (k0 < 0) k0 = i; k1 = i; }
  P.k0 = k0; P.k1 = k1; P.ev = []; for (i = k0; k0 >= 0 && i <= k1; i++) P.ev.push({ k: i, t: E[i].t, ps: evPitches(i) });
  if (k0 < 0) toast(HN[f] + ' spielt in ' + (P.spot ? 'dieser Stelle' : secName(P.sec)) + ' nichts');
}
function abFest() {
  if (!P.active) return false;
  if (P.fin) { pracStop(); return false; }
  toast('Anfang und Ende stehen für diese Übung fest.'); return true;
}
function pracSperre() {
  var an = uebLaeuft(), hf = an && P.mode !== 'watch'; $('focus').classList.toggle('zu', hf); document.body.classList.toggle('ueb-fest', an); lektLeiste(an && P.mode === 'wait' && !!lekt());
  if (window.__vpupd) window.__vpupd();   /* Bedienung passend zum neuen Zustand zeigen oder zurücknehmen */
  Array.prototype.forEach.call(document.querySelectorAll('#focus button'), function (b) { if (hf && b.dataset.f !== P.hand) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); });
  ['setA', 'setB', 'loopT', 'clrAB', 'abc', 'abc2'].forEach(function (i) { var e = $(i); if (!e) return; if (an) e.setAttribute('aria-disabled', 'true'); else e.removeAttribute('aria-disabled'); });
}

/* ============ Wiedergabe-Steuerung ============ */
var demoT = 0;
var TOV = null;   /* nur für Tests: feste Zeit */
function T() { if (TOV != null) return TOV; return S.demo ? demoT : v.currentTime + S.set.sync / 1000; }
function seekDisp(t) { v.currentTime = clamp(t - S.set.sync / 1000, 0, v.duration || 0); if (window.KTStage3D && KTStage3D.clear) KTStage3D.clear(); ST3.held = {}; dirty(); }
function evIdx(t) {
  var E = S.vevents, i = -1;
  for (var a = 0, b = E.length - 1; a <= b;) { var m = (a + b) >> 1; if (E[m].t <= t + 0.03) { i = m; a = m + 1; } else b = m - 1; }
  return i;
}
function armStop() {
  S.stopAt = null;
  if (!S.stepOn) return;
  var i = evIdx(T());
  if (i + 1 < S.vevents.length) S.stopAt = S.vevents[i + 1].t;
}
function play() { if (S.demo) return; stueckWarm(); armStop(); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
$('play').onclick = function () { if (S.demo) { $('file').click(); return; } if (v.paused) play(); else v.pause(); };
$('next').onclick = function () {
  /* 26.12. (Fund N2): im Warten überspringt „Weiter“ den verlangten Ton. Beim letzten Ton tat es nichts, die Übung hing ohne Ergebnis fest */
  if (uebLaeuft() && P.mode === 'wait' && M.on && M.E.length && M.i >= P.k1) { P.bad[M.i] = true; pracFinish(); return; }
  var i = evIdx(T()), E = S.vevents; if (i + 1 >= E.length) return;
  seekDisp(E[i + 1].t + (v.paused ? 0.015 : -0.02)); if (!v.paused) armStop(); if (M.on) setTimeout(micResync, 60);
};
$('prev').onclick = function () {
  var i = evIdx(T()), E = S.vevents;
  if (i < 0) { seekDisp(0); return; }
  var tgt = (T() - E[i].t > 0.5 || i === 0) ? E[i].t : E[i - 1].t;
  seekDisp(tgt + (v.paused ? 0.015 : -0.02)); if (!v.paused) armStop(); if (M.on) setTimeout(micResync, 60);
};
/* Von vorne: an den Anfang des Abschnitts (A) oder kurz vor den ersten Ton; spielt weiter, wenn es lief */
$('mrec').onclick = function () { if (MR.on) recStop(); else { $('sheet').style.display = 'none'; recStart(); } };
$('repeat').onclick = function () {
  if (S.demo) return;
  if (P.active) { pracStart(P.sec, P.hand, P.mode); return; }
  var was = !v.paused, E = S.vevents;
  var t0 = (S.A != null && S.B != null && S.B > S.A) ? S.A : Math.max(0, (E.length ? E[0].t : 0) - 1);
  if (M.on) { M.ok = 0; M.bad = 0; M.fails = 0; }
  seekDisp(t0); dirty();
  if (M.on && FLUSS) { if (was) v.pause(); M.i = -1; setTimeout(micResync, 60); } else if (was) play(); else if (M.on) setTimeout(micResync, 60);
  toast('Von vorne');
};
$('stepmode').onclick = function () { S.stepOn = !S.stepOn; armStop(); updateUI(); toast(S.stepOn ? 'Schritt für Schritt an: Das Stück hält nach jedem Ton an. Mit Play geht es weiter.' : 'Schritt für Schritt aus'); };   /* 26.12. (Funde F29, N16): „Warten“ heißt nur die Übungsart */
var spBtns = document.querySelectorAll('#speeds button');
function syncSpeedUI() { Array.prototype.forEach.call(spBtns, function (b) { b.classList.toggle('on', parseFloat(b.dataset.s) === S.speed); }); var sc2 = $('spdc'); if (sc2) sc2.textContent = Math.round((S.speed || 1) * 100) + '\u202F%'; var sc3 = $('spdc2'); if (sc3) { sc3.textContent = Math.round((S.speed || 1) * 100) + '\u202F%'; sc3.classList.toggle('on', (S.speed || 1) < 1); } }
Array.prototype.forEach.call(spBtns, function (b) { b.onclick = function () { S.speed = parseFloat(this.dataset.s); v.playbackRate = S.speed; syncSpeedUI(); }; });
/* 26.12. (Funde F23, N36): A und B an derselben Stelle gab eine Schleife der Länge 0, und B vor A verschob A stillschweigend. Jetzt gilt B nur hinter A
   (mindestens eine halbe Sekunde), sonst sagt ein Satz, was zu tun ist. Beim ersten Tipp auf A oder B erklärt ein Satz, was die beiden sind. */
var AB_MIN = 0.5;
function abErklaert() { try { if (localStorage.getItem('kt:ab:erkl')) return true; localStorage.setItem('kt:ab:erkl', '1'); } catch (e) { return true; } return false; }
$('setA').onclick = function () {
  if (abFest()) return;
  S.A = v.currentTime; if (S.B != null && S.B < S.A + AB_MIN) { S.B = null; S.loopOn = false; } saveSong(); updateUI(); renderTimelineLayer();
  if (!abErklaert()) toast('A ist der Anfang der Stelle, die du wiederholen willst. Spiel weiter und tippe am Ende auf B.');
  else if (S.B == null) toast('Anfang gesetzt. Tippe am Ende der Stelle auf B.');
};
$('setB').onclick = function () {
  if (abFest()) return;
  var neu = !abErklaert();
  if (S.A == null) {
    if (v.currentTime < AB_MIN) { toast(neu ? 'A ist der Anfang einer Stelle, B ihr Ende. Spiel erst ein Stück und tippe am Ende der Stelle auf B.' : 'Spiel erst ein Stück und tippe am Ende der Stelle auf B.'); return; }
    S.A = Math.max(0, v.currentTime - 4);
  }
  if (v.currentTime < S.A + AB_MIN) { toast(neu ? 'A ist der Anfang einer Stelle, B ihr Ende. B muss hinter A liegen: spiel weiter und tippe dann auf B.' : 'B muss hinter A liegen. Spiel weiter und tippe dann auf B.'); return; }
  S.B = v.currentTime;
  S.loopOn = true; saveSong(); updateUI(); renderTimelineLayer();
  if (neu) toast('B ist das Ende der Stelle. Sie wiederholt sich jetzt von A bis B.');
};
$('loopT').onclick = function () { if (abFest()) return; S.loopOn = !S.loopOn; updateUI(); };
$('spdc').onclick = function () {
  var L = [1, 0.75, 0.5, 0.25], cur = S.speed || 1, k = L.indexOf(cur), nx = L[(k + 1) % L.length];
  var b = document.querySelector('#speeds button[data-s="' + nx + '"]'); if (b) b.click();
};
$('spdc2').onclick = function () { $('spdc').click(); updateUI(); };
$('abc2').onclick = function () { $('abc').click(); updateUI(); };
$('abc').onclick = function () {
  if (S.A == null) $('setA').click(); else if (S.B == null) $('setB').click(); else $('clrAB').click();
};
$('clrAB').onclick = function () { if (abFest()) return; S.A = S.B = null; S.loopOn = false; saveSong(); updateUI(); renderTimelineLayer(); };
v.onplay = v.onpause = v.onseeked = function () { updateUI(); renderTimelineLayer(); dirty(); };
/* Beim Spielen treten die Knöpfe nach 3 s zurück (30 %), jede Berührung holt sie für 3 s wieder */
var CALM = { t: 0 };
function calmArm() { clearTimeout(CALM.t); document.body.classList.remove('calm'); if (!v.paused && !S.demo) CALM.t = setTimeout(function () { if (!v.paused && document.body.classList.contains('neon')) document.body.classList.add('calm'); }, 3000); }
v.addEventListener('play', calmArm);
/* Start eines Liedes: Titel erscheint und zerfällt Buchstabe für Buchstabe in Licht (nur einmal je Lied, nur am Anfang) */
var INTRO = {};
v.addEventListener('play', function () {
  if (!document.body.classList.contains('neon') || !S.set.fx || T() > 1.5 || INTRO[S.songId]) return;
  INTRO[S.songId] = 1;
  var el = $('intro'), txt = shortName(songName()).slice(0, 60), cur = $('fsub') ? $('fsub').textContent : '';
  /* gut lesbare Titelkarte: blendet ruhig ein und aus, nichts fällt oder fliegt */
  el.innerHTML = '<div class="ti"><b></b>' + (cur ? '<small></small>' : '') + '</div>'; el.querySelector('b').textContent = txt; if (cur) el.querySelector('small').textContent = cur;
  el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); el.innerHTML = ''; }, 2300);
}); v.addEventListener('pause', calmArm);
document.addEventListener('pointerdown', calmArm, true);
v.addEventListener('pause', function () { if (M.on && flussPause()) return; if (M.on) { M.deaf = performance.now() + 550; setTimeout(function () { if (v.paused) micResync(); }, 120); } });
v.onloadedmetadata = function () { $('vidbtn').style.display = v.videoWidth ? 'grid' : 'none'; $('pracbtn').style.display = 'grid'; applySettingsUI(); updateUI(); renderTimelineLayer(); dirty(); };
$('vidbtn').onclick = function () { S.set.video = !S.set.video; saveSettings(); applySettingsUI(); };

document.addEventListener('keydown', function (e) {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
  if (e.code === 'Space') { e.preventDefault(); $('play').click(); }
  else if (e.code === 'ArrowRight') $('next').click();
  else if (e.code === 'ArrowLeft') $('prev').click();
  else if (e.code === 'KeyR') $('repeat').click();
});
/* 26.12. (N33): die Leiste zählt Anschläge (ein Griff aus drei Tönen = 1), genau wie die Übung („Ton 3 von 5“) und das Ergebnis. Karte und
   Stufenblatt nennen die einzelnen Töne („261 Töne“). Damit die zwei Zahlen sich nicht widersprechen, nennt das Stufenblatt jetzt beide (stufenBlatt). */
function updateUI() {
  updateSub();
  $('ntot').textContent = S.vevents.length;
  $('ncur').textContent = Math.max(0, evIdx(T()) + 1);
  $('tcur').textContent = fmt(S.demo ? 0 : v.currentTime); TXT.tc = TXT.nc = '';
  $('tdur').textContent = v.duration || S.set.fullbar === false ? fmt(v.duration || 0, 0) : fmt(S.notes.length ? S.notes[S.notes.length - 1].e : 0, 0);   /* Paket U 17.12. (Planer: „0:00.0 / 0:00“ wirkt billig): ohne Videolänge die Länge aus dem letzten Ton (Planer 6.6.18: der Platzhalter „–:––“ wirkte im Blindtest kaputt) */
  $('clrAB').classList.toggle('vis', S.A != null || S.B != null); $('clrAB').parentNode.classList.toggle('ab', S.A != null || S.B != null);
  setPlayIcon(S.demo ? true : v.paused);
  $('stepmode').classList.toggle('on', S.stepOn);
  $('loopT').classList.toggle('on', S.loopOn);
  $('setA').textContent = S.A != null ? 'A ' + fmt(S.A, 0) : 'A';
  $('setB').textContent = S.B != null ? 'B ' + fmt(S.B, 0) : 'B';
  $('spdc').textContent = Math.round((S.speed || 1) * 100) + '\u202F%';   /* 26.12. (Fund F42): quer dieselbe Schreibweise wie hoch */
  if (S.A == null || S.B == null) $('abc').textContent = S.A == null ? 'A' : 'B'; else $('abc').innerHTML = 'A·B' + ICO.x; $('abc').classList.toggle('on', S.A != null && S.B != null);
  /* Zeitzeile (Hochformat): Tempo und Wiederholen als kleine Glas-Chips statt eigener Reihe, wie im Referenzbild */
  $('spdc2').textContent = Math.round((S.speed || 1) * 100) + '\u202F%'; $('spdc2').classList.toggle('on', (S.speed || 1) < 1);
  $('abc2').textContent = S.A == null ? 'A\u200AB' : S.B == null ? 'bis B' : 'A\u200AB \u00D7'; $('abc2').classList.toggle('on', S.A != null);
}

/* ============ Zeitleiste ============ */
var tlLayer = document.createElement('canvas'), tlHi = document.createElement('canvas'), tlDims = { w: 0, h: 0 }, tlRef = false;
function sizeCanvas(c, cap, force) {
  var r = c.getBoundingClientRect(), dpr = force || Math.min(window.devicePixelRatio || 1, cap || 3);   /* force: feste Pixeldichte nur für die Videoaufnahme */
  var w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  return { w: r.width, h: r.height, dpr: dpr, b: r.bottom };
}
var tlLab = [];   /* Runde 16: Abschnittsnummern, damit der Abspielkopf sie nicht verdeckt */
function renderTimelineLayer() {
  var d = sizeCanvas(tl), W = tl.width, H = tl.height;
  tlLayer.width = W; tlLayer.height = H;
  var c = tlLayer.getContext('2d'); c.clearRect(0, 0, W, H);
  var dur = v.duration || (S.notes.length ? S.notes[S.notes.length - 1].e : 1);
  if (S.A != null && S.B != null && S.B > S.A) {
    c.fillStyle = 'rgba(246,239,227,.10)'; c.fillRect(S.A / dur * W, 0, (S.B - S.A) / dur * W, H);
  }
  var refTL = document.body.classList.contains('neon'); tlRef = refTL;
  tlHi.width = W; tlHi.height = H; var hc = tlHi.getContext('2d'); hc.clearRect(0, 0, W, H);
  if (S.notes.length && refTL) {
    /* Paket U 17.12. (Blindset 9: die Leiste wirkt wie ein Standard-Abspieler; alle Themenbilder 2, 4, 5, 6, 7 zeigen eine Welle in der Themenfarbe über einer Fortschrittslinie mit leuchtendem Knopf):
       eine Welle aus den Tönen der gewählten Hand, gespielt hell mit Schein, noch offen gedämpft. Die helle Fassung liegt in tlHi und wird beim Zeichnen bis zum Abspielkopf aufgedeckt. */
    var dp = d.dpr, step = Math.max(3, Math.round(2.3 * dp)), nb = Math.ceil(W / step), cy = H * 0.46, amp = H * 0.28, A = new Float32Array(nb);
    S.notes.forEach(function (n) {
      if (!(S.focus === 'B' || S.focus === n.h)) return;
      var vel = n.v > 1 ? n.v / 127 : (n.v > 0 ? n.v : 0.8);
      var b0 = Math.floor(n.s / dur * W / step), b1 = Math.max(b0, Math.floor(n.e / dur * W / step));
      for (var b = Math.max(0, b0); b <= b1 && b < nb; b++) A[b] += (b === b0 ? 0.42 : 0.1) * vel;
      for (var b2 = b0 + 1; b2 <= b0 + 3 && b2 < nb; b2++) if (b2 >= 0) A[b2] += 0.22 * (1 - (b2 - b0) / 4) * vel;
    });
    var wv = THM.wv || [190, 150, 255], bw = Math.max(1, step - Math.round(dp * 1.1));
    c.fillStyle = rgba(wv, 0.34); hc.save(); hc.shadowColor = rgba(wv, 0.8); hc.shadowBlur = 4 * dp; hc.fillStyle = rgba(mixc(wv, WHITE, 0.18), 1);
    for (var b3 = 0; b3 < nb; b3++) {
      if (A[b3] < 0.02) continue;
      var hs = Math.sin(b3 * 12.9898 + 3.1) * 43758.5453; hs -= Math.floor(hs);
      var hh = Math.max(dp * 0.75, Math.min(1, A[b3]) * (0.45 + 0.55 * hs) * amp);
      c.fillRect(b3 * step, cy - hh, bw, hh * 2); hc.fillRect(b3 * step, cy - hh, bw, hh * 2);
    }
    hc.restore();
    var ty = H - 5 * dp; c.fillStyle = 'rgba(255,255,255,.13)'; c.fillRect(0, ty - dp, W, 2 * dp);
  } else if (S.notes.length) {
    /* Stärke der Musik als feiner Verlauf hinter den Tönen (laute Stellen höher) */
    envAt(0);
    if (ENV.a && document.body.classList.contains('neon')) {
      var eg = c.createLinearGradient(0, 0, 0, H); eg.addColorStop(0, rgba(THM.ui, 0.30)); eg.addColorStop(1, rgba(THM.ui, 0.04));
      c.fillStyle = eg; c.beginPath(); c.moveTo(0, H);
      for (var ex0 = 0; ex0 <= W; ex0 += 2 * d.dpr) { var te0 = ex0 / W * dur; c.lineTo(ex0, H - H * 0.82 * envAt(te0)); }
      c.lineTo(W, H); c.closePath(); c.fill();
    }
    var lo = 108, hi = 21; S.notes.forEach(function (n) { lo = Math.min(lo, n.p); hi = Math.max(hi, n.p); }); hi = Math.max(hi, lo + 12);
    var pad = 7 * d.dpr, bh = Math.max(2, 2.2 * d.dpr);
    ['L', 'R'].forEach(function (hk) {
      var on = S.focus === 'B' || S.focus === hk;
      c.fillStyle = rgba(COLS[hk].rgb, on ? 0.62 : 0.18);
      S.notes.forEach(function (n) {
        if (n.h !== hk) return;
        var x = n.s / dur * W, w = Math.max(1.2 * d.dpr, (n.e - n.s) / dur * W), y = H - pad - (n.p - lo) / (hi - lo) * (H - 2 * pad);
        c.fillRect(x, y, w, bh);
      });
    });
  }
  function flag(x, label) {
    c.fillStyle = '#F6EFE3'; c.fillRect(x - d.dpr, 0, 2 * d.dpr, H);
    c.font = '700 ' + 10 * d.dpr + 'px Schibsted, system-ui'; c.textBaseline = 'top'; c.textAlign = label === 'A' ? 'left' : 'right';
    c.fillText(label, x + (label === 'A' ? 4 : -4) * d.dpr, 3 * d.dpr);
  }
  tlLab = [];
  if (SEC.length > 1) {
    /* Abschnitte: feine Trenner, oben ein Messingstrich je nach Sternen */
    var phD = mixc(THM.ph || [226, 68, 133], [60, 40, 70], 0.35);
    c.fillStyle = refTL ? rgba(phD, 0.32) : 'rgba(246,239,227,.16)';
    SEC.forEach(function (s, i) { if (i) c.fillRect(s.s / dur * W, refTL ? 3 * d.dpr : 0, Math.max(1, d.dpr), H); });
    c.font = (refTL ? '600 ' + 8.5 * d.dpr : '600 ' + 9.5 * d.dpr) + 'px Schibsted, system-ui'; c.textBaseline = 'top'; c.textAlign = 'left';
    SEC.forEach(function (s, i) {
      var x0 = s.s / dur * W, x1 = s.e / dur * W, n = starsOf(i, 'R') + starsOf(i, 'L') + starsOf(i, 'B');
      if (n) { c.fillStyle = 'rgba(223,186,108,' + (0.35 + 0.65 * n / 9) + ')'; c.fillRect(x0 + d.dpr, 0, Math.max(1, (x1 - x0) * n / 9 - 2 * d.dpr), (refTL ? 1.5 : 2.5) * d.dpr); }
      if (x1 - x0 > 14 * d.dpr) { c.fillStyle = n >= 6 ? '#DFBA6C' : refTL ? rgba(phD, 1) : 'rgba(246,239,227,.42)'; c.fillText(String(i + 1), x0 + (refTL ? 3 : 4) * d.dpr, (refTL ? 3 : 5) * d.dpr); tlLab.push({ x: x0 + (refTL ? 3 : 4) * d.dpr, y: (refTL ? 3 : 5) * d.dpr, t: String(i + 1), f: c.font, col: c.fillStyle }); }
    });
  }
  if (S.A != null) flag(S.A / dur * W, 'A');
  if (S.B != null) flag(S.B / dur * W, 'B');
  tlDims = { w: W, h: H };
}
/* 21.12. FL21 (Marvin 23:14 UTC „Mach es 100 mal flüssiger“): Spielansicht ohne teure Zwischenschritte beim Zusammensetzen der Seite, gleiches Aussehen.
   Glasknöpfe der Spielansicht ohne Live-Unschärfe (liegen auf ruhigem Grund, Unterschied höchstens 9 Farbstufen), weicher Bühnenrand als Verlauf darüber
   statt Maske über der ganzen Bühne, Zeitleiste nur bei Änderung neu. Rückfall: Einstellung fl21:false oder ?fl21=0 */
var FL21 = { on: null, url: /[?&]fl21=0/.test(location.search) };
function applyFl21() { FL21.on = S.set.fl21 !== false && !FL21.url; document.documentElement.classList.toggle('kt-fl21', FL21.on); TLC.d = null; }
var TLC = { d: null, k: '' };   /* 21.12. FL21: Zeitleiste nur neu zeichnen, wenn sich etwas ändert (vorher jedes Bild: zwei Schatten-Weichzeichner und ein Hochladen der Fläche) */
function drawTimeline() {
  /* 26.12. (Endprüfung 6): Kam die Bedienung zurück, war die Zeitleiste bis zu 0,35 s lang nur 1 x 1 Bildpunkt groß und stand als volle Farbfläche da.
     Jetzt misst sie in dem Fall sofort neu, und solange sie wirklich keine Fläche hat, wird nichts gemalt. */
  if (tl.width < 2 || tl.height < 2) { var tr = tl.getBoundingClientRect(); if (tr.width < 2 || tr.height < 2) return; renderTimelineLayer(); if (tl.width < 2 || tl.height < 2) return; }
  if (tl.width !== tlDims.w || tl.height !== tlDims.h) renderTimelineLayer();
  var dur = v.duration || 1, dpr = Math.min(window.devicePixelRatio || 1, 3), x = (S.demo ? 0 : v.currentTime) / dur * tl.width;
  var ph = document.body.classList.contains('neon') ? (THM.ph || [226, 68, 133]) : [210, 58, 85];   /* Referenz: Abspielkopf pink #E24485, je Thema eigener Akzent */
  if (FL21.on) { var tk = Math.round(x * 8) + '|' + tl.width + 'x' + tl.height + '|' + tlRef + '|' + ph + '|' + THM.wv; if (TLC.d === tlDims && TLC.k === tk) return; TLC.d = tlDims; TLC.k = tk; }   /* Achtelpixel: der Kopf steht so genau wie vorher */
  else TLC.d = null;
  tcx.clearRect(0, 0, tl.width, tl.height); tcx.drawImage(tlLayer, 0, 0);
  if (tlRef) {
    /* Paket U 17.12.: gespielter Teil hell, darunter Fortschrittslinie mit leuchtendem Knopf wie auf den Themenbildern */
    var wv = THM.wv || [190, 150, 255], ty = tl.height - 5 * dpr;
    if (x > 0) tcx.drawImage(tlHi, 0, 0, x, tl.height, 0, 0, x, tl.height);
    tcx.save(); tcx.shadowColor = rgba(wv, 0.9); tcx.shadowBlur = 6 * dpr; tcx.fillStyle = rgba(mixc(wv, WHITE, 0.1), 1); tcx.fillRect(0, ty - dpr, x, 2 * dpr);
    tcx.fillStyle = 'rgba(255,255,255,.5)'; tcx.fillRect(x - 0.5 * dpr, 2 * dpr, dpr, ty - 4 * dpr);
    tcx.shadowBlur = 9 * dpr; tcx.beginPath(); tcx.arc(Math.max(5 * dpr, x), ty, 5 * dpr, 0, Math.PI * 2); tcx.fillStyle = rgba(mixc(wv, WHITE, 0.25), 1); tcx.fill();
    tcx.shadowBlur = 0; tcx.beginPath(); tcx.arc(Math.max(5 * dpr, x), ty, 2.4 * dpr, 0, Math.PI * 2); tcx.fillStyle = '#fff'; tcx.fill(); tcx.restore();
  } else {
  var g = tcx.createLinearGradient(x - 12 * dpr, 0, x, 0); g.addColorStop(0, rgba(ph, 0)); g.addColorStop(1, rgba(ph, 0.28));
  tcx.fillStyle = g; tcx.fillRect(x - 12 * dpr, 0, 12 * dpr, tl.height);
  tcx.fillStyle = rgba(ph, 1); tcx.fillRect(x - dpr, 0, 2 * dpr, tl.height);
  tcx.beginPath(); tcx.moveTo(x - 4 * dpr, 0); tcx.lineTo(x + 4 * dpr, 0); tcx.lineTo(x + 4 * dpr, 3 * dpr); tcx.lineTo(x, 7 * dpr); tcx.lineTo(x - 4 * dpr, 3 * dpr); tcx.closePath(); tcx.fill();
  }
  /* Runde 16 (Prüfer r21: der Abspielkopf verdeckte die Abschnittsnummer): liegt der Kopf auf einer Nummer, steht die Nummer mit dunklem Rand davor */
  for (var li = 0; li < tlLab.length; li++) {
    var L = tlLab[li]; tcx.font = L.f; var tw = tcx.measureText(L.t).width;
    if (x + 5 * dpr < L.x - 2 * dpr || x - 5 * dpr > L.x + tw + 2 * dpr) continue;
    tcx.textBaseline = 'top'; tcx.textAlign = 'left'; tcx.lineJoin = 'round'; tcx.lineWidth = 3 * dpr; tcx.strokeStyle = 'rgba(14,9,22,.92)';
    tcx.strokeText(L.t, L.x, L.y); tcx.fillStyle = L.col; tcx.fillText(L.t, L.x, L.y);
  }
}
var drag = false;
function tlSeek(e) { if (S.demo) return; var r = tl.getBoundingClientRect(); v.currentTime = clamp((e.clientX - r.left) / r.width * (v.duration || 0), 0, v.duration || 0); dirty(); updateUI(); }
tl.onpointerdown = function (e) { drag = true; try { tl.setPointerCapture(e.pointerId); } catch (er) {} tlSeek(e); };
tl.onpointermove = function (e) { if (drag) tlSeek(e); };
tl.onpointerup = tl.onpointercancel = function () { drag = false; if (!v.paused) armStop(); if (M.on) setTimeout(micResync, 60); };

/* ============ Bühne ============ */
var HZB = [0.75, 40, 0.17, 0.35];   /* Platz unter den Tasten für die Handgelenke: Anteil der Tastenhöhe, mindestens, höchstens, Beginn des Ausblendens */
var NEON = true;   /* Neon-Aussehen (Standard) oder klassisch */
var AUR = { c: null, t: -9, fx: null };
var vis = { s: 14, w: 20 }, followC = 34;
var hands = { L: { cx: null, dy: 0, tips: [] }, R: { cx: null, dy: 0, tips: [] } };
['L', 'R'].forEach(function (k) { for (var i = 0; i < 5; i++) hands[k].tips.push({ x: null, y: null, on: false, note: null }); });
var pa = [], glowA = [], padHand = [], flashT = [], parts = [], prevT = 0, lastTs = 0, nowS = 0;
function lowerBound(arr, t) { var a = 0, b = arr.length; while (a < b) { var m = (a + b) >> 1; if (arr[m].s < t) a = m + 1; else b = m; } return a; }
function rrect(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function rbot(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.lineTo(x + w, y + h - r);
  c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.closePath();
}
/* Automatischer Ausschnitt: ruhig. Er verschiebt sich nur, wenn Töne sonst nicht zu sehen wären,
   und wird erst nach einer Weile wieder enger. So springt die Tastatur nicht ständig.
   Im Hochformat mit weit auseinanderliegenden Händen: geteilte Tastatur (links | rechts), damit die Tasten groß bleiben. */
var SPLIT_IN = 9.1, SPLIT_OUT = 8.4, SPLIT_PAD = 3.6;   /* Trennlinie: erst ab 1,3 Oktaven (9,1 weiße Tasten) ohne Töne zwischen den Händen, viel Luft zur Linie */
var AV = { s: null, w: null, t: -9, shrink: null, split: false, a: {}, b: {}, off: null };
function fitSeg(st, lo, hi, minW, maxW, t, padL, padR, tight) {
  var nb = ST3.on;   /* neue Bühne: enger am Geschehen wie auf den Bildern */
  lo -= padL == null ? (nb ? 1.1 : 1.7) : padL; hi += padR == null ? (nb ? 1.1 : 1.7) : padR;   /* Rand: gut eine Taste Luft links und rechts, damit Hand und Finger nicht am Rand kleben */
  maxW = Math.max(maxW, Math.min(maxW * (tight ? 1.04 : 1.2), hi - lo));   /* lieber etwas kleiner als einen Ton am Rand abschneiden (16.12. Referenz-Bühne mit Händen: Ränder sind schon eingerechnet, höchstens 4 % mehr) */
  if (CAMWEIT) maxW = Math.max(maxW, Math.min(TW, hi - lo));   /* 27.12.: nie schmaler, als die Noten im Bild brauchen (eine Hand üben zeigte höchstens rund 19 Tasten, weite Läufe lagen daneben) */
  var need = Math.max(minW, Math.min(maxW, hi - lo)), ctr = (lo + hi) / 2;
  if (st.s == null) { st.w = need; st.s = ctr - need / 2; st.shrink = null; }
  else if (lo < st.s || hi > st.s + st.w) {
    var nw = Math.max(st.w, Math.min(maxW, hi - lo)), ns = lo < st.s ? lo : hi - nw;
    if (hi - lo > nw) ns = ctr - nw / 2;
    st.w = nw; st.s = ns; st.shrink = null;
  } else if (st.w < need - 0.5) { st.w = need; st.s = ctr - need / 2; st.shrink = null;   /* Mindestbreite gestiegen (z. B. Handy gedreht) */
  } else if (st.w > (tight ? need + 0.8 : need * (nb ? 1.12 : 1.35) + (nb ? 0.5 : 1))) {   /* 16.12. eng (Hände eingerechnet): nach dem Start ohne Kuppen nicht dauerhaft weit bleiben */
    if (st.shrink == null) st.shrink = t;
    if (t - st.shrink > (nb ? 1.8 : 3.5)) { st.w = need; st.s = ctr - need / 2; st.shrink = null; }
  } else st.shrink = null;
  st.s = clamp(st.s, 0, TW - st.w);
}
/* 23.12. cam23, geplante Kamera aus App-PR 79 (an, Rückfall ?cam23=0 oder ?neu23=0): Der Weg der Hände steht im Voraus fest, also auch die Kamerafahrt. Je Zeitpunkt der kleinste Ausschnitt, der beide Hände
   und alle schon sichtbaren Noten zeigt, davon das Weiteste rundum, dann weich gemittelt (nie enger als nötig, weil weniger gemittelt als vorher geweitet wird).
   Die Breite ändert sich nur sehr langsam, damit die Hände nicht größer und kleiner werden. Ergebnis hängt nur von der Zeit ab, keine Federn, kein Nachlaufen.
   Vorher: Für Elise begann mit halb abgeschnittener rechter Hand und geteilter Klaviatur. */
var CAM23 = { k: null, p: null, h: 0.1, min: 19, max: 32, rand: 3.0, weit: false }, CAMWEIT = !/[?&]camweit=0\b/.test(location.search), EINVOR = /[?&]einvor=([\d.]+)/.test(location.search) ? +RegExp.$1 : 0.9;   /* EINVOR (27.12.): bei „eine Hand üben“ schaut die Kamera 0,9 statt 0,35 s über die Fallzeit hinaus. Mit 0,35 s war die gleitende Kamera noch nicht aufgezogen, wenn eine weit entfernte Note oben erschien, sie war dann bis 0,4 s am Rand angeschnitten (links 54 von 9423 Noten der ersten Minute aller Stücke, jetzt 0; tests/kamera/noten.js mit KAM_HAND). Rückfall ?einvor=0.35 */   /* rand: Tasten von der Handmitte bis zum Bildrand. max: mehr Tasten zeigt sie nicht, nur solche Stellen nimmt der alte Weg mit Teilung */
function runMin(A, r) { var n = A.length, o = new Float64Array(n), Q = [], q0 = 0; for (var k = -r; k < n; k++) { var i = k + r; if (i < n && i >= 0) { while (Q.length > q0 && A[Q[Q.length - 1]] >= A[i]) Q.pop(); Q.push(i); } while (q0 < Q.length && Q[q0] < k - r) q0++; if (k >= 0) o[k] = A[Q[q0]]; } return o; }
function boxAvg(A, r, mal) { var n = A.length; for (var z = 0; z < mal; z++) { var o = new Float64Array(n), s = 0, k; for (k = -r; k <= r; k++) s += A[clamp(k, 0, n - 1)]; for (k = 0; k < n; k++) { o[k] = s / (2 * r + 1); s += A[Math.min(n - 1, k + r + 1)] - A[Math.max(0, k - r)]; } A = o; } return A; }
function camPlan(q) {
  if (NAH30.an && !q) return nahPlan();
  var PL = hands.L && hands.L.wP, PR = hands.R && hands.R.wP; if (S.focus !== 'B' || !PL && !PR) return null;
  if (CAM23.k && CAM23.k[0] === PL && CAM23.k[1] === PR && CAM23.k[2] === q && CAM23.k[3] === S.set.fall) return CAM23.p;
  CAM23.k = [PL, PR, q, S.set.fall]; CAM23.p = null; var vor = Math.max(2, (S.set.fall || 2.2) + 0.2);   /* alle Noten, die schon zu sehen sind */ var h = CAM23.h, t0 = 1e9, t1 = -1e9, k, i;
  var KB = [PL && (PL.K || PL), PR && (PR.K || PR)];   /* 27.12.: mit der Bahn ohne Gleiten beim Daumenwechsel (P.K aus planG), die Kamera soll vom Unter- und Übersetzen nichts merken */
  KB.forEach(function (P) { if (P) { t0 = Math.min(t0, P.t0); t1 = Math.max(t1, P.t0 + P.n * P.h); } });
  var n = Math.ceil((t1 - t0) / h) + 1, lo = new Float64Array(n).fill(1e9), hi = new Float64Array(n).fill(1e9);   /* hi mit umgekehrtem Vorzeichen, damit runMin für beide passt */
  KB.forEach(function (P) { if (!P) return; var a = CAM23.rand, b = CAM23.rand; for (k = 0; k < n; k++) { var x = P.X[clamp(Math.round((t0 + k * h - P.t0) / P.h), 0, P.n - 1)]; lo[k] = Math.min(lo[k], x - a); hi[k] = Math.min(hi[k], -(x + b)); } });
  S.notes.forEach(function (m) { var u = wl[m.p], v = -(u + (isBlack[m.p] ? 0.58 : 1)), e = Math.min(n - 1, Math.floor((m.e - t0) / h)); for (k = Math.max(0, Math.floor((m.s - vor - t0) / h)); k <= e; k++) { lo[k] = Math.min(lo[k], u - 0.4); hi[k] = Math.min(hi[k], v - 0.4); } });
  lo = boxAvg(runMin(lo, 15), 5, 3); hi = boxAvg(runMin(hi, 15), 5, 3);
  var w = new Float64Array(n); for (k = 0; k < n; k++) w[k] = -Math.max(q ? 35 : CAM23.min, -hi[k] - lo[k]);
  w = boxAvg(runMin(w, 60), 20, 3); for (k = 0; k < n; k++) w[k] = -w[k];
  var s = new Float64Array(n); for (k = 0; k < n; k++) s[k] = clamp((lo[k] - hi[k]) / 2 - w[k] / 2, 0, TW - w[k]);
  return CAM23.p = { t0: t0, n: n, s: s, w: w };
}
/* 30.12. nah30 (ktnah.js, an): nahe Bildführung im Hochformat, auch wenn nur eine Hand geübt wird. an: gilt für dieses Bild, W und H: Bühne in Punkten */
var NAH30 = { an: false, W: 384, H: 700 };
function nahPlan() {
  var PL = hands.L && hands.L.wP, PR = hands.R && hands.R.wP, F = S.focus, C = S.clipCam || null, min = Math.ceil(2 * NAH30.W * VP20.kh / (KTNah.N.kc * NAH30.H)) / 2, K = [PL, PR, 'nah', S.set.fall, F, C, Math.max(min, KTNah.N.min), S.notes];
  if (CAM23.k && CAM23.k.length === K.length && K.every(function (x, i) { return x === CAM23.k[i]; })) return CAM23.p;
  var mitte = function (hk) { var h = hands[hk], P = h && h.wP; if (!P || F !== 'B' && F !== hk) return null; var X = P.K ? P.K.X : P.X, teil = h.wG || h.wJ;   /* teil: der ganze Weg wird noch gerechnet, außerhalb der Umgebung zählen nur die Noten */
    return function (t) { var i = Math.round((t - P.t0) / P.h); return teil && (i < 0 || i >= P.n) ? null : X[clamp(i, 0, P.n - 1)]; }; };
  CAM23.k = K; return CAM23.p = KTNah.plan({ fall: S.set.fall, tw: TW, min: min, clip: C, hand: { L: mitte('L'), R: mitte('R') }, noten: S.notes.filter(function (m) { return F === 'B' || !m.h || m.h === F; }).map(function (m) { return { s: m.s, e: m.e, h: m.h === 'L' ? 'L' : 'R', u0: wl[m.p], u1: wl[m.p] + (isBlack[m.p] ? 0.58 : 1) }; }) });
}
function camAt(t, q) { var P = camPlan(!!q); if (!P) return null; var x = clamp((t - P.t0) / CAM23.h, 1, P.n - 2.001), k = x | 0, f = x - k;
  function cr(A) { var a = A[k - 1], b = A[k], c = A[k + 1], d = A[Math.min(P.n - 1, k + 2)]; return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); }
  /* 27.12. (Marvin 04:59: „Kamera … abgeschnitten (also die noten)“): Bis heute gab die geplante Kamera sehr weite Stellen (über CAM23.max Tasten) an den alten Weg ab,
     „sonst würden Tasten und Hände winzig“. Der alte Weg zeigte dort aber höchstens rund 27 Tasten und teilte fast nie: Noten, die schon fielen, lagen neben dem Bild
     (gemessen 0 bis 45 s: Revolution in 28 % der Bilder, mit der kleineren Obergrenze 32 in 78 %). Eine Note, die man nicht sieht, kann man nicht spielen, das wiegt
     schwerer als kleine Tasten. Die geplante Kamera zeigt jetzt jede Breite selbst. Rückfall ?camweit=0. Messen: node tests/kamera/noten.js (alle Stücke, live gegen neu) */
  var w = cr(P.w), mx = q || CAMWEIT ? TW : CAM23.max; CAM23.weit = w > (CAM23.weit ? mx - 1.5 : mx); return CAM23.weit ? null : { s: cr(P.s), w: w }; }
/* Beide Bahnen vor der Kamera rechnen, sonst zeigt das erste Bild eines Lieds noch den alten Ausschnitt */
function weichCam(t, q) {
  var hr = q ? 6.4 : 6.9; ['L', 'R'].forEach(function (k) { var h = hands[k]; if (h) weichPlan(h, k, h.wP ? h.wP.hr : hr); });   /* 6,9 hoch und 6,4 quer: Tastenlänge durch Breite, gemessen; sonst wird die Bahn beim ersten Bild doppelt gerechnet */
  return camAt(t, q);
}
/* Ausschnitt setzen. Die Bahn ist schon weich, darum keine Feder dahinter. Wird gespult, die Bahn ersetzt (langes Stück fertig gerechnet) oder kommt die Kamera
   vom alten Weg zurück (eine Hand geübt, Hände aus, sehr weite Stelle), gleitet er in 0,5 s vom sichtbaren Ausschnitt hinüber. Neues Stück: sofort richtig */
function camSetz(c, ta, tb, t) {
  var l = CAM23.l, a = vis.a, b = vis.b, o = CAM23.o, f = 0;
  if (CAM23.n !== S.notes) o = null; else if (!l || l.p !== CAM23.p || Math.abs(t - l.t) > 0.25) o = { now: nowS, as: a.s - ta.s, aw: a.w - ta.w, bs: b.s - tb.s, bw: b.w - tb.w, g: vis.g || 0 };
  if (o) { f = 1 - clamp((nowS - o.now) / 0.5, 0, 1); f = f * f * (3 - 2 * f); if (f > 0) dirty(); else o = null; }
  a.s = ta.s + (o ? o.as * f : 0); a.w = ta.w + (o ? o.aw * f : 0); b.s = tb.s + (o ? o.bs * f : 0); b.w = tb.w + (o ? o.bw * f : 0); vis.g = o ? o.g * f : 0;
  a.sv = a.wv = b.sv = b.wv = vis.gv = 0; CAM23.o = o; CAM23.l = { p: CAM23.p, t: t };
}
function autoView(t) {
  /* Planer 17.12. abends (Marvin 19:31 UTC: „zu weit reingezoomt“, mehr Platz zwischen Noten und Rand): mindestens 14 statt 12 weiße Tasten und 2,8 statt 2 Tasten Rand um die Töne. Rückfall vweit:false */
  if (S.set.vweit !== false) { RSTV.nk = 14; RSTV.nkm = 2.8; } else { RSTV.nk = 12; RSTV.nkm = 2; }
  var Nn = S.vnotes, Wc = cv.clientWidth || 360, lo = 99, hi = -1, r = { L: [99, -1], R: [99, -1] };
  var one = S.focus !== 'B', minW = one ? clamp(Math.round(Wc / 38), 9, 20) : clamp(Math.round(Wc / 30), 11, 24), maxW = Math.max(minW, Math.min(TW, clamp(Math.round(Wc / 13), 18, 52)));
  /* flaches Querformat: Tasten nicht breiter, als die Höhe hergibt, sonst ragt die Hand aus dem Bild */
  var Hc = (cv.clientHeight + HL.y + FBAR.x) || 600; minW = Math.max(minW, Math.min(TW, Math.round(Wc * 4.2 / (Hc * 0.34)))); maxW = Math.max(maxW, minW);
  /* Paket B 17.12. nahe Kamera (Marvin 17.12. 15:03 UTC „beides ja“, Schalter cnah, Standard aus): wie Referenz Thema 3 bis 7 etwa 15 bis 18 weiße Tasten,
     die Kamera folgt den Händen weich; reicht ein Stück weiter, bleiben die gleich anzuschlagenden Töne im Bild (keine Trennlinie) */
  /* Prüfer 17.12.: nur wenn alle Töne, die auf dem Bildschirm fallen, in CNAH.nkx Tasten passen; sonst normale Kamera mit Rückweg-Hysterese (kein Abschneiden wie am 16.12.) */
  var NB = !!(RSTON && S.set.cnah === true && !vpOn() && Hc > Wc * 1.15 && one === false), v0 = 99, v1 = -1;
  if (NB) { for (var qv = lowerBound(Nn, t - S.maxDur - 0.1); qv < Nn.length && Nn[qv].s <= t + (S.set.fall || 3) * 1.05 + CNAH.lead; qv++) { var nv = Nn[qv]; if (nv.e < t - 0.3) continue; v0 = Math.min(v0, wl[nv.p]); v1 = Math.max(v1, wl[nv.p] + (isBlack[nv.p] ? 0.58 : 1)); }
    var spV = v1 > v0 ? v1 - v0 + 0.6 : 0; if (AV.nearT != null && t < AV.nearT) AV.nearT = null;
    if (AV.near && spV > CNAH.nkx) { AV.near = false; AV.nearT = t; } else if (!AV.near && spV <= CNAH.nkx - 1.5 && (AV.nearT == null || t - AV.nearT > CNAH.back)) AV.near = true;
  } else AV.near = false;
  var NEAR = NB && AV.near === true, NKA = NEAR ? CNAH.nk : RSTV.nk, loP = 99, hiP = -1;
  { var dtn = clamp(nowS - (AV.nearS == null ? nowS : AV.nearS), 0, 0.1); AV.nearS = nowS; AV.nearK = (AV.nearK || 0) + ((NEAR ? 1 : 0) - (AV.nearK || 0)) * Math.min(1, dtn * 2.5); if (!NB) AV.nearK = 0; }   /* Tastenhöhe gleitet beim Wechsel */
  /* 6.5.0: im Hochformat wie auf den Referenzbildern fest etwa 27 weiße Tasten; die Kamera fährt nur noch mit (kein Zoomen, die Trefferlinie bleibt ruhig) */
  var fixW = ST3.on && Hc > Wc * 1.15 && S.set.zoom !== true ? (RSTON ? RSTV.nk : clamp(Math.round(Wc / 14.2), 20, 30)) : 0;   /* Referenz-Bühne: nah dran wie Referenz Thema 1 und 6 (etwa 13 weiße Tasten) */
  if (fixW) { minW = maxW = Math.min(TW, fixW); }
  /* neue Bühne: näher dran wie auf den Bildern (breite Noten, große Hände); die Kamera schaut nur auf die nächsten Töne und fährt früh genug mit */
  var tEnd = NEAR ? t + Math.max(1.0, (S.set.fall || 3) * CNAH.fall) : ST3.on ? t + Math.max(1.4, (S.set.fall || 3) * (RSTON && S.set.cfull !== false ? 1 : 0.62) + (RSTON && S.set.cfull !== false ? (one && EINVOR ? EINVOR : 0.35) : 0)) : t + Math.max(2.4, (S.set.fall || 3) * 1.3);   /* 16.12. (Marvin: „die Noten sind teilweise abgeschnitten, wenn weit rausgezoomt wird“): auf der Referenz-Bühne schaut die Kamera auf alle Noten, die auf dem Bildschirm stehen, plus 0,35 s Vorlauf, statt nur auf die nächsten 62 % der Fallzeit. Vorher lagen in Für Elise in 323 von 571 Bildern fallende Noten halb neben dem Bild. cfull = false: wie 6.6.13 */
  function scan(tE) {
    for (var q = lowerBound(Nn, t - S.maxDur - 0.1); q < Nn.length && Nn[q].s <= tE; q++) {   /* nur Töne, die gleich auf dem Bildschirm erscheinen: so passt alles mit Rand hinein */
      var n = Nn[q]; if (n.e < t - 0.6) continue; if (one && n.h && n.h !== S.focus) continue;
      var u0 = wl[n.p], u1 = wl[n.p] + (isBlack[n.p] ? 0.58 : 1);
      lo = Math.min(lo, u0); hi = Math.max(hi, u1); if (n.s <= t + CNAH.soon) { loP = Math.min(loP, u0); hiP = Math.max(hiP, u1); }
      var rr = r[n.h] || r.R; rr[0] = Math.min(rr[0], u0); rr[1] = Math.max(rr[1], u1);
    }
  }
  scan(tEnd);
  /* Noch kein Ton in Sicht (Anfang des Stücks, lange Pause): weiter vorausschauen bis zu den nächsten Tönen.
     So steht der Ausschnitt schon richtig, bevor der erste Ton kommt, statt genau beim Einsatz zu zoomen. */
  if (hi < 0 && Nn && Nn.length) {
    var qn = lowerBound(Nn, t); while (qn < Nn.length && one && Nn[qn].h && Nn[qn].h !== S.focus) qn++;
    if (qn < Nn.length && Nn[qn].s - t < 15) scan(Nn[qn].s + 2.4);
  }
  if (Math.abs(t - AV.t) > 1.5) { AV.s = null; AV.a = {}; AV.b = {}; AV.split = false; AV.off = null; AV.fw = null; AV.fwT = null; AV.ws = null; }
  if (!GL17() || one) { AV.ws = null; AV.fw = null; }
  var loN = lo, hiN = hi;   /* nur die Töne, ohne Hände (GL17: so eng darf die Kamera nie werden) */
  AV.t = t;
  if (hi < 0) {
    if (AV.split) { AV.zb = 0; AV.ws = null; return { split: true, a: { s: AV.a.s, w: AV.a.w }, b: { s: AV.b.s, w: AV.b.w } }; }
    if (AV.s != null) { if (AV.ws != null && GL17()) { var wq = Math.min(TW, AV.ws); return { s: clamp(AV.s + (AV.w - wq) / 2, 0, TW - wq), w: wq }; } return { s: AV.s, w: AV.w }; }
    lo = S.range.lo; hi = Math.min(S.range.hi, lo + minW);
  }
  /* 15.12. Hände aus Marvins Referenzbild (Schalter hpart): wie auf der Referenz sind beide Hände immer ganz im Bild. Liegen die Töne weit auseinander,
     zeigt die Kamera mehr Tasten (bis RSTV.nkx), statt eine Hand am Rand abzuschneiden (Blindprüfer Runde 4 bis 6: größter Mangel) */
  var hpad = null, cf = S.set.cfull !== false, tUse = false, fixW0 = null;
  /* 27.12. Die Kamera soll vom Unter- und Übersetzen nichts merken (wie camPlan mit P.K): Setzt eine Hand unter, gleitet sie anders als früher, und ihre gemessenen Kuppen stehen woanders.
     Je Finger wird deshalb eingerechnet, wo seine Kuppe ohne Unter- und Übersetzen stünde: gemessene Kuppe plus (Kuppe aus der Planung ohne Wechsel P.K minus Kuppe aus der Planung mit Wechsel P), beides zur Zeit der Messung.
     Ein Finger, der auf seiner Taste steht, steht in beiden Planungen gleich und bleibt, wo er ist. Hände ohne Wechsel haben kein P.K und bleiben unberührt. */
  function kamKuppen(hk, tk, khw) { var P = hands[hk] && hands[hk].wP, HW = window.KTHandWeich; if (!P || !P.K || !P.K.F || !HW || !HW.tipAt) return null;
    /* gerechnet wird nur um einen Wechsel herum (1,5 s davor und danach) oder solange die beiden Bahnen noch auseinander liegen: sonst sind die Kuppen in beiden Planungen dieselben, und zwei Aufrufe von hand() je Bild wären umsonst */
    var U = P.kU, i0 = 0, i1, im; if (!U) { U = []; P.F.forEach(function (L) { L.forEach(function (c) { if (c.ub) U.push(c.s); }); }); U.sort(function (x, y) { return x - y; }); P.kU = U; }
    for (i1 = U.length; i0 < i1;) { im = (i0 + i1) >> 1; if (U[im] < tk - 1.5) i0 = im + 1; else i1 = im; }
    var bx = function (Q) { var x = clamp((tk - Q.t0) / Q.h, 0, Q.n - 1.001), k = x | 0; return Q.X[k] + (Q.X[k + 1] - Q.X[k]) * (x - k); };
    if (!(i0 < U.length && U[i0] <= tk + 1.5) && Math.abs(bx(P.K) - bx(P)) < 0.001) return null;
    var kx = function (Q) { var o = HW.hand(Q, { t: tk, w: nowS, kw: 1, kt: 0, kh: khw, SX: function (u) { return u; } }), cr = Math.cos(o.rot), sr = Math.sin(o.rot), ct = Math.cos(o.tilt); return o.P.map(function (p, f) { var q = HW.tipAt(f, p, o.roll); return o.x + Q.sd * o.k * (q[0] * cr + q[1] * ct * sr); }); };
    var a = kx(P.K), b = kx(P); return a.map(function (v, f) { return v - b[f]; }); }
  /* 16.12.: die Hände selbst gehören ins Bild (Kuppen aus dem letzten Bild in Tasten umgerechnet, dazu gut eine halbe Taste für Handrand und Daumenballen).
     Vorher lagen in Für Elise in 168 von 571 Bildern Kuppen neben dem Bild, z. B. wenn der Daumen den höchsten Ton spielt und die Hand weiter nach außen reicht */
  if (fixW && RSTON && S.set.hpart && !one && cf && RSTG.tips && vis.w > 0 && !vis.split && RSTG.W > 0 && AV.s != null && RSTG.tipsT != null && nowS - RSTG.tipsT < 0.15 && Math.abs(t - RSTG.tipsS) < 0.2) {   /* nur Kuppen aus dem letzten Bild und nicht nach einem Sprung (Prüfer: sonst umfasst die Kamera alte und neue Stelle) */
    var kwT = RSTG.W / vis.w; ['L', 'R'].forEach(function (hk) { var A = RSTG.tips[hk], TH = RSTG.tipsH && RSTG.tipsH[hk]; if (!A || !TH || nowS - TH[0] >= 0.15 || Math.abs(t - TH[1]) >= 0.2) return; tUse = true;   /* je Hand eigener Zeitstempel: eine nicht gezeichnete Hand liefert keine alten Kuppen */ var dK = kamKuppen(hk, TH[1], RSTG.kh / kwT); for (var ti = 0; ti < 5; ti++) { var q = A[ti]; if (!q) continue; var u = vis.s + q[0] / kwT + (dK ? dK[ti] : 0); lo = Math.min(lo, u - 0.5); hi = Math.max(hi, u + 0.5); } var E = RSTG.ext && RSTG.ext[hk]; if (E) { lo = Math.min(lo, vis.s + E[0] / kwT - 0.1); hi = Math.max(hi, vis.s + E[1] / kwT + 0.1); } });
  }
  if (fixW && RSTON && S.set.hpart && !one) { var cm = cf && tUse;   /* schmaler Rand nur, wenn die echten Kuppen eingerechnet sind (Prüfer 16.12.) */
    lo = Math.max(0, lo - (cm ? RSTV.nkm2 : RSTV.nkm)); hi = Math.min(TW, hi + (cm ? RSTV.nkm2 : RSTV.nkm)); fixW = Math.min(TW, clamp(Math.ceil(hi - lo), NKA, NEAR ? CNAH.nkx : cf ? RSTV.nkx2 : RSTV.nkx)); minW = maxW = fixW; if (cm) hpad = 0.5;
    /* 17.12. GL17 (Marvin: „die Hand wird größer und kleiner“): die Hand ist immer gleich viele Tasten breit, jede Zoomänderung macht sie also größer oder kleiner.
       6.6.15 zoomte im Präludium in einer Sekunde um bis zu 20 %. Jetzt: Breite aus den nächsten 5 s (geht früh und langsam heraus), enger erst nach 2,5 s
       und mindestens 2 Tasten Unterschied, dazwischen wird gehalten */
    if (GL17()) {
      var la0 = 99, la1 = -1; for (var qa = lowerBound(Nn, t - S.maxDur - 0.1); qa < Nn.length && Nn[qa].s <= t + (NEAR ? CNAH.la : CAM17.la); qa++) { var na = Nn[qa]; if (na.e < t - CAM17.back) continue; la0 = Math.min(la0, wl[na.p]); la1 = Math.max(la1, wl[na.p] + (isBlack[na.p] ? 0.58 : 1)); }
      fixW0 = fixW; var wW = la1 > la0 ? Math.min(TW, clamp(Math.ceil(Math.max(hi, la1 + CAM17.m) - Math.min(lo, la0 - CAM17.m)), NKA, NEAR ? CNAH.nkx : cf ? RSTV.nkx2 : RSTV.nkx)) : fixW;   /* Rand 1 Taste: die Hand reicht etwa so weit über die Töne hinaus (Prüfer: 2 Tasten machten die Hand dauerhaft kleiner) */
      wW = Math.max(wW, fixW);
      if (AV.fw == null || wW > AV.fw) { AV.fw = wW; AV.fwT = null; }
      else if (wW < AV.fw - CAM17.hy) { if (AV.fwT == null) AV.fwT = t; if (t - AV.fwT > CAM17.hold) { AV.fw = wW; AV.fwT = null; } }
      else AV.fwT = null;
      fixW = minW = maxW = AV.fw;
    } }   /* 16.12.: Handrand steckt schon in nkm, fitSeg legt nur noch eine halbe Taste dazu (vorher 1,1, die Kamera ging dadurch unnötig weit heraus) */
  /* Planer 17.12.: die Breite gilt an der Trefferlinie, vorne wirkt die Tastatur durch die Schräge um gut ein Drittel größer (20 Tasten Breite zeigen nur etwa 14). Mit vweit 20 % mehr, also etwa 17 sichtbare Tasten wie die Referenz */
  if (fixW && S.set.vweit !== false) { fixW = minW = maxW = Math.min(TW, fixW * (S.set.vweitF || 1.12)); }
  /* geteilt, wenn beide Hände weit auseinander liegen und es im Hochformat sonst winzig würde */
  var fixWS = fixW0 != null ? fixW0 : fixW;   /* GL17: Teilung entscheidet nach der Breite ohne Vorausschau, wie 6.6.15 */
  var portrait = ((cv.clientHeight + HL.y + FBAR.x) || 600) > Wc * 1.15, wide = hi - lo + 2.8 > (fixWS || clamp(Math.round(Wc / 19), 14, 30));
  /* zum Teilen braucht es klar getrennte Hände; geteilt bleibt es, solange sie halbwegs getrennt sind */
  var both = portrait && S.focus === 'B' && r.L[1] > 0 && r.R[1] > 0, gapLR = r.R[0] - r.L[1];
  /* Trennlinie nur, wenn zwischen den Händen wirklich Platz verschwendet würde: mehr als 0,7 Oktaven (4,9 weiße Tasten) frei.
     Kleiner Puffer beim Zurückgehen (4,2), damit sie nicht flackert. */
  var want = both && !NEAR && S.set.split !== false && (AV.split ? (gapLR >= SPLIT_OUT && hi - lo + 2.8 > (fixWS || clamp(Math.round(Wc / 19), 14, 30)) * 0.85) : (wide && gapLR > SPLIT_IN));
  /* erst teilen, wenn es eine Weile nötig ist, und erst zurück, wenn es lange nicht mehr nötig ist (kein Hin und Her) */
  if (want) { AV.off = null; if (AV.on == null) AV.on = t; } else AV.on = null;
  if (AV.split && !want) { if (AV.off == null) AV.off = t; if (t - AV.off > 2.5) { AV.split = false; AV.s = null; AV.off = null; } }
  if (!AV.split && want && (t - AV.on > 1.6 || AV.s == null)) { AV.split = true; AV.a = {}; AV.b = {}; }
  if (AV.split) {
    /* jede Hälfte zeigt alle Töne ihrer Hand (weite Griffe wie G1 bis G3 passen hinein) */
    /* zur Trennlinie hin mehr Luft (SPLIT_PAD Tasten), damit Noten und Finger nicht an der Linie kleben */
    if (r.L[1] > 0) fitSeg(AV.a, r.L[0], r.L[1], 8, 15, t, 1.7, SPLIT_PAD);
    if (r.R[1] > 0) fitSeg(AV.b, r.R[0], r.R[1], 8, 15, t, SPLIT_PAD, 1.7);
    if (AV.a.s == null) { AV.a.s = Math.max(0, AV.b.s - 9); AV.a.w = 8; }
    if (AV.b.s == null) { AV.b.s = Math.min(TW - 8, AV.a.s + AV.a.w + 1); AV.b.w = 8; }
    /* beide Hälften gleich breit: die Fuge bleibt fest in der Mitte. Verbreitert wird nach außen, die Innenkanten bleiben. */
    var hw = Math.max(AV.a.w, AV.b.w), oa = { s: AV.a.s + AV.a.w - hw, w: hw }, ob = { s: AV.b.s, w: hw };
    /* am Rand der Tastatur: dort nicht weiter verbreitern (dann ist die Hälfte eben etwas schmaler) */
    if (oa.s < 0) { oa.w += oa.s; oa.s = 0; } if (ob.s + ob.w > TW) ob.w = TW - ob.s;
    if (oa.s + oa.w > ob.s - 1) { var cut = (oa.s + oa.w - ob.s + 1) / 2; oa.w -= cut; ob.s += cut; ob.w -= cut; }
    if (oa.w >= 6 && ob.w >= 6) { AV.zb = 0; AV.zw = null; AV.ws = null; return { split: true, a: oa, b: ob }; }
    AV.split = false; AV.s = null;
  }
  var loH = lo, hiH = hi;   /* GL17: Töne und Hände ohne den Schlussakkord-Ausschnitt */
  /* Schlussakkord: die Kamera geht langsam heraus, bis das ganze Stück auf die Bühne passt */
  if (ENV.end && t > ENV.end + 0.3 && Nn && Nn.length && S.range) { lo = Math.min(lo, S.range.lo); hi = Math.max(hi, S.range.hi); maxW = Math.max(maxW, Math.min(TW, hi - lo + 2)); }
  var st = AV.s == null ? {} : { s: AV.s, w: AV.w, shrink: AV.shrink }; if (AV.s == null) AV.ws = null;
  fitSeg(st, lo, hi, minW, maxW, t, hpad, hpad, hpad != null);
  if (NEAR) { var wN = clamp(st.w, CNAH.nk, CNAH.nkx); st.s += (st.w - wN) / 2; st.w = wN; if (v1 > v0) st.s = clamp(st.s, v1 + 0.3 - st.w, v0 - 0.3); st.s = clamp(st.s, 0, TW - st.w); }   /* nahe Kamera: CNAH.nk bis CNAH.nkx Tasten (fitSeg erlaubt sonst 20 % mehr, ohne hpart blieben 12), alle fallenden Töne im Bild */
  AV.s = st.s; AV.w = st.w; AV.shrink = st.shrink;
  if (GL17() && !one) {   /* GL17: Breite gleitet (heraus Feder 3, heran 1,4), Lage folgt sofort; keine Zoom-Linse, sie machte die Hand bei schnellen Stellen 30 % größer. Gilt auch im Querformat */
    var dtw = clamp(nowS - (AV.wsT == null ? nowS : AV.wsT), 0, 0.1); AV.wsT = nowS; AV.zb = 0; AV.zw = null;
    if (AV.ws == null) { AV.ws = AV.w; AV.wsv = 0; } else spring(AV, 'ws', AV.w, AV.w > AV.ws && !(ENV.end && t > ENV.end + 0.3) ? CAM17.wo : CAM17.w, dtw);   /* Schlussakkord: langsam heraus */
    var wMin = Math.min(AV.w, Math.max(hiN - loN + 1, hiH - loH - 1)); if (AV.ws < wMin) { AV.ws = wMin; AV.wsv = Math.max(0, AV.wsv || 0); }   /* Töne und Hände (Kuppen, Handrand) bleiben immer im Bild */
    var ws = Math.min(TW, AV.ws), sc0 = clamp(AV.s + (AV.w - ws) / 2, 0, TW - ws);
    if (NEAR && v1 > v0) { loN = v0; hiN = v1; }   /* nahe Kamera: alle fallenden Töne müssen sicher ins Bild (sie passen, sonst wäre NEAR aus) */
    if (hiN > loN) { if (loN < sc0 + 0.3) sc0 = loN - 0.3; if (hiN > sc0 + ws - 0.3) sc0 = hiN + 0.3 - ws; }
    return { s: clamp(sc0, 0, TW - ws), w: ws };
  }
  if (NEAR) return { s: st.s, w: st.w };   /* ohne GL17 keine Zoom-Linse auf 11 Tasten */
  return czoom(t, lo, hi, fixW, one);
}
/* 13.12. (Marvin: „exakt auf das Niveau der Referenzen und der Videos“; Piano-Tutorial-Video zoomt bei schnellen Stellen näher an die Tasten):
   Kamera-Zoom als Linse über der ruhigen Grundkamera. Nur im Hochformat auf der neuen Bühne (fixW) und ungeteilt. Liegen die nächsten Töne eng beieinander
   und kommen schnell (ab etwa 3 Anschlägen je Sekunde, voll ab 5,5), fährt die Kamera bis auf 70 % der Breite heran (27 auf 19 Tasten), sonst wieder heraus.
   Heran langsam (etwa 1,2 s), heraus schneller (etwa 0,45 s), damit kein Ton am Rand abgeschnitten wird. Die Tastenhöhe bleibt dabei stehen (kwK in frame),
   so bleibt die Trefferlinie ruhig und die Hand-Ebene muss nicht neu angelegt werden. Schalter „Kamera-Zoom bei schnellen Stellen“, aus = wie vorher. */
var CZ = { min: 0.7, r0: 3, r1: 5.5, tin: 1.2, tout: 0.45 };
function czoom(t, lo, hi, fixW, one) {
  var base = { s: AV.s, w: AV.w };
  if (!fixW || S.set.czoom === false || !(AV.w > 0)) { AV.zb = 0; AV.zw = null; return base; }
  var Nn = S.vnotes, cnt = 0;
  for (var q = lowerBound(Nn, t - 0.25); q < Nn.length && Nn[q].s <= t + 1.75; q++) { if (one && Nn[q].h && Nn[q].h !== S.focus) continue; cnt++; }
  var rate = cnt / 2, z = clamp((rate - CZ.r0) / (CZ.r1 - CZ.r0), 0, 1); z = z * z * (3 - 2 * z);
  var need = hi - lo + 3.2, wT = Math.min(AV.w, Math.max(need, AV.w - (AV.w - Math.round(fixW * CZ.min)) * z));
  if (AV.zwT == null || Math.abs(wT - AV.zwT) >= 1.5 || wT > AV.zwT) AV.zwT = wT;   /* kleine Schwankungen nicht nachfahren, Herausfahren sofort */
  var dtz = clamp(t - (AV.zt == null ? t : AV.zt), 0, 0.1); AV.zt = t;
  if (AV.zw == null) AV.zw = AV.w;
  var tc = AV.zwT < AV.zw ? CZ.tin : CZ.tout; AV.zw += (AV.zwT - AV.zw) * (1 - Math.exp(-dtz / tc));
  AV.zw = Math.max(AV.zw, Math.min(AV.w, need - 1.2));   /* nie so eng, dass ein kommender Ton draußen liegt */
  AV.zb = AV.w;
  if (AV.zw >= AV.w - 0.02) return base;
  var w = AV.zw, c = (lo + hi) / 2, s = clamp(c - w / 2, base.s, base.s + base.w - w);
  if (lo < s + 0.6) s = lo - 0.6; if (hi > s + w - 0.6) s = hi + 0.6 - w;
  return { s: clamp(s, 0, TW - w), w: w };
}
function viewTarget(t) {
  var m = S.set.width;
  if (m !== 'auto' || S.set.cam === false) AV.zb = 0;
  if (m === 'all') return { s: 0, w: TW };
  if (m === 'auto' && S.set.cam === false) m = 'piece';
  if (m === 'piece' || (m === 'auto' && !S.vnotes.length)) {
    var R = S.range, span = R.hi - R.lo, w = Math.min(TW, Math.max(11, span + 2.8));
    return { s: clamp(R.lo - (w - span) / 2, 0, TW - w), w: w };
  }
  if (m === 'auto') return autoView(t);
  var nk = parseInt(m, 10), N = S.vnotes, sx = 0, sw = 0;
  for (var i = lowerBound(N, t - S.maxDur - 0.1); i < N.length && N[i].s <= t + 1.6; i++) {
    if (N[i].e < t - 0.2) continue;
    var wg = 1 / (1 + Math.max(0, N[i].s - t) * 2); sx += (wl[N[i].p] + 0.5) * wg; sw += wg;
  }
  if (sw) followC = sx / sw;
  return { s: clamp(followC - nk / 2, 0, TW - nk), w: nk };
}

/* Stärke der Musik über die Zeit (0..1), einmal je Lied aus den Tönen berechnet: Anschläge, Akkorde, gehaltene Töne.
   Die Bühne wird an lauten, dichten Stellen heller und lebendiger, in Pausen ruhig. */
var ENV = { key: '', a: null, step: 0.1, end: 0 };
function envAt(t) {
  var N0 = S.notes; if (!N0 || !N0.length) return 0.5;
  var key = (S.songId || '') + ':' + N0.length;
  if (ENV.key !== key) {
    var dur = N0[N0.length - 1].e + 1, nb = Math.ceil(dur / ENV.step) + 1, a = new Float32Array(nb), i, b;
    N0.forEach(function (n) {
      var b0 = Math.floor(n.s / ENV.step), b1 = Math.min(nb - 1, Math.floor(n.e / ENV.step));
      if (b0 >= 0 && b0 < nb) a[b0] += 1 * (n.a || 0.8);
      for (b = b0 + 1; b <= b1; b++) a[b] += 0.12;
    });
    var o = new Float32Array(nb), v0 = 0;
    for (i = 0; i < nb; i++) { v0 = Math.max(a[i], v0 * 0.86); o[i] = v0; }        /* schnell hoch, langsam ab */
    for (i = nb - 2; i >= 0; i--) o[i] = Math.max(o[i], o[i + 1] * 0.8);            /* leicht vorausahnen */
    var srt = Array.prototype.slice.call(o).filter(function (x) { return x > 0; }).sort(function (x, y) { return x - y; }), ref = srt.length ? srt[Math.floor(srt.length * 0.95)] : 1;
    for (i = 0; i < nb; i++) o[i] = Math.min(1, o[i] / (ref || 1));
    ENV.key = key; ENV.a = o; ENV.end = N0[N0.length - 1].s;
  }
  var q = t / ENV.step, k = Math.floor(q); if (k < 0) return 0; if (k >= ENV.a.length - 1) return 0;
  return ENV.a[k] + (ENV.a[k + 1] - ENV.a[k]) * (q - k);
}
function emit(x, y, kw, hk, p, ns) {
  if (!S.set.fx) return;
  if (ST3.on && window.KTStage3D) { KTStage3D.hit(x, y, COLS[hk].rgb, kw, ST3.lvl, p != null && p < 52, envAt(T()), p != null && p > 76, ns != null && ENV.end && ns >= ENV.end - 0.6); return; }
  var col = COLS[hk].rgb, n = 9, sc = Math.max(0.6, Math.min(1.6, kw / 22));
  for (var i = 0; i < n && parts.length < 260; i++) {
    var a = -Math.PI / 2 + (Math.random() - 0.5) * 1.7, sp = (50 + Math.random() * 130) * sc;
    parts.push({ x: x + (Math.random() - 0.5) * kw * 0.5, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.5 + Math.random() * 0.6, max: 1, r: (1.2 + Math.random() * 2.4) * sc, c: Math.random() < 0.5 ? col : COLS[hk].light });
  }
  if (parts.length < 280) parts.push({ ring: true, x: x, y: y, vx: 0, vy: 0, life: 0.55, max: 0.55, r: kw * 0.5, c: COLS[hk].light });
}

/* 6.6.2: Hand-Ebene nur ab knapp über den Tasten. Die Oberkante liegt auf einem ganzen Gerätepixel (sonst würde die Ebene beim Einsetzen um Bruchteile verschoben und weich),
   in Stufen von 16 Punkten und erst bei 32 Punkten Unterschied kleiner, damit die Ebene beim Zoomen nicht jedes Bild neu angelegt wird. Gibt true zurück, wenn sie neu angelegt wurde. */
function hlFit(G3, keyTop, kw) {
  var want = 0;
  /* nicht beim Üben einer Hand mit „Andere Hand schwach zeigen“: diese schwachen Noten zeichnet die 2D-Ebene bis ganz oben (Hinweis Thread Verkaufsreife 13.12.) */
  if (G3 && HL.auto && !(S.set.ghost && S.focus !== 'B')) want = Math.max(0, Math.floor((keyTop - Math.max(36, kw * 1.8)) / 16) * 16);
  /* Oberkante auf ganzem Punkt UND fast ganzem Gerätepixel (bis 8 Punkte höher suchen): sonst rundet das Layout auf 1/64 Punkt und die Handkanten werden beim Zusammensetzen minimal weich */
  var dp = hlPr(), top = glatt(want);
  function glatt(w) { var t = w, bd = 1; if (w) for (var yy = w; yy >= Math.max(0, w - 8); yy--) { var fr = Math.abs(yy * dp - Math.round(yy * dp)); if (fr < bd - 1e-6) { bd = fr; t = yy; } if (fr < 0.02) break; } return t; }
  var cur = Math.round(HL.y);
  if (!HL.force && (top === cur || (top > cur && top - cur < 32 && cur > 0))) return false;
  /* 25.12.: beim Spielen wächst die Fläche nur, auf Vorrat, und schrumpft sonst erst in der Pause. Jede neue Größe legt am Handy sechs Flächen im Grafikspeicher neu an, das war mitten im Lied als Ruck zu sehen */
  if (!HL.force && !S.demo && !v.paused && cur > 0) {
    if (top > cur) {   /* viel frei und die Klaviatur steht seit einer halben Sekunde still (kurz nach dem Losspielen, nach dem Drehen): einmal verkleinern, sonst füllt das Handy das ganze Lied lang leere Fläche */
      if (top - cur < 112) { HL.fr = 0; return false; }
      if (!HL.fr || Math.abs(top - HL.fk) > 16) { HL.fr = nowS; HL.fk = top; return false; }
      if (nowS - HL.fr < 0.5) return false;
    }
    if (top) top = glatt(Math.max(0, want - 48));
  }
  HL.fr = 0;
  HL.force = false;
  HL.y = top;
  cv.style.top = top ? top + 'px' : ''; cv.style.height = top ? 'calc(100% - ' + top.toFixed(4) + 'px)' : '';
  if (!top) hlGap(0);
  return true;
}
/* volle Bühnenhöhe, wenn die Ebene erst weiter unten beginnt: genau wie vorher die Höhe der ganzen Ebene (Oberkante der Bühne bis Unterkante der Ebene), sonst verschöbe sich die Bühne um Bruchteile */
/* Pixeldichte der 2D-Ebene: während der Videoaufnahme fest auf Videoauflösung (HL.xpr, setzt ktexport.js), sonst wie immer */
function hlPr() { return HL.xpr || Math.min(window.devicePixelRatio || 1, HL.pr || 3); }
function hlH(d) { var p = cv.parentNode, pr = p.getBoundingClientRect(); return p.clientTop || p.clientLeft ? d.b - pr.top - p.clientTop : pr.height; }
/* Trennfuge über der Hand-Ebene: eine schmale eigene Zeichenfläche mit denselben Zeichenbefehlen wie in der 2D-Ebene (dunkle Fuge, Lichtlinie in der Themenfarbe), also pixelgleich.
   Neu gezeichnet wird sie nur, wenn sich Lage, Breite oder Farbe ändern (beim Auf- und Zugehen der Teilung), sonst steht sie still und kostet nichts */
function hlGap(ga, gx, GAP, keyTop, H, uiC) {
  var el = HL.gap;
  if (!(ga > 0.003) || !HL.y) { if (el && el.style.display !== 'none') el.style.display = 'none'; HL.gk = ''; return; }
  if (!el) { el = HL.gap = document.createElement('canvas'); el.setAttribute('aria-hidden', 'true'); el.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;display:none'; cv.parentNode.insertBefore(el, cv); }
  var dp = hlPr(), L = Math.floor((gx - 2) * dp), R = Math.ceil((gx + GAP + 2) * dp), B = Math.round(HL.y * dp);
  var k = [gx.toFixed(3), GAP.toFixed(3), ga.toFixed(3), keyTop.toFixed(2), H.toFixed(2), B, dp, uiC.join()].join('|');
  if (k === HL.gk) return; HL.gk = k;
  if (el.width !== R - L || el.height !== B) { el.width = R - L; el.height = B; }
  el.style.left = (L / dp).toFixed(4) + 'px'; el.style.width = ((R - L) / dp).toFixed(4) + 'px'; el.style.height = (B / dp).toFixed(4) + 'px'; el.style.display = 'block';
  var g = el.getContext('2d'), gm = gx + GAP / 2;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, el.width, el.height);
  g.setTransform(dp, 0, 0, dp, -L, 0); g.globalAlpha = ga;
  g.fillStyle = 'rgba(8,7,14,.92)'; g.fillRect(gx, 0, GAP, H);
  var sg = g.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, rgba(uiC, 0)); sg.addColorStop(0.25, rgba(uiC, 0.55)); sg.addColorStop(keyTop / H, rgba(uiC, 0.9)); sg.addColorStop(1, rgba(uiC, 0.2));
  g.fillStyle = sg; g.fillRect(gm - 0.6, 0, 1.2, H);
}
/* 30.12.2026 Akkordnamen am linken Rand und feine Taktlinie (ktakkord.js, Schalter akkord30 an, Rückfall ?akkord30=0). Nicht in Lektionen und nicht bei „Aus dem Kopf“ (sie wären eine Lösungshilfe).
   Im Hochformat-Clip stehen sie rechts der Kante, die TikTok, Reels und Shorts frei lassen, und erst unter dem Titel */
function akkordBild(t, dt, fall, keyTop, W, bars, X, Wd, G3, kopf, dpr) {
  if (!window.KTAkkord || !(KTAkkord.an(S.set) || KTAkkord.stand.N)) return;
  var clip = window.KTExport && KTExport.state.busy && KTExport.state.fmt === 'port' && document.body.classList.contains('recfull');
  if (KTAkkord.bild({ N: S.notes, t: t, dt: dt, fall: fall, W: W, kt: keyTop, bars: bars, X: X, B: Wd, cv: cv, dp: dpr, en: S.set.nameStyle === 'en', zeig: KTAkkord.an(S.set) && S.set.akkn !== false && !kopf && !lekt(),
    rand: clip ? { x: W * 0.14, y: cv.parentNode.clientHeight > W * 1.7 ? W * 0.41 : 0 } : { x: 8, y: 0 }, linie: function (y) { if (G3) KTStage3D.grid(0, y, W, 1, 0.13); else { cx.fillStyle = 'rgba(246,239,227,.13)'; cx.fillRect(0, Math.round(y), W, 1); } } })) dirty();
}
function frame(dt) {
  var _p0 = performance.now();
  themeStep();
  if ((S.set.fullbar !== false) !== FBAR.on) applyFullbar();
  if ((S.set.fl21 !== false && !FL21.url) !== FL21.on) applyFl21();
  var d = sizeCanvas(cv, HL.pr, HL.xpr), W = d.w, H = HL.y ? hlH(d) : d.h, dpr = d.dpr, t = T(), N = S.vnotes, fall = S.set.fall, playing = S.demo || !v.paused || (!!WARM && WARM.hit === 1);
  cx.setTransform(dpr, 0, 0, dpr, 0, -HL.y * dpr); cx.clearRect(0, HL.y, W, H - HL.y);

  /* Sichtfenster, weich animiert. Immer zwei Hälften und eine Fuge: ungeteilt liegen die Hälften lückenlos nebeneinander
     und die Fuge ist 0. So gleitet der Wechsel zwischen geteilt und ungeteilt, statt zu springen. */
  NAH30.W = W; NAH30.H = H + FBAR.x; NAH30.an = !!window.KTNah && (!!S.clipCam || KTNah.an(S.set)) && vpOn() && (NAH30.H > W * 0.95 || innerHeight > innerWidth);   /* 30.12. nah30 */
  var c23 = on23('cam23') && RSTON && S.set.hands && S.set.width === 'auto' && S.set.cam !== false && weichOn() ? weichCam(t, H < W * 0.55) : null;   /* quer: weiter weg, sonst schneidet der Rand die Hände ab */
  if (c23) { AV.zb = 0; AV.s = c23.s; AV.w = c23.w; AV.ws = c23.w; AV.split = false; AV.t = t; }
  var vt = c23 || viewTarget(t), ta, tb, tgap;
  if (vt.split) { ta = vt.a; tb = vt.b; tgap = 6; }
  else { ta = { s: vt.s, w: vt.w / 2 }; tb = { s: vt.s + vt.w / 2, w: vt.w / 2 }; tgap = 0; }
  if (!c23) CAM23.l = CAM23.o = null;
  if (c23 && vis.a && vis.a.w != null && vis.b.w != null) camSetz(c23, ta, tb, t);
  else if (!vis.a || vis.a.w == null || vis.b.w == null || dt > 0.3 || Math.abs(ta.s - vis.a.s) > 30 || Math.abs(tb.s - vis.b.s) > 30) {
    vis.a = { s: ta.s, w: ta.w }; vis.b = { s: tb.s, w: tb.w }; vis.g = tgap;
  } else {
    /* gleiche Federn für Lage und Breite: liegen die Hälften lückenlos, bleiben sie es auch in der Bewegung */
    spring(vis.a, 's', ta.s, 4, dt); spring(vis.a, 'w', ta.w, 4, dt); spring(vis.b, 's', tb.s, 4, dt); spring(vis.b, 'w', tb.w, 4, dt);
    spring(vis, 'g', tgap, 5, dt); vis.g = clamp(vis.g, 0, 6);
  }
  CAM23.n = S.notes;
  vis.split = vis.g > 1 || vis.b.s - (vis.a.s + vis.a.w) > 0.2;
  vis.s = vis.a.s; vis.w = vis.b.s + vis.b.w - vis.a.s;
  var GAP = vis.g, start = vis.a.s, nW = Math.max(1, vis.a.w + vis.b.w), kw = (W - GAP) / nW;
  function PX(u0, du) {
    if (u0 < vis.a.s + vis.a.w - 0.3) return u0 >= vis.a.s - 1.2 ? (u0 + du - vis.a.s) * kw : -1e5;
    if (u0 >= vis.b.s - 0.3 && u0 < vis.b.s + vis.b.w + 1.2) return vis.a.w * kw + GAP + (u0 + du - vis.b.s) * kw;
    return -1e5;
  }
  var kwK = AV.zb > 0 && !vis.split ? Math.min(kw, (W - GAP) / Math.max(nW, AV.zb)) : kw;   /* 13.12. Kamera-Zoom: Tastenhöhe nach der Grundkamera, die Trefferlinie bleibt ruhig */
  var handsOn = S.set.hands;
  var tilt0 = S.set.stage3d && S.set.tilt !== false && !ST3.fail;
  var RST = RSTON = tilt0 && S.set.rstage === true;   /* Referenz-Bühne (14.12.): große Klaviatur in Perspektive wie die Referenzbilder, Schalter Standard aus */
  var HV = H + FBAR.x;   /* volle Leiste: Grenzen wie ohne Leiste, nur der Himmel ist kürzer */
  var NK3 = RST ? (AV.nearK || 0) : 0, KVL = RST && S.set.kv2 !== false && !vpOn() && HV > W * 1.1, kh0 = KVL ? KV2L.kh : RSTV.kh, kc0 = KVL ? KV2L.kc : RSTV.kc, keyH = RST ? clamp(kwK * (kh0 + (CNAH.kh - kh0) * NK3), 52, HV * (NAH30.an ? KTNah.N.kc : kc0 + (CNAH.kc - kc0) * NK3)) : clamp(kwK * (tilt0 ? 4.85 : 4.7), 52, HV * (HV < 420 ? 0.3 : tilt0 ? 0.3 : 0.34)), hz = handsOn ? clamp(keyH * (tilt0 ? 0.99 : HZB[0]), HZB[1], HV * (tilt0 ? 0.22 : HZB[2])) : (tilt0 ? clamp(keyH * 0.6, 30, HV * 0.15) : 8);   /* schräge Bühne: mehr glänzender Boden unter den Tasten (Masterprompt 3.1) */   /* Hände liegen auf den Tasten: unten nur ein schmaler Rand, dort laufen die Handgelenke aus */
  if (RST && c23 && H < W * 0.55) keyH = Math.min(keyH, HV * 0.41);   /* cam23 quer: mehr Platz zum Fallen */
  if (RST) { var hzD = handsOn && S.set.hspr === true && S.set.hpart === 'D' && !(KTRefH.whole.Q && KTRefH.whole.Q.fail) && RSTV.hzm; var hzB = KVL ? KV2L.hz : (hzD ? RSTV.hz : 0.8); hz = clamp(keyH * (hzD || KVL ? hzB + (CNAH.hz - hzB) * NK3 : 0.8), 30, HV * (hzD ? RSTV.hzm : 0.2)); if (hzD) hz = Math.max(30, Math.min(hz, HV * 0.55 - keyH)); }
  if (RST && vpOn()) hz = Math.max(30, Math.round(HV * (NAH30.an ? S.clipCam ? KTNah.N.bodenClip : KTNah.N.boden : VP20.fz)));   /* VP20: Boden wie im Video 27 % der Höhe, die Trefferlinie liegt dann bei gut 55 % */   /* 16.12. hzm: Boden unter den Tasten darf größer werden (Referenz: Hände mit Ärmeln liegen auf dem Boden, nicht abgeschnitten) */
  var keyBot = H - hz, keyTop = keyBot - keyH, hu = Math.min(kw, keyH / 3.7);
  RSTG.kt = keyTop; RSTG.kh = keyH; RSTG.W = W; RSTG.kb = keyBot; RSTG.rst = RST; RSTG.H = H;
  function PSX(x, y) { if (!RST) return x; var fr = keyBot + kw * 0.95 * 0.788; return W / 2 + (x - W / 2) * (1 + RSTV.ps * clamp((y - keyTop) / Math.max(1, fr - keyTop), 0, 1)); }   /* Referenz-Bühne: Lage auf der schrägen Klaviatur (wie die Perspektive im Tasten-Shader) */ RSTG.PSX = PSX;
  function X(m) { return PX(wl[m], 0); }
  function Wd(m) { return (isBlack[m] ? 0.58 : 1) * kw; }
  function CX(m) { return PX(wl[m], isBlack[m] ? 0.29 : 0.5); }
  /* Neue Bühne (Phase 2): Hintergrund, Raster, Noten, Tasten und Trefferlinie zeichnet der Grafikchip, die 2D-Ebene darüber nur noch Hände, Funken und Hinweise */
  var G3 = S.set.stage3d && st3Ready();   /* 13.12.: auch in der Videoaufnahme (vorher schaltete body.recfull hier auf die flache Bühne) */
  ST3.on = !!G3; ST3.cx = CX; ST3.kt = keyTop; ST3.kw = kw;
  if (G3) { KTStage3D.begin(); st3Level(dt); } else { st3Hide(); if (KL23.an) klarRand(false, ''); }
  if (hlFit(G3, keyTop, kw)) { d = sizeCanvas(cv, HL.pr, HL.xpr); dpr = d.dpr; if (HL.y) HL.y = H - d.h; cx.setTransform(dpr, 0, 0, dpr, 0, -HL.y * dpr); }   /* die tatsächliche Oberkante nach dem Layout (auf 1/64 Punkt gerundet), damit nichts um Bruchteile verrutscht */

  /* Hintergrund */
  if (!G3) {
  var bg = cx.createLinearGradient(0, 0, 0, keyTop);
  if (NEON) { bg.addColorStop(0, rgba(mixc(THM.bg, BLACK, 0.45), 1)); bg.addColorStop(1, rgba(mixc(THM.bg, THM.ui, 0.1), 1)); } else { bg.addColorStop(0, '#120F26'); bg.addColorStop(1, '#1B1735'); }
  cx.fillStyle = bg; cx.fillRect(0, 0, W, H);
  var spot = cx.createRadialGradient(W / 2, keyTop, 0, W / 2, keyTop, Math.max(W, keyTop) * 0.75);
  spot.addColorStop(0, NEON ? rgba(THM.ui, 0.12) : 'rgba(246,239,227,.055)'); spot.addColorStop(1, rgba(THM.ui, 0)); cx.fillStyle = spot; cx.fillRect(0, 0, W, keyTop);
  if (NEON) {
    /* violette Schleier an den Seiten: klein vorgemalt (15 mal pro Sekunde) und hochgezogen, das spart viel Rechenzeit */
    var aw = Math.max(8, Math.ceil(W / 4)), ah = Math.max(8, Math.ceil(keyTop / 4));
    if (!AUR.c) AUR.c = document.createElement('canvas');
    if (AUR.c.width !== aw || AUR.c.height !== ah || nowS - AUR.t > 1 / 15 || nowS < AUR.t || AUR.fx !== S.set.fx) {
      AUR.c.width = aw; AUR.c.height = ah; AUR.t = nowS; AUR.fx = S.set.fx;
      var ac = AUR.c.getContext('2d'); ac.clearRect(0, 0, aw, ah); ac.globalCompositeOperation = 'lighter';
      [[0, 1], [aw, -1]].forEach(function (sd0) {
        var ag = ac.createRadialGradient(sd0[0], ah * 0.72, 0, sd0[0], ah * 0.72, Math.max(aw * 0.55, ah * 0.6));
        ag.addColorStop(0, rgba(mixc(THM.ui, BLACK, 0.2), 0.2)); ag.addColorStop(1, rgba(THM.ui, 0)); ac.fillStyle = ag; ac.fillRect(0, 0, aw, ah);
        if (S.set.fx) {
          ac.lineCap = 'round';
          for (var wv = 0; wv < 3; wv++) {
            var ph0 = nowS * (0.25 + wv * 0.07) + wv * 2.1, x0 = sd0[0] + sd0[1] * aw * (0.05 + wv * 0.07);
            ac.strokeStyle = 'rgba(' + (wv === 1 ? '200,90,255' : '120,80,255') + ',' + (0.07 - wv * 0.015) + ')';
            ac.lineWidth = (10 + wv * 6) / 4;
            ac.beginPath(); ac.moveTo(x0, ah);
            ac.bezierCurveTo(x0 + sd0[1] * Math.sin(ph0) * aw * 0.12, ah * 0.7, x0 + sd0[1] * (aw * 0.1 + Math.cos(ph0 * 1.3) * aw * 0.08), ah * 0.4, x0 + sd0[1] * Math.sin(ph0 * 0.8) * aw * 0.06, ah * 0.08);
            ac.stroke();
          }
        }
      });
    }
    cx.globalCompositeOperation = 'lighter'; cx.drawImage(AUR.c, 0, 0, W, keyTop); cx.globalCompositeOperation = 'source-over';
  }
  }
  var m;
  for (m = FIRST; m <= LAST; m++) {
    if (isBlack[m]) continue;
    var x0 = X(m); if (x0 + kw < 0 || x0 > W) continue;
    if (m % 12 === 0) { if (G3) KTStage3D.grid(Math.round(x0), 0, 1, keyTop, 0.08); else { cx.fillStyle = 'rgba(246,239,227,.08)'; cx.fillRect(Math.round(x0), 0, 1, keyTop); } }
    else if (m % 12 === 5) { if (G3) KTStage3D.grid(Math.round(x0), 0, 1, keyTop, 0.035); else { cx.fillStyle = 'rgba(246,239,227,.035)'; cx.fillRect(Math.round(x0), 0, 1, keyTop); } }
  }
  cx.strokeStyle = 'rgba(246,239,227,.03)'; cx.lineWidth = 1;
  /* 6.5.0 Runde 3: keine waagerechten Sekundenlinien mehr (Referenz zeigt nur senkrechte Oktavlinien) */
  if (!G3) for (var sec = Math.ceil(t); sec < t + fall; sec++) { var ys = Math.round(keyTop - (sec - t) / fall * keyTop) + 0.5; cx.beginPath(); cx.moveTo(0, ys); cx.lineTo(W, ys); cx.stroke(); }

  /* Schwache Noten der anderen Hand */
  if (S.set.ghost && S.focus !== 'B') {
    var NN = S.notes, g0 = lowerBound(NN, t - 8);
    for (var gi = g0; gi < NN.length && NN[gi].s <= t + fall; gi++) {
      var gn = NN[gi]; if (gn.h === S.focus || gn.e < t) continue;
      var gx = X(gn.p), gw = Wd(gn.p); if (gx + gw < 0 || gx > W) continue;
      var gb = Math.min(keyTop, keyTop - (gn.s - t) / fall * keyTop), gt = Math.max(0, keyTop - (gn.e - t) / fall * keyTop);
      cx.fillStyle = rgba(COLS[gn.h].rgb, 0.16); rrect(cx, gx + 1, gt, gw - 2, Math.max(4, gb - gt), 4); cx.fill();
    }
  }

  /* Fallende Noten */
  var active = {}, up = { L: [], R: [] }, nextN = { L: null, R: null }, i, KO = window.KTKoennen ? KTKoennen.bild(t, dt) : null;   /* 30.12. „Aus dem Kopf“: null, solange es aus ist. Sonst je Note n._ko: a Deckkraft, licht Taste und Hand dürfen helfen */
  var i1 = lowerBound(N, t - S.maxDur - 0.1), pad = Math.max(1, kw * 0.07);
  var bars = [];
  for (i = i1; i < N.length && N[i].s <= t + fall; i++) {
    var n = N[i]; if (n.e < t - 0.02) continue;
    if (playing && n.s > prevT && n.s <= t && t - prevT < 0.6 && !(KO && KO.zu(n))) { flashT[n.p] = nowS;   /* Runde 53 (Helfer F: auf langsamen Geräten liegen 0,25 bis 0,35 s zwischen zwei Bildern; die alte Grenze 0,25 s verschluckte dann fast alle Anschläge, Sterne, Funken und Ringe; als Sprung gilt wie beim Funkenlöschen erst ab 0,6 s) */ var ex = CX(n.p); if (ex > 0 && ex < W) emit(ex, keyTop, kw, n.h, n.p, n.s); }
    if (n.s <= t + 0.01 && n.e >= t && !(KO && KO.zu(n))) { active[n.p] = n; padHand[n.p] = n.h; }
    if (n.s <= t + 0.55 && n.e >= t - 0.02) up[n.h].push(n);
    var xx = X(n.p), ww = Wd(n.p); if (xx + ww < 0 || xx > W || KO && KO.a(n) < 0.02) continue;
    bars.push(n);
  }
  for (var hk2 in nextN) { var NNx = S.notes; for (var q = lowerBound(NNx, t + 0.55); q < NNx.length && q < lowerBound(NNx, t + 0.55) + 400; q++) { if (NNx[q].h === hk2 && (S.focus === 'B' || S.focus === hk2)) { nextN[hk2] = NNx[q]; break; } } }
  akkordBild(t, dt, fall, keyTop, W, bars, X, Wd, G3, !!KO, dpr);   /* 30.12. Akkordnamen und Taktlinie (ktakkord.js, akkord30) */
  /* Leuchtstrahlen */
  cx.globalCompositeOperation = 'lighter';
  Object.keys(active).forEach(function (p) {
    var an = active[p], col = COLS[an.h].rgb, bx = X(+p), bw = Wd(+p), fl = clamp(1 - (nowS - (flashT[p] || -9)) / 0.5, 0, 1);
    var bm = cx.createLinearGradient(0, keyTop, 0, keyTop - Math.min(keyTop, 70 + kw * 3.5));
    bm.addColorStop(0, rgba(col, 0.34 + 0.25 * fl)); bm.addColorStop(1, rgba(col, 0));
    if (!G3) { cx.fillStyle = bm; cx.fillRect(bx - kw * 0.1, keyTop - Math.min(keyTop, 70 + kw * 3.5), bw + kw * 0.2, Math.min(keyTop, 70 + kw * 3.5)); }   /* auf der neuen Bühne übernimmt das Leuchten der Note */
    if (NEON && S.set.fx && !G3) {
      /* leuchtende Rauchbänder steigen aus der gespielten Taste auf */
      var sx0 = bx + bw / 2, sh0 = Math.min(keyTop * 0.42, kw * 9), age0 = clamp((t - an.s) / 0.6, 0, 1), seed = +p;
      cx.lineCap = 'round';
      for (var rb = 0; rb < 3; rb++) {
        var ph1 = nowS * (1.1 + rb * 0.35) + seed * 0.7 + rb * 1.9, sw0 = kw * (0.6 + rb * 0.35), hgt = sh0 * (0.55 + 0.45 * age0) * (1 - rb * 0.18);
        cx.strokeStyle = rgba(col, (0.3 - rb * 0.07) * (0.6 + 0.4 * fl));
        cx.lineWidth = Math.max(1.5, kw * (0.16 + rb * 0.12));
        cx.beginPath(); cx.moveTo(sx0, keyTop);
        cx.bezierCurveTo(sx0 + Math.sin(ph1) * sw0, keyTop - hgt * 0.35, sx0 - Math.cos(ph1 * 0.8) * sw0 * 1.3, keyTop - hgt * 0.7, sx0 + Math.sin(ph1 * 1.3) * sw0 * 0.8, keyTop - hgt);
        cx.stroke();
      }
    }
  });
  cx.globalCompositeOperation = 'source-over';
  /* Balken: kräftige, gefüllte Blöcke; Töne auf schwarzen Tasten etwas dunkler, Name unten am Block */
  if (G3) {
    var chords = {}, nowAct = {}, nameAt = {};
    /* 15.12. Noten wie im Vorbild (Probe, Einstellung nt15, Standard aus): hohe Säulen statt kurzer Kacheln, größere Buchstaben, Buchstabe am Bildrand ins Bild gerückt.
       Die Mindesthöhe endet vor der nächsten Note derselben Taste, damit sich nichts überlappt. */
    var NT15 = RSTON && S.set.nt15 === true, NT2 = NT15 && S.set.nt2 !== false, nxS = {};
    if (NT15) bars.slice().sort(function (a, b) { return b.s - a.s; }).forEach(function (n) { n._nx = nxS[n.p]; nxS[n.p] = n.s; });
    var NB = nbOn(), FZ = fzArt(); if (FZ) handPlans();   /* 24.12. Fingerzahlen auf den Noten */
    if (NB) {   /* 22.12. Klare Noten: Höhe = echte Dauer, immer eine Lücke zur nächsten Note derselben Taste, schwarze Tasten liegen oben */
      var nxN = {};
      /* gleichzeitig dieselbe Taste (beide Hände): nur die längste zeichnen, sonst nähmen sie sich gegenseitig den Platz */
      bars.sort(function (a, b) { return b.s - a.s || b.e - a.e; }).forEach(function (n) {
        var m = nxN[n.p]; n._dop = false;
        if (m && m.s - n.s < 0.03) { if (m.e >= n.e) { n._dop = true; return; } m._dop = true; n._nx = m._nx; } else n._nx = m ? m.s : null;
        nxN[n.p] = n;
      });
      bars.sort(function (a, b) { return isBlack[a.p] - isBlack[b.p] || a.s - b.s; }).forEach(function (n) {
        if (n._dop) return;
        var blk = isBlack[n.p], w0 = Wd(n.p), ww = w0 * (blk ? 0.98 : 0.94), x0 = X(n.p) + (w0 - ww) / 2, pt = keyTop / fall, col = COLS[n.h];
        var on = n.s <= t + 0.01 && n.e >= t && !(KO && KO.zu(n)), sa = KO ? KO.a(n) : 1, yB = keyTop - Math.max(0, n.s - t) * pt - 1, platz = n._nx != null ? (n._nx - n.s) * pt - 3 : 1e9;
        var hv = Math.min(Math.max((n.e - n.s) * pt - 1.5, ww * 0.95), platz), ende = n.s + Math.max(0.01, Math.min(n.e - n.s, platz / pt));   /* volle Höhe, sichtbares Ende */
        var h = on ? hv * clamp((ende - t) / (ende - n.s), 0, 1) : n.e < t ? 0 : hv;   /* klingend gleichmäßig kürzer, ohne Sprung beim Anschlag */
        if (h < 1.5) { if (on) nowAct[n.p] = n; return; }
        KTStage3D.note(x0, yB - h, ww, h, col.rgb, blk, on, false, sa < 0.995 ? -10 * Math.round((1 - sa) * 100) : n.e - n.s, S.set.cb ? (n.h === 'L' ? 1 : 2) : 0);
        if (on) nowAct[n.p] = n;
        else if (S.set.fx) KTStage3D.spur(x0, yB - h + 1, ww, Math.min(ww * 5, platz - h - 3), col.rgb, 0.55 * sa * clamp((yB - h) / 60, 0, 1));
        if (!on && FZ && n.hf && yB > 6) {   /* Fingerzahl statt des Namens, an derselben Stelle */
          var fz = Math.min(clamp(w0 * (blk ? 0.86 : 0.76), 9, 18), h - 2), fx0 = x0 + ww / 2;
          if (fz >= 6.5 && fx0 > 4 && fx0 < W - 4) KTStage3D.label(20 + n.hf, fx0, yB - Math.min(5, (h - fz * 0.72) / 2), fz, [255, 255, 255], sa * clamp((keyTop - yB) / 5, 0, 1), mixc(col.rgb, [16, 4, 18], 0.8));
        }
        if (!on && S.set.names && !FZ) {   /* Name unten in der Note, nie über ihren Rand; zu flache Noten bleiben ohne Namen, die Taste trägt ihn auch */
          var li = n.p % 12, fs = Math.min(clamp(w0 * (blk ? 0.86 : 0.74), 9, 18), h - 2), lw = KTStage3D.labelWidth(li, fs), vx0 = Math.max(0, x0), vx1 = Math.min(W, x0 + ww);
          if (lw > ww - 2) { fs *= (ww - 2) / lw; lw = ww - 2; }
          if (fs >= 6.5 && vx1 - vx0 > lw && yB > fs) KTStage3D.label(li, clamp(x0 + ww / 2, vx0 + lw / 2, vx1 - lw / 2), yB - Math.min(5, (h - fs * 0.72) / 2), fs, [255, 255, 255], sa * clamp((keyTop - yB) / 5, 0, 1), mixc(col.rgb, [16, 4, 18], 0.8));
        }
      });
    } else bars.forEach(function (n) {
      /* dieselben Maße wie unten in 2D, damit jede Note pixelgenau über ihrer Taste steht */
      var xx = X(n.p), blk = isBlack[n.p], ww = blk ? Wd(n.p) * 0.98 : Wd(n.p) * (NT2 ? NTV.ww2 : 1.04), col = COLS[n.h], pad = (Wd(n.p) - ww) / 2;   /* 6.5.0: Referenzbild misst sichtbar 1,0 bis 1,1 Tastenbreiten (der Saum frisst etwas) */
      var yB = Math.min(keyTop, keyTop - (n.s - t) / fall * keyTop) - 1, yT = Math.max(-ww * 2.5, keyTop - (n.e - t) / fall * keyTop);   /* Runde 22 (Prüfer r28: lange Noten endeten alle mit einer Kappe knapp unter der Bühnenkante und wirkten, als begännen sie gleich hoch): oben über den Rand hinaus zeichnen, die Note läuft aus dem Bild */
      var near = n.s <= t + 0.45, on = n.s <= t + 0.01 && n.e >= t && !(KO && KO.zu(n)), bh = Math.max((NT15 ? Math.min(ww * (S.set.ls15 === true && THM.key !== 'glut' ? (NT2 ? NTV.mhL2 : NTV.mhL) : (NT2 ? NTV.mh2 : NTV.mh)), n._nx != null ? Math.max(ww * 1.5, (n._nx - n.s) / fall * keyTop - NTV.gap) : 1e9) : RSTON ? ww * 1.5 : Math.min(ww * 1.1, 22)) * (on ? Math.min(1, Math.max(0, (n.e - t) / Math.max(0.05, n.e - n.s))) : (n.e < t ? 0 : 1)), yB - yT, 2);   /* Runde 56 (Prüfer 55: kristall_8 am Liedende Notenenden als kleine hohle Kästchen auf der Linie): klingende Noten behalten nicht mehr die Mindesthöhe, sie schrumpfen in die Linie; eben beendete Noten (bis 0,02 s nach dem Ende noch in der Liste) standen sonst als hohles Kästchen auf der Linie */
      KTStage3D.note(xx + pad, yB - bh, ww, bh, KO ? mixc(BLACK, col.rgb, KO.a(n)) : col.rgb, blk, on, near && S.set.fx, n.e - n.s, S.set.cb ? (n.h === 'L' ? 1 : 2) : 0);
      /* 6.5.5: Notenname unten in der Note (Referenz 7.4: helles Plättchen 0,75 Tastenbreiten, Unterkante 1,5 bis 3 pt über der Notenunterkante). Er fährt mit der Note und blendet aus, sobald die klingende Note kürzer wird als das Plättchen. Ersetzt die feste Reihe über der Linie (Entscheidung 10.12.), die Marvin am 12.12. unnatürlich fand */
      if (S.set.names && NMV !== 'row' && yB > 2 && n.s > t) {   /* 14.12. (Marvin): der Buchstabe fährt nur mit der fallenden Note und ist weg, sobald ihre Unterkante die Klaviatur erreicht */
        var li = n.p % 12, oc = Math.floor(n.p / 12) - 1, cxN = xx + pad + ww / 2;
        var dN = Math.max(6.5, Math.min(ww * 0.7, clamp(kw * 0.78, 8.5, 13))), fsN = dN * 0.9, wN = dN, hN = dN;   /* Referenz: Plättchen 9 pt auf 12,6 bis 13,9 pt breiter Note, also etwa 0,7; der dunkle Ring braucht seitlich Luft */
        if (NMV === 'badge' && li === 0 && oc >= 0 && oc <= 8 && KTStage3D.labelWidth(12 + oc, fsN) + 2.6 <= ww - 3) li = 12 + oc;   /* Oktavzahl nur, wenn sie in die Note passt */
        if (FZ && n.hf > 0 && n.hf < 6) li = 20 + n.hf;
        var lwN = KTStage3D.labelWidth(li, fsN);
        if (lwN + 1.4 > dN) { wN = Math.max(dN, Math.min(lwN + 2.6, ww + (blk ? 0 : -3.5))); if (lwN + 2.6 > wN) fsN = Math.max(5.8, fsN * (wN - 2.6) / lwN); }   /* „Cis“ auf schmalen schwarzen Noten: Pille höchstens einen halben Punkt über den Rand, sonst kleinere Schrift */
        var ybN = yB - 2.6, cyN = ybN - hN / 2;   /* Unterkante etwa 2,5 pt über der Notenunterkante, Ring liegt nicht auf dem hellen Saum */
        var aN = clamp((bh - hN - 1.5) / (hN * 0.5), 0, 1) * clamp((keyTop - 1 - yB) / Math.max(4, hN * 0.6), 0, 1) * (KO ? KO.a(n) : 1);   /* 14.12.: blendet in den letzten Punkten vor der Klaviatur aus, an der Linie ist er weg */
        if (aN > 0.02) {
          if (RSTON) { var fsR = NT15 ? Math.min(ww * NTV.fw, Math.max(fsN * RSTV.nf, ww * NTV.fm)) : Math.min(ww * 0.78, fsN * RSTV.nf), lwR = KTStage3D.labelWidth(li, fsR); if (NT15) { var vx0 = Math.max(0, xx + pad), vx1 = Math.min(W, xx + pad + ww); if (vx1 - vx0 < ww * 0.45) aN = 0; else cxN = clamp(cxN, Math.max(vx0, 0) + lwR / 2 + 3, Math.min(vx1, W) - lwR / 2 - 3); }   /* 15.12.: am Bildrand angeschnittene Noten zeigen ihren Buchstaben im sichtbaren Teil */ if (lwR > ww * 0.94) fsR *= ww * 0.94 / lwR;   /* 14.12. (Blindprüfer: „Gis“ ragt seitlich aus der schmalen Note): dreibuchstabige Namen passen jetzt in die Note */ if (S.set.lf15 === true && KTStage3D.labelS) { var fsS = fsR * 1.08, lwS = KTStage3D.labelWidthS(li, fsS); if (lwS > ww * 0.94) fsS *= ww * 0.94 / lwS; KTStage3D.labelS(li, cxN, ybN - fsS * 0.5, fsS, [255, 252, 244], aN, mixc(col.rgb, [40, 8, 4], 0.45)); } else KTStage3D.label(li, cxN, ybN - fsR * 0.2, fsR, [255, 255, 255], aN, mixc(col.rgb, [24, 6, 12], 0.75)); }   /* 15.12. lf15 (aus): Serifenschrift mit Schein in der Notenfarbe statt dunkler Kontur */   /* Referenz-Bühne: großer weißer Buchstabe im Notenkopf, kein Plättchen (Referenz Thema 1 und 6) */
          else if (NMV !== 'badge') { var fsT = Math.min(ww * 0.72, fsN * 1.3); KTStage3D.label(li, cxN, ybN - fsT * 0.25, fsT, [255, 255, 255], aN, mixc(col.rgb, [20, 8, 14], 0.8)); }
          else { KTStage3D.badge(cxN - wN / 2, ybN - hN, wN, hN, mixc(col.rgb, [255, 255, 255], 0.75), aN); var lcN = mixc(col.rgb, [48, 22, 34], 0.68); KTStage3D.label(li, cxN, cyN + fsN * 0.37, fsN, lcN, aN, lcN); }
        }
      }
      /* feste Reihe (nur noch mit ?nm=row): je Taste merken, welche Note als Nächste kommt oder gerade klingt */
      if (S.set.names && NMV === 'row' && (n.e >= t) && (!nameAt[n.p] || n.s < nameAt[n.p].s)) nameAt[n.p] = n;
      if (on) nowAct[n.p] = n;
      /* gleichzeitige Töne einer Hand, die noch kommen: Akkordbogen */
      if (!on && n.s > t && n.s < t + fall * 0.8 && S.set.fx && !(KO && KO.a(n) < 0.9)) { var ck = n.h + Math.round(n.s * 40); (chords[ck] = chords[ck] || []).push([xx + pad + ww / 2, yB, n]); }
    });
    /* feste Namenszeile direkt über der Trefferlinie: der Name steht über seiner Taste, solange die Note kommt oder klingt */
    if (S.set.names && NMV === 'row') {
      /* 6.5.0 Runde 4: erst alle Plättchen sammeln, dann Überlappungen auflösen (Prüfer: "C4" lag über "D") */
      var LB = [];
      Object.keys(nameAt).forEach(function (p) {
        p = +p; var n = nameAt[p], col = COLS[n.h], blk = isBlack[p], kwp = Wd(p), lead = Math.max(0.8, fall * 0.55), dtn = n.s - t;
        if (dtn > lead) return;
        var on = dtn <= 0.01, fin = clamp((lead - dtn) / 0.12, 0, 1); if (!on && fin < 0.04) return;
        var hA = -dtn, a0 = on ? (playing && hA < 0.42 ? 0.12 + 0.88 * Math.pow(clamp((hA - 0.08) / 0.34, 0, 1), 1.5) : 1) : 0.84 + 0.16 * clamp(1 - dtn / lead, 0, 1), sc = on ? 1 : 0.85 + 0.15 * (1 - (1 - fin) * (1 - fin));   /* Runde 25 (Prüfer r31: Plättchen im Aufwachsen nur 8,5 pt mit 4,5 pt Buchstabe, unlesbar): startet bei 85 % statt 55 % */   /* Runde 15 (Prüfer r20: beim Einblenden leere Scheibe ohne Buchstaben): das Plättchen wächst in 0,12 s auf, statt durchsichtig zu sein */
        var li = p % 12, oc = Math.floor(p / 12) - 1, li0 = li; if (li === 0 && oc >= 0 && oc <= 8) li = 12 + oc;
        var fs = clamp(kw * 0.8, 9, 12.5);   /* Runde 17 (Prüfer r23: Buchstabe etwa 4 pt, Plättchen 7,5 bis 8,5 pt statt 11 pt) */   /* Runde 15 (Prüfer r20: Versalhöhe 5,5 pt, Spezifikation 6 pt) */
        /* Runde 42 (Prüfer r48: das Plättchen deckte Kern und Aufwärtsstrahlen des Anschlagsterns, Vorbildvideo blitzt frei weiß auf): beim Anschlag blendet das Plättchen für etwa 0,3 s auf ein Drittel ab, vorher und danach voll lesbar; Runde 43 (Prüfer r49: im Pausenbild blieb es blass): nur während das Lied läuft; Runde 45 (Prüfer r51: das Schild verdeckt den oberen Teil des Sterns in allen Themen): beim Anschlag auf ein Achtel und etwa 0,4 s, vorher und danach voll lesbar */
        LB.push({ p: p, n: n, col: col, blk: blk, on: on, a0: a0, sc: sc, li: li, li0: li0, fs: fs, cx: X(p) + kwp / 2, lift: 0 });
      });
      /* Runde 15 (Prüfer r20: Plättchen queroval 13 x 11 pt, in Runde 19 rund): ein Buchstabe sitzt immer in einem Kreis (innen etwa 0,66 Tastenbreiten, Spezifikation 9 pt),
         nur mehrbuchstabige Namen wie „Gis“ werden zur Pille; wird es eng, schrumpft der Kreis als Ganzes und bleibt rund */
      var D0 = clamp(kw * 0.9, 10.4, 12.5);   /* Runde 17: allein stehend gut 10 pt */
      var geo = function (b) {
        var d = Math.min(D0, b.cap || 99), k = d / D0, fs = b.fs * k, lw = KTStage3D.labelWidth(b.li, fs), w = d, h = d;
        if (lw + 1.4 > d) {
          var wm = Math.min(b.cap || 99, b.blk ? kw * 1.35 : kw * 0.98);
          w = Math.min(lw + 2.6, wm); if (lw + 2.6 > w) fs = Math.max(7.5, fs * (w - 2.6) / lw);
          if (w < d + 0.8) { w = d; fs = Math.min(fs, b.fs * k * (d - 1.4) / Math.max(1, lw)); }
        }
        return { w: w, h: h, fs: fs };
      };
      var bwEff = function (b) { return geo(b).w + 2.0; };   /* sichtbar: Fläche plus dunkler Ring */
      LB.sort(function (a, b) { return a.cx - b.cx; });
      LB.forEach(function (b, i) {
        var nb = [LB[i - 1], LB[i + 1]].filter(Boolean);
        /* Oktavzahl nur, wenn daneben Platz ist */
        if (b.li !== b.li0 && KTStage3D.labelWidth(b.li, b.fs) + 2.6 > kw * 0.8) b.li = b.li0;   /* Oktavzahl nie hineinquetschen */
        if (b.li !== b.li0 && nb.some(function (o) { return Math.abs(o.cx - b.cx) < (bwEff(b) + bwEff(o)) / 2 + 2; })) b.li = b.li0;
      });
      LB.forEach(function (b, i) {
        /* Name einer schwarzen Taste, der an einen weißen Nachbarn stößt, rückt eine Zeile höher */
        if (!b.blk) return;
        var nb = [LB[i - 1], LB[i + 1]].filter(function (o) { return o && !o.blk; });
        if (nb.some(function (o) { return Math.abs(o.cx - b.cx) < (bwEff(b) + bwEff(o)) / 2 + 1.5; })) b.lift = 1;
      });
      /* Runde 18 (Prüfer r24: Ketten wie H C D E verschmolzen zu einer Perlenkette): ab drei eng stehenden Namen in der unteren Reihe rückt jeder zweite eine Zeile höher, alle behalten ihre volle Größe */
      (function () {
        var r0 = LB.filter(function (b) { return !b.lift; }), run = [];
        var flush = function () { if (run.length >= 3) run.forEach(function (b, k) { if (k % 2) b.lift = 1; }); run = []; };
        r0.forEach(function (b, k) { var pv = r0[k - 1]; if (pv && b.cx - pv.cx < (geo(pv).w + geo(b).w) / 2 + 4.0) { if (!run.length) run.push(pv); run.push(b); } else flush(); });
        flush();
      })();
      /* Nachbarn in derselben Reihe behalten mindestens 2 pt Luft zwischen den Ringen, die Kreise werden dafür als Ganzes kleiner */
      [0, 1].forEach(function (lf) {
        var rw = LB.filter(function (b) { return b.lift === lf; });
        for (var rq = 1; rq < rw.length; rq++) { var ra = rw[rq - 1], rc = rw[rq], rd = rc.cx - ra.cx; if (rd < (bwEff(ra) + bwEff(rc)) / 2 + 2.8) { var mw = Math.max(7.6, rd - 4.0);   /* Runde 44 (Prüfer r50: „E“ und „F“ nur etwa 1 px auseinander; der Ring reicht 1,35 pt über die Fläche, nicht 1 pt): Abstand ein Punkt größer */   /* Runde 17: mindestens 1 pt Luft zwischen den Ringen, sonst so groß wie möglich */ ra.cap = Math.min(ra.cap || 99, mw); rc.cap = Math.min(rc.cap || 99, mw); } }
      });
      LB.forEach(function (b) {
        var g = geo(b), bw = g.w * b.sc, bhh = g.h * b.sc, fs = g.fs * b.sc, col = b.col, on = b.on, a0 = b.a0, li = b.li;   /* 6.5.0: kleiner und heller (Rückmeldung 10.12. "klobig und schwarz") */
        var rowC = keyTop - D0 * 0.5 - Math.max(10, kw * 0.75) - (b.blk ? D0 * 0.15 : 0) - b.lift * (D0 + 2.5);   /* Mitte der Reihe: fest, auch während das Plättchen aufwächst */
        var row = rowC - bhh * 0.5;
        /* Runde 14: Reihe gut 10 pt über der Linie, darunter bleibt der weiße Anschlagpunkt sichtbar (Prüfer r19: Plättchen verschwand im Weiß) */
        /* Runde 13 (Prüfer r18: Buchstabe 3,7:1; Spezifikation und Zuschnitt: helles Plättchen #FDFBF6 bzw. #FFD8DC, Buchstabe dunkel in Notenfarbe #B2855D / #7F4A5D): mindestens 4,5:1 */
        KTStage3D.badge(b.cx - bw / 2, row, bw, bhh, mixc(col.rgb, [255, 255, 255], on ? 0.8 : 0.7), a0);   /* Runde 31 (Prüfer r37: Füllung abseits des Blitzes #E6DFD6 statt #FDFBF6, die wartenden lagen mit 94 % Deckkraft auf der dunklen Bühne): voll deckend */   /* Runde 19 (Prüfer r25: wartende Plättchen Teich 3,1:1, Kristall 3,3 bis 3,6:1): Buchstabe der wartenden dunkler, weiter in Notenfarbe */
        var lc = mixc(col.rgb, [48, 22, 34], on ? 0.6 : 0.72); KTStage3D.label(li, b.cx, rowC + fs * 0.37, fs, lc, a0, lc);
      });
    }
    if (ST3.lvl >= 2) Object.keys(chords).forEach(function (ck) {
      var g = chords[ck]; if (g.length < 2) return;
      g.sort(function (a, b) { return a[0] - b[0]; });
      for (var q = 1; q < g.length; q++) {
        var x1 = g[q - 1][0], x2 = g[q][0]; if (x2 - x1 > kw * 6) continue;
        var age2 = (g[q][2].s - t) / fall;
        KTStage3D.arc(x1, x2, g[q][1] + 1, Math.min(kw * 1.3, (x2 - x1) * 0.4), COLS[g[q][2].h].rgb, 0.55 * (1 - age2));
      }
    });
    /* Energieschleier über jedem klingenden Ton; endet ein längerer Ton, zerfällt sein Strom in Lichtpunkte */
    if (S.set.fx && ST3.lvl >= 1) Object.keys(nowAct).forEach(function (p) {
      var an = nowAct[p], age3 = t - an.s, vx = CX(+p);
      if (vx < -kw || vx > W + kw) return;
      KTStage3D.veil(vx, keyTop - 1, kw * (2.0 + Math.min(1, an.e - an.s) * 1.0), Math.min(keyTop * 0.3, kw * (4.2 + 2 * Math.min(1, an.e - an.s))),   /* 6.5.0 Runde 3: Lichtkegel halb so hoch (Prüfer: ~70 pt, Referenz kürzer) */ COLS[an.h].rgb, age3, (+p * 0.137) % 1, (ST3.lvl >= 3 ? 1 : 0.7) * (0.7 + 0.5 * (ST3.en || 0.5)));
    });
    for (var pp in ST3.held) if (!nowAct[pp]) { var hn = ST3.held[pp]; if (hn.e - hn.s > 0.45 && playing) KTStage3D.release(CX(+pp), keyTop, COLS[hn.h].rgb, kw, kw * 5, ST3.lvl); }
    ST3.held = nowAct;
    /* kleine Momente: Lichtwelle, wenn ein Teil geschafft ist; Funkenregen am Ende des Stücks */
    if (playing && S.set.fx) {
      if (Math.abs(t - prevT) > 0.6) KTStage3D.clear();   /* Sprung: alte Funken weg */
      for (var sq = 0; sq < SEC.length; sq++) { var se0 = SEC[sq].e; if (prevT < se0 && t >= se0 && t - prevT < 0.6 && sq < SEC.length - 1 && !RMON) KTStage3D.sweep(nowS); }
      if (ENV.end && prevT < ENV.end + 0.4 && t >= ENV.end + 0.4 && t - prevT < 0.6) KTStage3D.rain(COLS.L.rgb, COLS.R.rgb, ST3.lvl >= 3 ? 140 : 70);
    }
  }
  if (!G3) bars.forEach(function (n) {
    cx.globalAlpha = KO ? KO.a(n) : 1; var xx = X(n.p), blk = isBlack[n.p], ww = Wd(n.p) - pad * 2, col = COLS[n.h];
    var yB = Math.min(keyTop, keyTop - (n.s - t) / fall * keyTop) - 1, yT = Math.max(0, keyTop - (n.e - t) / fall * keyTop);
    var near = n.s <= t + 0.45, on = n.s <= t + 0.01 && n.e >= t && !(KO && KO.zu(n)), bh = Math.max(Math.min(ww * 1.1, 22) * (on ? Math.min(1, Math.max(0, (n.e - t) / Math.max(0.05, n.e - n.s))) : (n.e < t ? 0 : 1)), yB - yT, 2);   /* Runde 56: wie in 3D, klingende Noten schrumpfen in die Linie */
    var c1 = blk ? mixc(col.rgb, BLACK, 0.28) : col.light, c2 = blk ? mixc(col.rgb, BLACK, 0.42) : col.rgb, c3 = blk ? mixc(col.rgb, BLACK, 0.55) : col.mid;
    /* Glas-Note: dunklere Kanten, helle Mitte, wie ein beleuchteter Glasstab */
    var gr = cx.createLinearGradient(xx, 0, xx + ww, 0), hi = mixc(c1, [255, 255, 255], blk ? 0.08 : 0.32);
    gr.addColorStop(0, rgba(c2, 1)); gr.addColorStop(0.46, rgba(hi, 1)); gr.addColorStop(1, rgba(c3, 1));
    var r = Math.min(8, ww * 0.38);
    if ((near || on) && S.set.fx) { cx.shadowColor = rgba(col.rgb, on ? 1 : 0.75); cx.shadowBlur = Math.min(20, kw * 0.6 + (on ? 10 : 4)); }
    if (NEON && S.set.fx) {
      /* Neon-Schein um jede Note: zwei weiche Ringe, viel billiger als Schattenunschärfe */
      if (near || on) { cx.fillStyle = rgba(col.rgb, 0.08); rrect(cx, xx + pad - 6, yB - bh - 6, ww + 12, bh + 12, r + 6); cx.fill(); }
      cx.fillStyle = rgba(col.rgb, 0.16); rrect(cx, xx + pad - 2.5, yB - bh - 2.5, ww + 5, bh + 5, r + 2.5); cx.fill();
    }
    rrect(cx, xx + pad, yB - bh, ww, bh, r); cx.fillStyle = gr; cx.fill();
    cx.shadowBlur = 0; cx.shadowColor = 'transparent';
    cx.lineWidth = 1; cx.strokeStyle = blk ? rgba(col.light, 0.75) : 'rgba(255,255,255,.55)'; cx.stroke();
    /* Lichtstreifen im Glas (senkrecht, leicht links) und Glanzkante oben */
    if (bh > 14 && ww >= 8) { var sw2 = Math.max(1.5, ww * 0.14), sy0 = yB - bh + Math.min(5, bh * 0.12), sh2 = Math.max(4, bh * 0.58 - 4); cx.fillStyle = 'rgba(255,255,255,' + (blk ? 0.18 : 0.42) + ')'; rrect(cx, xx + pad + ww * 0.24, sy0, sw2, sh2, sw2 / 2); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,' + (blk ? 0.12 : 0.28) + ')'; rrect(cx, xx + pad + 2, yB - bh + 1.5, Math.max(1, ww - 4), Math.min(3, bh * 0.14), 2); cx.fill();
    if (S.set.names && ww >= 9 && n.s > t) {   /* 14.12. (Marvin): auch in 2D und im Videoexport nur in der fallenden Note, an der Klaviatur weg */
      var nm = n.hf && n.hf < 6 && fzArt() ? String(n.hf) : NAMES[n.p % 12], fs = clamp(ww * 0.5, 8, 16);
      cx.font = '800 ' + fs + 'px Schibsted, system-ui';
      var tw = cx.measureText(nm).width;
      if (tw > ww - 3) { fs = fs * (ww - 3) / tw; if (fs >= 7) cx.font = '800 ' + fs + 'px Schibsted, system-ui'; }
      if (fs >= 7 && bh >= fs + 4) {
        cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
        var aN2 = clamp((keyTop - 1 - yB) / Math.max(4, fs * 0.7), 0, 1);
        cx.fillStyle = blk ? 'rgba(255,255,255,' + (0.96 * aN2) + ')' : rgba(mixc(col.dark, BLACK, 0.25), 0.92 * aN2);
        cx.fillText(nm, xx + pad + ww / 2, yB - Math.max(3, fs * 0.38));
      }
    }
  });

  cx.globalAlpha = 1;
  /* Tastatur */
  var gW = cx.createLinearGradient(0, keyTop, 0, keyBot), gB = cx.createLinearGradient(0, keyTop, 0, keyTop + keyH * 0.62);
  if (NEON) { gW.addColorStop(0, '#F7F3FF'); gW.addColorStop(0.6, '#ECE6FA'); gW.addColorStop(0.9, '#CFC3F0'); gW.addColorStop(1, '#B6A6EA'); gB.addColorStop(0, '#3A3060'); gB.addColorStop(0.7, '#150F2E'); gB.addColorStop(1, '#0A0718'); }
  else { gW.addColorStop(0, '#FBF6EC'); gW.addColorStop(0.62, '#F1E9DA'); gW.addColorStop(1, '#D3C7B0'); gB.addColorStop(0, '#3A3550'); gB.addColorStop(0.7, '#16132A'); gB.addColorStop(1, '#0B0918'); }
  for (m = FIRST; m <= LAST; m++) {
    /* Taste unten, solange ein Finger drauf ist; ist die Hand schon weiter (Pedal hält den Ton), bleibt sie nur schwach gefärbt */
    var frei = active[m] && active[m]._los != null && t > active[m]._los + 0.05 && !P.active && S.set.hands && weichOn();   /* 22.12.: der Finger ist schon weiter, der Ton klingt nach wie mit Pedal: die Taste leuchtet etwas leiser weiter (nicht beim Üben) */
    var tgt = frei ? 0 : active[m] ? (nowS - HDRAW > 0.2 || t - active[m].s < 0.14 || nowS - (FKEY[m] || -9) < 0.12 ? 1 : 0.4) : 0; pa[m] = (pa[m] || 0) + (tgt - (pa[m] || 0)) * (1 - Math.exp(-dt * (tgt > (pa[m] || 0) ? 45 : 14)));
    /* Runde 6 (Video-Messlatte): solange der Ton klingt, leuchtet die Taste voll in der Notenfarbe, auch wenn die Hand schon weiter ist */
    var gtg = active[m] ? (frei ? 0.14 : 1) : 0;   /* 25.12. (Marvin: Tasten leuchten, ohne dass ein Finger drauf liegt): hat der Finger losgelassen, geht die Taste hoch und das Licht fast aus. Ersetzt „leuchtet voll weiter“ aus Runde 6 */ glowA[m] = (glowA[m] || 0) + (gtg - (glowA[m] || 0)) * (1 - Math.exp(-dt * (gtg > (glowA[m] || 0) ? 45 : 10)));
  }
  if (G3) {
    var bkH = keyH * 0.62;
    for (m = FIRST; m <= LAST; m++) {
      if (isBlack[m]) continue;
      var kx3 = X(m); if (kx3 + kw < 0 || kx3 > W) continue;
      var pr3 = pa[m] || 0; KTStage3D.key(kx3 + 0.7, keyTop + pr3 * 2.4, kw - 1.4, keyH - pr3 * 2.4, false, pr3, COLS[padHand[m] || 'R'].rgb, clamp(1 - (nowS - (flashT[m] || -9)) / 0.3, 0, 1), glowA[m] || 0);
    }
    /* 13.12. (Marvin: Niveau der Videos; Piano-Tutorial zeigt C3, C4, C5 klein unten auf den C-Tasten, auch unter den Händen):
       Oktavzahl auf jeder C-Taste der neuen Bühne. Die gezeichneten Hände liegen in der Ebene darüber und sind durchscheinend, die Zahl schimmert durch.
       Nicht bei 3D-Händen in der Bühne (dort lägen die Zahlen über den Fingern). Schalter „Oktavzahlen auf den C-Tasten“. */
    if (S.set.octn !== false && kw >= 9 && !(handsOn && ((RSTON && S.set.kv2 !== false) || (S.set.handStyle !== 'ref' && S.set.hand3d !== false)))) {   /* Paket B 17.12.: auch in der Referenz-Bühne nicht, sonst liegt „C4“ über der Hand (Niveau-Tafel Fehler 3; die Referenz zeigt keine Oktavzahlen) */
      var ofs = clamp(kw * 0.54, 6.5, 13), oyb = keyBot - Math.max(3, kw * 0.3);
      for (m = FIRST; m <= LAST; m += 1) {
        if (m % 12 !== 0) continue;
        var ox = X(m); if (ox + kw < 0 || ox > W) continue;
        var oc3 = Math.floor(m / 12) - 1; if (oc3 < 0 || oc3 > 8) continue;
        var opr = Math.max(pa[m] || 0, glowA[m] || 0), ocl = opr > 0.3 ? [255, 255, 255] : [44, 40, 58];
        KTStage3D.label(12 + oc3, PSX(ox + kw / 2, oyb), oyb + (pa[m] || 0) * 2.4, RST ? ofs * (1 + RSTV.ps * 0.8) : ofs, ocl, 0.95, opr > 0.3 ? mixc(COLS[padHand[m] || 'R'].rgb, [30, 10, 20], 0.7) : [255, 252, 246]);   /* auf leuchtender Taste weiß mit dunkler Kontur, sonst dunkelgrau */
      }
    }
    for (m = FIRST; m <= LAST; m++) {
      if (!isBlack[m]) continue;
      var bx3 = X(m), bw3 = Wd(m); if (bx3 + bw3 < 0 || bx3 > W) continue;
      var pb3 = pa[m] || 0; KTStage3D.key(bx3, keyTop - 1 + pb3 * 1.6, bw3, bkH - pb3 * 1.6, true, pb3, COLS[padHand[m] || 'R'].rgb, clamp(1 - (nowS - (flashT[m] || -9)) / 0.3, 0, 1), glowA[m] || 0);
    }
  } else {
  var kr = Math.min(6, kw * 0.2);
  for (m = FIRST; m <= LAST; m++) {
    if (isBlack[m]) continue;
    var kx = X(m); if (kx + kw < 0 || kx > W) continue;
    var pr = pa[m] || 0, ky = keyTop + pr * 2.4;
    rbot(cx, kx + 0.7, ky, kw - 1.4, keyH - pr * 2.4, kr); cx.fillStyle = gW; cx.fill();
    if (pr > 0.02) {
      var hc = COLS[padHand[m] || 'R'], pg = cx.createLinearGradient(0, ky, 0, keyBot);
      pg.addColorStop(0, rgba(hc.rgb, 0.96 * pr)); pg.addColorStop(1, rgba(mixc(hc.rgb, BLACK, 0.12), 0.62 * pr));
      rbot(cx, kx + 0.7, ky, kw - 1.4, keyH - pr * 2.4, kr); cx.fillStyle = pg; cx.fill();
    }
  }
  var sh = cx.createLinearGradient(0, keyTop, 0, keyTop + keyH * 0.16); sh.addColorStop(0, 'rgba(0,0,0,.22)'); sh.addColorStop(1, 'rgba(0,0,0,0)');
  cx.fillStyle = sh; cx.fillRect(0, keyTop, W, keyH * 0.16);
  var bkH = keyH * 0.62;
  for (m = FIRST; m <= LAST; m++) {
    if (!isBlack[m]) continue;
    var bx0 = X(m), bw0 = Wd(m); if (bx0 + bw0 < 0 || bx0 > W) continue;
    var prb = pa[m] || 0, byy = keyTop - 1 + prb * 1.6;
    rbot(cx, bx0, byy, bw0, bkH - prb * 1.6, Math.min(4, bw0 * 0.3)); cx.fillStyle = gB; cx.fill();
    cx.fillStyle = 'rgba(255,255,255,.09)'; cx.fillRect(bx0 + bw0 * 0.14, byy + 2, Math.max(1, bw0 * 0.14), bkH * 0.72);
    if (prb > 0.02) {
      var hb = COLS[padHand[m] || 'R'], pgb = cx.createLinearGradient(0, byy, 0, byy + bkH);
      pgb.addColorStop(0, rgba(hb.rgb, 0.95 * prb)); pgb.addColorStop(1, rgba(hb.dark, 0.8 * prb));
      rbot(cx, bx0, byy, bw0, bkH - prb * 1.6, Math.min(4, bw0 * 0.3)); cx.fillStyle = pgb; cx.fill();
    }
  }
  }
  /* Namen auf den Tasten */
  if (kw >= 15) {
    cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
    for (m = FIRST; m <= LAST; m++) {
      var lx = X(m); if (lx + kw < 0 || lx > W) continue;
      var act = active[m];
      if (act && S.set.names && !G3) {
        cx.fillStyle = 'rgba(8,10,14,.86)';
        if (isBlack[m]) { cx.font = '800 ' + clamp(kw * 0.3, 8, 12) + 'px Schibsted, system-ui'; cx.fillText(NAMES[m % 12], lx + Wd(m) / 2, keyTop + bkH - 7); }
        else { cx.font = '800 ' + clamp(kw * 0.42, 10, 18) + 'px Schibsted, system-ui'; cx.fillText(NAMES[m % 12], lx + kw / 2, keyBot - 9); }
      } else if (!isBlack[m] && m % 12 === 0 && !(G3 && handsOn) && !(G3 && S.set.octn !== false && kw >= 9)) {   /* 13.12.: ohne Hände nicht doppelt neben den neuen Oktavzahlen */   /* auf der neuen Bühne lägen die Namen über den 3D-Händen */
        cx.fillStyle = 'rgba(30,30,40,.4)'; cx.font = '700 ' + clamp(kw * 0.3, 8, 12) + 'px Schibsted, system-ui'; cx.fillText('C' + (Math.floor(m / 12) - 1), lx + kw / 2, keyBot - 8);
      }
    }
  }
  /* Filzleiste: der rote Filz über den Tasten, hier landen die Noten */
  var fz = Math.max(3, Math.min(7, keyH * 0.045)), fy = keyTop - fz;
  if (!G3) {
  if (NEON) {
    /* Leuchtlinie: violett und pink, mit weichem Schein nach oben */
    var ng0 = cx.createLinearGradient(0, 0, W, 0); var ngm = mixc(THM.ui, THM.sp || WHITE, 0.4); ng0.addColorStop(0, rgba(mixc(THM.ui, BLACK, 0.15), 1)); ng0.addColorStop(0.5, rgba(ngm, 1)); ng0.addColorStop(1, rgba(mixc(THM.ui, BLACK, 0.15), 1));
    var gl0 = cx.createLinearGradient(0, fy - kw * 1.6, 0, keyTop); gl0.addColorStop(0, rgba(THM.ui, 0)); gl0.addColorStop(1, rgba(THM.ui, 0.32));
    cx.fillStyle = gl0; cx.fillRect(0, fy - kw * 1.6, W, kw * 1.6 + fz);
    cx.fillStyle = ng0; cx.fillRect(0, fy, W, fz);
    cx.fillStyle = 'rgba(255,240,255,.75)'; cx.fillRect(0, fy + fz * 0.35, W, Math.max(1, fz * 0.3));
  } else {
    var fg = cx.createLinearGradient(0, fy, 0, keyTop); fg.addColorStop(0, '#E04A63'); fg.addColorStop(1, '#8E1D33');
    cx.fillStyle = fg; cx.fillRect(0, fy, W, fz);
    cx.fillStyle = 'rgba(255,255,255,.18)'; cx.fillRect(0, fy, W, 1);
  }
  }
  /* Leuchten auf den Tasten */
  cx.globalCompositeOperation = 'lighter';
  if (!G3) Object.keys(active).forEach(function (p) {
    var an = active[p], col = COLS[an.h].rgb, fl = clamp(1 - (nowS - (flashT[p] || -9)) / 0.45, 0, 1);
    var gx2 = CX(+p), gr2 = kw * (1.5 + fl * 1.4), rg = cx.createRadialGradient(gx2, keyTop, 0, gx2, keyTop, gr2);
    rg.addColorStop(0, rgba(col, 0.5 + 0.35 * fl)); rg.addColorStop(1, rgba(col, 0));
    cx.fillStyle = rg; cx.fillRect(gx2 - gr2, keyTop - gr2, gr2 * 2, gr2 * 1.6);
  });
  /* Funken */
  for (i = parts.length - 1; i >= 0; i--) {
    var pt = parts[i]; pt.life -= dt; if (pt.life <= 0) { parts.splice(i, 1); continue; }
    if (pt.ring) {   /* Welle auf der Trefferlinie */
      var fr = 1 - pt.life / pt.max, rr = pt.r * (1 + fr * 1.6);
      cx.save(); cx.translate(pt.x, pt.y); cx.scale(1, 0.42); cx.lineWidth = Math.max(1.5, pt.r * 0.12) * (1 - fr); cx.strokeStyle = rgba(pt.c, 0.9 * (1 - fr));
      cx.beginPath(); cx.arc(0, 0, rr, 0, 6.3); cx.stroke(); cx.restore(); continue;
    }
    pt.vy += 220 * dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt;
    var al = clamp(pt.life * 1.6, 0, 1); cx.fillStyle = rgba(pt.c, al); cx.beginPath(); cx.arc(pt.x, pt.y, pt.r, 0, 6.3); cx.fill();
  }
  cx.globalCompositeOperation = 'source-over';

  /* Unterkante: Tastaturgehäuse */
  if (!G3) {
  var cs = cx.createLinearGradient(0, keyBot, 0, H);
  if (NEON) { cs.addColorStop(0, rgba(mixc(THM.bg, THM.ui, 0.1), 1)); cs.addColorStop(1, rgba(mixc(THM.bg, BLACK, 0.4), 1)); } else { cs.addColorStop(0, '#221E40'); cs.addColorStop(1, '#141127'); }
  cx.fillStyle = cs; cx.fillRect(0, keyBot, W, H - keyBot);
  if (NEON) {
    var lg0 = cx.createLinearGradient(0, keyBot, 0, keyBot + Math.min(16, H - keyBot)); lg0.addColorStop(0, rgba(THM.ui, 0.45)); lg0.addColorStop(1, rgba(THM.ui, 0));
    cx.fillStyle = lg0; cx.fillRect(0, keyBot, W, Math.min(16, H - keyBot)); cx.fillStyle = rgba(mixc(THM.ui, WHITE, 0.35), 0.9); cx.fillRect(0, keyBot, W, 1.5);
  } else { cx.fillStyle = 'rgba(223,186,108,.28)'; cx.fillRect(0, keyBot, W, 1); }

  }
  if (G3) {
    /* Werte für die neue Bühne: alles in festen Objekten, kein neuer Speicher pro Bild */
    var P3 = ST3.P, nA = 0;
    P3.W = W; P3.H = H; P3.pr = dpr; P3.keyTop = keyTop; P3.keyBot = keyBot; P3.keyH = keyH; P3.kw = kw; P3.ps = RST ? RSTV.ps : 0; P3.c4 = vis.split ? null : (wl[60] - vis.a.s) * kw;   /* Runde 11: Lage der Tasten für ihr Spiegelbild im Boden (geteilte Klaviatur: keins) */ P3.fz = fz; P3.fx = !!S.set.fx; P3.time = nowS;
    P3.tilt = S.set.tilt !== false; P3.kv2 = S.set.kv2 !== false; P3.kgl = kglOn(); P3.nb22 = nbOn(); P3.scene = THM.key; P3.L = COLS.L.rgb; P3.R = COLS.R.rgb; P3.sp = THM.sp || THM.ui; P3.fxl = S.set.fx ? ST3.lvl : 0; P3.bloom = S.set.bloom !== false; P3.part = S.set.part !== false; P3.veil = S.set.veil !== false; P3.refl = S.set.refl !== false; P3.bgm = S.set.bgm !== false; P3.rm = RMON; P3.fogY = fall > 2.2 ? keyTop * (1 - 2 / fall) : 0; ST3.en = ST3.en == null ? 0.5 : ST3.en + (envAt(t) - ST3.en) * (1 - Math.exp(-dt * 4)); P3.energy = ST3.en;
    P3.vcol = S.set.vcol !== false; P3.vstar = S.set.vstar !== false; P3.vwet = S.set.vwet !== false; P3.lr14 = S.set.lr14 !== false; P3.bgvG = +S.set.bgvG || 0; P3.bgvM = +S.set.bgvM || 0; P3.bgvK = +S.set.bgvK || 0; P3.bgArt = S.set.bgArt === true; P3.buehne22 = smOn(); P3.klar23 = on23('klar23'); P3.klarBlitz = N23Q.blitz23 === true || S.set.blitz23 === true; if (P3.klar23 !== KL23.an || P3.klar23 && P3.scene !== KL23.th) klarRand(P3.klar23, P3.scene); P3.nt15 = S.set.nt15 === true; P3.ls15 = S.set.ls15 === true; P3.fs15 = S.set.fs15 === true; P3.nsArt = S.set.nsArt === true; P3.hf15 = S.set.hf15 === true;   /* 14.12. Licht der Spielansicht auf Referenzniveau (Kontaktstern, Glasnoten, Facetten, Mondnacht-Tiefe), interner Rückfall, kein neuer Schalter */   /* 13.12. Folgepaket: Notensäulen, Lichtstern mit Funkenregen, nasse Spiegelung (je Schalter, alle aus = wie PR 35) */
    P3.stars = S.set.stars !== false;   /* 13.12.: Sternenhimmel und schwebende Lichtteilchen (Schalter „Sternenhimmel“) */
    if (ST3.thUi !== THM.ui || ST3.thBg !== THM.bg) {   /* Themenfarben nur neu mischen, wenn sie sich ändern */
      ST3.thUi = THM.ui; ST3.thBg = THM.bg;
      P3.bgTop = mixc(THM.bg, BLACK, 0.45); P3.bgBot = mixc(THM.bg, THM.ui, 0.1); P3.ui = THM.ui; P3.mid = mixc(THM.ui, THM.sp || WHITE, 0.4);
      P3.bed0 = mixc(THM.bg, THM.ui, 0.1); P3.bed1 = mixc(THM.bg, BLACK, 0.4);
    }
    for (var ap in active) {
      if (nA >= 16) break;
      var aa = P3.act[nA], af = clamp(1 - (nowS - (flashT[ap] || -9)) / 0.45, 0, 1);
      aa[0] = CX(+ap); aa[1] = kw * (1.2 + af); aa[2] = 0.7 + 0.6 * af; aa[3] = COLS[active[ap].h].rgb; aa[4] = nowS - (flashT[ap] || -9); aa[5] = isBlack[+ap] ? 1 : 0; nA++;
    }
    P3.actN = nA;
  }
  /* Trennfuge der geteilten Tastatur */
  if (GAP > 0.5) {
    /* RESONANCE: schmale Fuge mit leisem Lichtschein in der Themenfarbe statt breitem dunklem Balken */
    var gx = vis.a.w * kw, gm = gx + GAP / 2, ga = clamp(GAP / 6, 0, 1), uiC = THM.ui || [164, 120, 255]; cx.save(); cx.globalAlpha = ga;
    cx.fillStyle = 'rgba(8,7,14,.92)'; cx.fillRect(gx, 0, GAP, H);
    var sg = cx.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, rgba(uiC, 0)); sg.addColorStop(0.25, rgba(uiC, 0.55)); sg.addColorStop(keyTop / H, rgba(uiC, 0.9)); sg.addColorStop(1, rgba(uiC, 0.2));
    cx.fillStyle = sg; cx.fillRect(gm - 0.6, 0, 1.2, H);
    cx.globalCompositeOperation = 'lighter'; var gl2 = cx.createRadialGradient(gm, keyTop, 0, gm, keyTop, kw * 1.4); gl2.addColorStop(0, rgba(uiC, 0.35)); gl2.addColorStop(1, rgba(uiC, 0)); cx.fillStyle = gl2; cx.fillRect(gm - kw * 1.4, keyTop - kw * 1.4, kw * 2.8, kw * 2.8); cx.globalCompositeOperation = 'source-over';
    var skip = Math.round(vis.b.s - (vis.a.s + vis.a.w));
    if (skip >= 2 && keyTop > 60) { cx.font = '600 10px Outfit, sans-serif'; var tx0 = KTt(skip + ' Tasten'), tw0 = cx.measureText(tx0).width + 12; cx.fillStyle = 'rgba(20,17,33,.85)'; rrect(cx, gm - tw0 / 2, keyTop - 26, tw0, 16, 8); cx.fill(); cx.strokeStyle = rgba(uiC, 0.6); cx.lineWidth = 1; cx.stroke(); cx.fillStyle = 'rgba(245,240,232,.9)'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(tx0, gm, keyTop - 18); }
    cx.restore();
    hlGap(ga, gx, GAP, keyTop, H, uiC);
  } else hlGap(0);
  drawFeedback(X, Wd, keyTop, keyH);
  /* 26.12. Leiste an der Tastenunterkante wie im Vorbild (0,7 Tasten hoch, Farbe des Themas): auf ihr läuft das Handgelenk der räumlichen Hand aus, statt als Stumpf auf dem dunklen Boden zu enden */
  if (handsOn && RST && vpOn() && window.KTHand3d && window.KTHandWeich === window.KTHand3d) { var lsH = kw * 0.7, lsG = cx.createLinearGradient(0, keyBot, 0, keyBot + lsH * 1.45); lsG.addColorStop(0, rgba(mixc(THM.ui, WHITE, 0.30), 0.96)); lsG.addColorStop(0.10, rgba(mixc(THM.ui, BLACK, 0.12), 0.94)); lsG.addColorStop(0.62, rgba(mixc(THM.ui, BLACK, 0.42), 0.92)); lsG.addColorStop(0.70, rgba(mixc(THM.ui, BLACK, 0.80), 0.70)); lsG.addColorStop(1, rgba(mixc(THM.ui, BLACK, 0.90), 0)); cx.fillStyle = lsG; cx.fillRect(0, keyBot, W, lsH * 1.45); }
  /* Hände */
  function HXU(u, hk) { return hk === 'L' ? (u - vis.a.s) * kw : vis.a.w * kw + GAP + (u - vis.b.s) * kw; } RSTG.X = HXU;
  var _p1 = performance.now();
  var hPS = RST ? PSX(W / 2 + 1, keyTop + keyH * 0.35) - W / 2 : 1;   /* Referenz-Bühne: Hände so breit und so weit außen wie die Tasten dort, wo die Finger liegen */
  var HSP = RST && S.set.hspr === true && window.KTRefH;   /* echte Hände (Bild-KI): ziehen die Perspektive selbst ein */
  if (RST && !HSP) { cx.save(); cx.translate(W / 2, 0); cx.scale(hPS, 1); cx.translate(-W / 2, 0); }
  if (handsOn && !(KO && KO.hand < 0.03) && !(PERF.test && PERF.test.gp && PERF.test.gp.fl.noH)) { if (KO) cx.globalAlpha = KO.hand; drawHands(t, dt, W, H, kw, hu, keyTop, keyH, keyBot, up, nextN, CX, dpr, HXU); weichFlush(dpr, KO ? KO.hand : 1); if (KO) cx.globalAlpha = 1; }
  if (RST && !HSP) cx.restore();
  if (handsOn && S.set.hfx && window.KTHandFX && !(KO && KO.hand < 0.5)) hfxDraw(active, CX, kw, dpr, W, H);   /* 14.12. Licht und Glut um die Hände (kthandfx.js, eigene Schicht über den Händen, Schalter aus bis Marvins Okay) */
  /* 13.12. Oktavzahlen auch durch die Hände lesbar (Blindprüfer: C4 und C5 unter den durchscheinenden Händen nur zu etwa 20 % zu sehen; im Piano-Tutorial deutlich):
     dieselbe Zahl noch einmal schwach über der Hand-Ebene. Wo keine Hand liegt, deckt sie sich mit der Zahl auf der Taste. */
  if (G3 && handsOn && !RST && S.set.octn !== false && kw >= 9 && S.set.handStyle === 'ref') {
    var ofs2 = clamp(kw * 0.54, 6.5, 13) * (RST ? 1 + RSTV.ps * 0.8 : 1), oyb2 = keyBot - Math.max(3, kw * 0.3);
    cx.save(); cx.textAlign = 'center'; cx.textBaseline = 'alphabetic'; cx.font = '600 ' + ofs2.toFixed(2) + 'px Outfit, Schibsted, system-ui'; cx.globalAlpha = 0.42;
    for (var om = 24; om <= 108; om += 12) {
      var ox2 = X(om); if (ox2 + kw < 0 || ox2 > W) continue;
      var lit2 = Math.max(pa[om] || 0, glowA[om] || 0) > 0.3;
      cx.fillStyle = lit2 ? '#FFFFFF' : 'rgb(44,40,58)'; cx.fillText('C' + (Math.floor(om / 12) - 1), PSX(ox2 + kw / 2, oyb2), oyb2 + (pa[om] || 0) * 2.4);
    }
    cx.restore();
  }
  if (G3) KTStage3D.end(ST3.P);   /* erst jetzt: die 3D-Hände sind gesetzt */
  else if (S.set.fing) {
    Object.keys(active).forEach(function (p) {
      var an = active[p]; handPlans(); var fn = an.hf || an.f; if (!fn) return;   /* dieselben Finger wie bei den gezeichneten Händen */
      cx.fillStyle = 'rgba(8,10,14,.9)'; cx.font = '800 ' + clamp(kw * 0.5, 10, 20) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillText(fn, CX(+p), keyTop + keyH * (isBlack[+p] ? 0.3 : 0.62));
    });
  }
  heroSnap(G3, keyTop, keyBot, t);
  prevT = t;
  perfRec(_p0, _p1, performance.now());
}
/* Runde 5: Startseitenbild aus der eigenen Bühne statt des unscharfen Videobilds (Prüfer r8: Hero ohne Wirkung).
   Einmal je Lied und Thema, 2,5 s nach dem Start, wenn genug Noten fallen; Bühne und Hände zusammen. */
var HERO = { id: '', t0: 0, ok: false };
function heroOf(id) { try { return localStorage.getItem('kt:hero:' + id) || ''; } catch (e) { return ''; } }
function heroSnap(G3, keyTop, keyBot, t) {
  if (HERO.o && (v.paused || S.demo)) heroPack(); if (!G3 || !S.songId || S.demo || !ST3.cv || !S.notes || (WARM && WARM.hit === 1)) { if (S.demo || !S.songId) HERO.t0 = 0; return; }
  if (HERO.id !== S.songId + '|' + THM.key) { HERO.id = S.songId + '|' + THM.key; HERO.t0 = 0; try { HERO.ok = localStorage.getItem('kt:heroT:' + S.songId) === THM.key; } catch (e) { HERO.ok = true; } }
  if (HERO.ok || HERO.halt) return;
  /* 26.12. (Hänger am S24 Ultra, 2,5 s nach dem Abspielen 30 ms): Das Bühnenfoto für die Startkarte entstand mitten im laufenden Stück, das Kopieren der Bühne
     kostete ein Bild. Jetzt merkt sich die App nur, dass das Stück läuft, und macht das Foto beim nächsten Anhalten (Pause, Warten in der Übung, Zurück).
     Dann steht das Bild ohnehin, und es zeigt dieselbe Szene. */
  var now = performance.now(); if (!v.paused) { if (!HERO.t0) HERO.t0 = now; return; }
  if (!HERO.t0 || now - HERO.t0 < 2500) return;
  var cnt = 0, fall = S.set.fall || 2.2; S.notes.forEach(function (n) { if (n.s > t && n.s < t + fall) cnt++; }); if (cnt < (HERO.minN || 5)) return;
  HERO.ok = true;
  try {
    var a = ST3.cv, wC = a.clientWidth, hC = a.clientHeight; if (!wC || !hC) return;
    var y1 = Math.min(hC, keyTop + (keyBot - keyTop) * 0.75), y0 = Math.max(0, y1 - wC / 2.0);   /* Noten und Bild oben, Trefferlinie bei gut zwei Dritteln, Tasten laufen unten aus */
    var o = document.createElement('canvas'); o.width = 720; o.height = Math.round(720 * (y1 - y0) / wC);
    var g = o.getContext('2d'), sa = a.width / wC, sb = cv.width / Math.max(1, cv.clientWidth);
    g.drawImage(a, 0, y0 * sa, wC * sa, (y1 - y0) * sa, 0, 0, o.width, o.height);
    var yc0 = Math.max(y0, HL.y);   /* 6.6.2: die Hand-Ebene beginnt erst bei HL.y */
    if (y1 > yc0) g.drawImage(cv, 0, (yc0 - HL.y) * sb, wC * sb, (y1 - yc0) * sb, 0, (yc0 - y0) / (y1 - y0) * o.height, o.width, (y1 - yc0) / (y1 - y0) * o.height);
    HERO.o = { o: o, sid: S.songId, tk: THM.key };   /* 25.12.: verpackt wird erst in der Pause oder beim Verlassen. Das Zurücklesen vom Grafikchip stand sonst als Ruck in den ersten Sekunden jedes neuen Lieds */
  } catch (e) {}
}
/* 26.12. (Runde 2): Wer ein Stück durchspielte, ohne je anzuhalten, bekam kein Bühnenfoto für die Startkarte: am Ende sind keine Noten mehr im Bild, beim Verlassen
   zeichnet die Bühne nicht mehr. Jetzt zeichnet die App am Ende des Stücks und beim Verlassen einmal die Szene einer Stelle mit Noten (heroZeit: die erste, an der
   mindestens 5 Noten im Bild sind) und nimmt davon das Foto. Ein paar Schritte vorher bringen die Hände an diese Stelle. Nie im laufenden Stück, nie in einer Übung,
   einmal je Stück und Thema. Danach steht wieder das echte Bild. */
function heroZeit() {
  var N = S.notes, fall = S.set.fall || 2.2, i, j, c, t, best = null, bc = 2;
  for (i = 0; i < N.length && i < 600; i++) { t = N[i].s - 0.12; if (t < 0.5) continue; c = 0; for (j = i; j < N.length && N[j].s < t + fall; j++) if (N[j].s > t) c++; if (c >= 5) return { t: t, n: 5 }; if (c > bc) { bc = c; best = { t: t, n: c }; } }
  return best;   /* ruhige Stücke haben nie 5 Noten zugleich im Bild: dann die vollste Stelle, mindestens 3 Noten */
}
function heroSpaet() {
  try {
    if (S.demo || !S.songId || !S.notes || !S.notes.length || !v.paused || HERO.ok || HERO.o || P.active || PERF.test || TOV != null) return false;
    if (HERO.id !== S.songId + '|' + THM.key || !HERO.t0 || performance.now() - HERO.t0 < 2500) return false;   /* das Stück lief in diesem Thema noch nicht */
    if (!S.set.stage3d || ST3.fail || !ST3.cv || stageCovered() || !st3Ready()) return false;
    var tg = heroZeit(); if (!tg) return false;
    var pT = prevT;
    try { HERO.halt = true; HERO.minN = tg.n; TOV = tg.t; for (var i = 0; i < 4; i++) frame(0.2); HERO.halt = false; frame(0.0001); }   /* vier Schritte von 0,2 s bringen die Hände an die Stelle, erst das fünfte Bild wird fotografiert */
    finally { HERO.halt = false; HERO.minN = 0; TOV = null; prevT = pT; HL.force = true; }
    frame(0.0001); prevT = pT; dirty();
    return !!HERO.o;
  } catch (e) { HERO.halt = false; TOV = null; return false; }
}
v.addEventListener('ended', function () { setTimeout(heroSpaet, 700); });
function heroPack() {
  var q = HERO.o, o = q.o, sid = q.sid, tk = q.tk; HERO.o = null;
  try {
    var keep = function (u) { try { localStorage.setItem('kt:hero:' + sid, u); localStorage.setItem('kt:heroT:' + sid, tk); } catch (e) {} if (document.body.classList.contains('home-on')) renderLib(); };
    if (o.toBlob && typeof FileReader !== 'undefined') o.toBlob(function (bl) { if (!bl) return; var fr = new FileReader(); fr.onload = function () { keep(fr.result); }; fr.readAsDataURL(bl); }, 'image/jpeg', 0.8);
    else keep(o.toDataURL('image/jpeg', 0.8));
  } catch (e) {}
}

/* ============ Hände (schlicht: Handballen + Finger als Linien zum Ton) ============ */
/* ============ Hände: aus dem Referenzbild ausgeschnitten, als Skelett bewegt ============
   Handrücken + 5 Finger (Daumen bis kleiner Finger). Jeder Finger dreht sich um seinen Knöchel
   und wird beim Krümmen nur kürzer (Draufsicht), nie länger als echt. */
var FKEY = {}, HDRAW = -9;                        /* welche Tasten gerade ein Finger hält, wann zuletzt Hände gezeichnet */
/* ==================== Hände: EIN Modell für Planen, Greifen und Zeichnen ====================
   Maße in Breiten einer weißen Taste (wie eine echte Hand: Handfläche gut 3 Tasten breit, Mittelfinger gut 3,5 Tasten lang).
   Bezugspunkt der Hand ist der Knöchel des Mittelfingers; y zeigt von der Vorderkante der Tasten nach hinten.
   Rechte Hand; die linke ist gespiegelt. Jeder Finger: Wurzel (Knöchel, beim Daumen das Sattelgelenk), Richtung und
   sichtbare Länge. Gekrümmte Finger sehen von oben kürzer aus, gestreckte länger: so erreicht ein Finger nahe und ferne
   Tasten, ohne sich zu verbiegen oder zu dehnen. Der Planer rechnet mit genau denselben Grenzen wie die Zeichnung. */
var HM = {"thumb":{"tip":[76.3,217.8],"base":[114.3,333.4],"off":[35,151],"w":142,"h":224,"ax":0},"index":{"tip":[138.1,57.6],"base":[176,224],"off":[103,41],"w":101,"h":245,"ax":146},"middle":{"tip":[197.1,23.0],"base":[241.7,199.0],"off":[177,24],"w":82,"h":208,"ax":251},"ring":{"tip":[270.1,38.4],"base":[306,209],"off":[239,35],"w":86,"h":212,"ax":337},"pinky":{"tip":[354.0,103.9],"base":[350,240],"off":[315,71],"w":72,"h":244,"ax":427},"palm":{"off":[91,163],"w":276,"h":304,"ax":503}};
/* Knochen der Hand in Bildpunkten (78,3 je weiße Taste bei Handgröße 1). Fingerlängen ab dem Knöchel wie bei einer echten Hand:
   Zeigefinger 94 %, Ringfinger 96 %, kleiner Finger 75 %, Daumenglieder 67 % des Mittelfingers; Knöchel im Bogen. */
var HKEY = 78.3, HA = [241.7, 230], HFN = ['thumb', 'index', 'middle', 'ring', 'pinky'];
/* Finger etwas länger (Wunsch Dezember 2026): Langfinger +5 %, Daumen +3 %; muss zu kthand.js (FLEN) passen */
var FLEN = [1.03, 1.05, 1.05, 1.05, 1.05];
HFN.forEach(function (k, i) { var f = HM[k]; f.tip = [f.base[0] + (f.tip[0] - f.base[0]) * FLEN[i], f.base[1] + (f.tip[1] - f.base[1]) * FLEN[i]]; });
/* Fingerwurzeln tiefer in die Hand (wie bei Marvins Hand): Finger länger, Handfläche oben kürzer; muss zu FDB in kthand.js passen */
var FDB = 34;
HFN.forEach(function (k, i) { if (!i) return; var f = HM[k], dx = f.tip[0] - f.base[0], dy = f.tip[1] - f.base[1], L = Math.hypot(dx, dy); f.base = [f.base[0] - dx / L * FDB, f.base[1] - dy / L * FDB]; });
var HIMG = new Image(), HOK = false;
HIMG.onload = function () { HOK = true; dirty(); };
HIMG.src = 'hand.webp';
HIMG.onerror = function () { if (HIMG.src.indexOf('hand.png') < 0) HIMG.src = 'hand.png'; };
var HBOX = { x0: -150 - HA[0], y0: -45 - HA[1], x1: 500 - HA[0], y1: 610 - HA[1] };   /* unten Platz für die Unterarmlinien */   /* Zeichenfläche: Hand in jeder Stellung plus Rand für Kontur und Leuchten */
/* Das Handmodell kommt aus genau diesem Foto: Fingerwurzeln, Fingerlängen und Richtungen wie abgebildet.
   Bewegen darf sich jeder Finger so weit, wie es bei einer echten Hand natürlich aussieht:
   etwas zur Seite drehen (Daumen viel, Mittelfinger wenig) und etwas kürzer (gekrümmt) oder länger (gestreckt) wirken. */
/* Spielstil der Hand (aus Marvins Video abgeleitet): eine erwachsene Hand ist auf den Tasten groß (Knöchelbreite gut drei Tasten),
   die Knöchel liegen etwa an der Vorderkante der Tasten, die Finger sind lang, flach und weit gespreizt,
   Zeige-, Mittel- und Ringfinger spielen tief zwischen den schwarzen Tasten, der Daumen vorn. */
/* Gemessen in Marvins Video (Handerkennung, 400 Bilder, 170 Anschläge): beide Hände zeigen leicht nach außen,
   Daumen rund 20 Grad und Zeigefinger rund 11 Grad zur Daumenseite gespreizt, kleiner Finger 16 Grad nach außen,
   Daumen spielt weiße Tasten ganz vorn, Zeige- und Mittelfinger weit hinten; die linke Hand liegt etwas weiter vorn.
   Größe und Tiefe: Stil A (Marvins Wahl), passt auch zu den Messwerten seiner echten Hand. */
/* Hände liegen auf der Tastatur und laufen an der Tastenkante weich aus (in Tastenbreiten: Beginn, Ende unterhalb der Kante) */
var FADE = [-0.1, 0.75];
var HSTY = { s: 1.28, y0: 1.15, deep: 1, a0: -0.22, rest: [-0.36, -0.06, 0, 0.02, -0.02], yL: 0 };   /* Paket C 13.12.: Ruhehaltung enger (vorher [-0.48, -0.15, 0, 0.08, 0.04]); blind mit Für Elise und Präludium 58/58 gegen 53/52 („kompakter, Daumen im Soll“), alle gedrückten Finger weiter auf ihrer Taste */   /* 6.5.0 Runde 5: Hände tiefer, Finger auf den Tasten wie im Video, linke Hand nicht mehr weiter vorn (Prüfer: Fingerkuppe auf der Hinterkante), Daumen etwas näher */   /* 6.5.0 Runde 3: gut 10 % kleiner, Finger in Ruhe enger (Prüfer: Hand zu groß, zu gespreizt) */   /* 6.5.0: Größe, Lage und Daumen wie auf den Referenzbildern (Handlänge 6,3 W, Knöchel vor den schwarzen Tasten, Daumen gut 40 Grad ab) */   /* RESONANCE: ruhende Finger enger beieinander (geschlossenere Hand) */   /* Runde 46 (Prüfer r52: Gelenk bis Mittelfingerspitze 82 pt = 5,3 Weißtasten, Spezifikation 8.1 nach Bild 6,3, Prompt 7 bis 8): Hand gut 10 % größer, etwa 5,9 Weißtasten; ganz auf 6,3 nicht, weil Runde 3 bei 1,29 "zu groß" hieß */
/* Sattelgelenk des Daumens (im Foto): dort dreht sich der ganze Daumen samt Mittelhandknochen und Daumenballen */
var TCMC = [150, 425];   /* am Handrand über dem Handgelenk, wie bei einer echten Hand von oben */
function buildHand(st) {
  var s = st.s, f = st.fan || 1, rest = st.rest || [0, 0, 0, 0, 0];
  var H = { mcp: [], L: [], th0: [], thA: [], thB: [], ph: [], s: s, deep: st.deep, a0: st.a0 || 0, yL: st.yL || 0,
    /* sichtbare Länge: gekrümmt kürzer, aber nie länger als die gestreckte Hand im Foto (sonst sehen Gelenke gedehnt aus) */
    cA: [0.86, 0.56, 0.56, 0.56, 0.62], cB: [1, 1, 1, 1, 1], c0: [0.97, 0.9, 0.9, 0.9, 0.92],   /* Ruhe: fast gestreckt (Referenz) */
    w: [0.98, 0.8, 0.83, 0.78, 0.67], Y0: st.y0 };
  /* Spielraum über die Ruhehaltung hinaus, wie bei einer echten Hand: Daumen (im Sattelgelenk) weit, Zeigefinger und kleiner Finger
     etwas, Mittel- und Ringfinger wenig. Zur Daumenseite bzw. zur Kleinfingerseite, im Bogenmaß. */
  /* Zeige-, Mittel- und Ringfinger etwas weiter spreizbar (Dezember 2026): Pianisten greifen z. B. Cis-E-Gis-Cis mit 5-3-2-1 */
  var OUT = [0.62, 0.33, 0.34, 0.33, 0.18], IN = [0.12, 0.36, 0.37, 0.41, 0.52];   /* Daumen nach innen höchstens bis an den Zeigefinger */
  HFN.forEach(function (n, i) {
    var m = HM[n], B0 = i === 0 ? TCMC : m.base, bx = B0[0] - HA[0], by = B0[1] - HA[1], tx = m.tip[0] - HA[0], ty = m.tip[1] - HA[1];
    var dx = (tx - bx) / HKEY, dy = -(ty - by) / HKEY, th = Math.atan2(dx, dy);
    /* Ruhehaltung gespreizt wie im Video; der Bewegungsspielraum wandert mit */
    var r0 = th + rest[i];
    H.mcp.push([bx / HKEY * s, -by / HKEY * s]); H.L.push(Math.hypot(dx, dy) * s); H.th0.push(r0);
    H.thA.push(Math.min(th, r0) - OUT[i] * f); H.thB.push(Math.max(th, r0) + IN[i] * f); H.ph.push(Math.atan2(ty - by, tx - bx));
  });
  return H;
}
var HAND = buildHand(HSTY);
function Y0s(sd) { return HAND.Y0 + (sd < 0 ? HAND.yL : 0); }   /* Ruhetiefe; die linke Hand liegt etwas weiter vorn */
var HKL = 4.7;
/* wo auf einer Taste ein Finger landen darf (y von der Vorderkante): weiße vorn, schwarze auf ihrem vorderen Teil */
function keyYR(p, i) {
  var w0 = HKL * 0.38;
  if (isBlack[p]) return [w0 + 0.25, HAND.deep ? Math.max(w0 + 1.3, HKL - 0.9) : w0 + 0.8];   /* Runde 11 (Prüfer r16: Mittelfinger endet genau auf der Hinterkante, Referenz 6 bis 25 pt davor): Kuppen weiter vorn */
  /* weiße Taste: vorn, oder (langer Finger, tiefer Stil) hinten zwischen den schwarzen Tasten (Referenz: Kuppen 0,5 bis 1,9 W vor der Hinterkante) */
  if (HAND.deep && i >= 1 && i <= 3) return [0.3, Math.max(w0 + 1.2, HKL - 1.0)];
  if (HAND.deep && i === 4) return [0.3, Math.max(w0 + 0.6, HKL - 1.5)];
  return [0.3, Math.max(0.6, w0 - 0.12)];
}
/* Mitte des schmalen hinteren Teils einer weißen Taste (zwischen den schwarzen) */
function keyXb(p) { if (isBlack[p]) return keyU(p); var a = wl[p], b = wl[p] + 1; if (isBlack[p - 1]) a = Math.max(a, wl[p - 1] + 0.58); if (isBlack[p + 1]) b = Math.min(b, wl[p + 1]); return (a + b) / 2; }
function keyXat(g, y) { return g.xb != null && y > HKL * 0.38 - 0.05 ? g.xb : g.x; }
/* Punkt der Handfläche (rechte-Hand-Koordinaten) in die Welt: Lage X, Y, Drehung a, Seite sd (1 rechts, -1 links) */
function h2w(px, py, X, Y, a, sd) { var c = Math.cos(a + HAND.a0), s = Math.sin(a + HAND.a0); return [X + sd * (px * c - py * s), Y + px * s + py * c]; }
/* Finger i zielt auf Taste bei x, y aus [ya, yb]: beste Richtung, Länge und der Rest, der fehlt (in Tasten) */
/* 22.12.: läuft in der Lagesuche bis zu 2.500 Mal je Ziel. Ohne Zwischenfelder und Objekte je Kandidat (vorher 238 KB Speichermüll je Bild), gleiche Rechnung.
   Das Ergebnis steht in FT und gilt bis zum nächsten Aufruf, fingerTo gibt wie bisher ein eigenes Objekt zurück. */
var FT = { r: 0, th: 0, ln: 0, y: 0 };
function fingerCalc(i, tx, ya, yb, X, Y, c, s, sd, yPref, txb) {
  var m = HAND.mcp[i], w0 = HKL * 0.38 - 0.05, tA = HAND.thA[i], tB = HAND.thB[i], lA = HAND.cA[i] * HAND.L[i], lB = HAND.cB[i] * HAND.L[i], n = yPref != null ? 4 : 3, has = false;
  for (var k = 0; k < n; k++) {
    var y = k === 0 ? ya : k === 1 ? (ya + yb) / 2 : k === 2 ? yb : clamp(yPref, ya, yb);
    var dx = ((txb != null && y > w0 ? txb : tx) - X) * sd, dy = y - Y, px = dx * c + dy * s, py = -dx * s + dy * c;
    var vx = px - m[0], vy = py - m[1], th = clamp(Math.atan2(vx, vy), tA, tB);
    var ln = clamp(Math.sqrt(vx * vx + vy * vy), lA, lB);
    var ex = m[0] + Math.sin(th) * ln - px, ey = m[1] + Math.cos(th) * ln - py, r = Math.sqrt(ex * ex + ey * ey);
    if (!has || r < FT.r - 1e-6) { has = true; FT.r = r; FT.th = th; FT.ln = ln; FT.y = y; }
  }
}
function fingerTo(i, tx, ya, yb, X, Y, a, sd, yPref, txb) {
  fingerCalc(i, tx, ya, yb, X, Y, Math.cos(a + HAND.a0), Math.sin(a + HAND.a0), sd, yPref, txb);
  return { r: FT.r, th: FT.th, ln: FT.ln, y: FT.y };
}
/* Handlage für eine Gruppe von Zielen: die Hand rutscht ein Stück, schiebt sich vor oder zurück und dreht im Handgelenk,
   bis alle Finger ihre Tasten erreichen. Kleine Vorliebe für die geplante Lage und die Ruhehaltung. */
var HGY = [-0.6, -0.3, 0, 0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.1],   /* um die Ruhelage, mal Handgröße */   /* bei schwarzen Tasten schiebt sich die Hand weiter in die Tasten */ HGA = [-0.24, -0.18, -0.12, -0.06, 0, 0.06, 0.12, 0.18, 0.24];
/* Finger möglichst in ihrer natürlichen Haltung: lieber die ganze Hand zur Taste bewegen (und gespreizt halten),
   als einen Finger weit seitlich oder lang zu strecken. So gleitet die Hand bei Oktaven mit, statt dass die Finger hin und her greifen. */
var SHD = null;   /* Höhenschatten (Richtung, Weite in Tastenbreiten) aus: getestet, wirkte wie ein Doppelbild */
var KDEV = 6, NOX = 0.9;   /* NOX: Mindestabstand benachbarter Finger (Anteil der Fingerbreite) */
function fdev(i, f) { var dth = f.th - HAND.th0[i], pref = HAND.c0[i] + (1 - HAND.c0[i]) * Math.min(1, Math.abs(dth) / 0.35), dl = f.ln / HAND.L[i] - pref; return KDEV * (dth * dth * (i === 0 ? 0.35 : i === 4 && dth > 0 ? 0.45 : 1) + 0.6 * dl * dl); }   /* kleiner Finger spreizt sich leicht ab, wie beim Daumen */
/* Kosten einer Handstellung. Alle Anteile sind positiv: sobald sie den besten Stand erreichen, kann die Stellung nicht mehr gewinnen (Abbruch, Ergebnis Infinity).
   PMX: größter Rest eines Pflichttons der zuletzt fertig gerechneten Stellung */
var PMX = 0;
function poseCost(tg, X, Y, a, c, s, sd, base, lim) {
  var cost = base, mx = 0;
  for (var j = 0; j < tg.length; j++) {
    if (cost >= lim) return Infinity;
    var g = tg[j]; fingerCalc(g.i, g.x, g.ya, g.yb, X, Y, c, s, sd, null, g.xb);
    var r = FT.r; cost += g.w * (40 * r * r + (r > 0.2 ? 120 * (r - 0.2) * (r - 0.2) : 0) + fdev(g.i, FT)); if (g.w >= 1 && r > mx) mx = r;
  }
  PMX = mx; return cost;
}
function poseFor(tg, Xp, sd, dxr, full, aPrev) {
  var best = null, steps = full ? 9 : 5, bc = Infinity, Y0 = Y0s(sd), CA = [], SA0 = [], ia;
  for (ia = 0; ia < HGA.length; ia++) { CA[ia] = Math.cos(HGA[ia] + HAND.a0); SA0[ia] = Math.sin(HGA[ia] + HAND.a0); }
  for (var ix = 0; ix < steps; ix++) {
    var X = Xp + (steps > 1 ? (ix / (steps - 1) - 0.5) * 2 * dxr : 0);
    for (var iy = 0; iy < HGY.length; iy++) for (ia = 0; ia < HGA.length; ia++) {
      var Y = Y0 + HGY[iy] * HAND.s, a = HGA[ia], base = 0.6 * (X - Xp) * (X - Xp) + 0.5 * (Y - Y0) * (Y - Y0) + KROT * a * a + (aPrev != null ? KA * (a - aPrev) * (a - aPrev) : 0);
      var cost = poseCost(tg, X, Y, a, CA[ia], SA0[ia], sd, base, bc);
      if (!best || cost < bc) { bc = cost; best = { X: X, Y: Y, a: a, cost: cost, mx: PMX }; }
    }
  }
  /* Feinsuche um die beste grobe Stellung: das Raster ist grob (0,3 Handgrößen, 0,06 rad); weite Griffe auf schwarzen Tasten
     (z. B. Cis-Oktave mit Terz und Quinte) liegen oft zwischen den Rasterpunkten */
  if (full && best && best.mx > 0.05) {
    var Y00 = Y0s(sd);
    var ev2 = function (X, Y, a) {
      var base = 0.6 * (X - Xp) * (X - Xp) + 0.5 * (Y - Y00) * (Y - Y00) + KROT * a * a + (aPrev != null ? KA * (a - aPrev) * (a - aPrev) : 0);
      var cost = poseCost(tg, X, Y, a, Math.cos(a + HAND.a0), Math.sin(a + HAND.a0), sd, base, best.cost);
      return { X: X, Y: Y, a: a, cost: cost, mx: PMX };
    };
    var SX = [0.16, 0.08, 0.04], SY = [0.15, 0.07, 0.035], SA = [0.06, 0.03, 0.015];
    for (var rd = 0; rd < 3; rd++) {
      var moved = true, guard = 0;
      while (moved && guard++ < 6) {
        moved = false;
        [[SX[rd], 0, 0], [-SX[rd], 0, 0], [0, SY[rd] * HAND.s, 0], [0, -SY[rd] * HAND.s, 0], [0, 0, SA[rd]], [0, 0, -SA[rd]]].forEach(function (d) {
          var X = best.X + d[0], Y = best.Y + d[1], aa = clamp(best.a + d[2], -0.3, 0.3);
          if (Math.abs(X - Xp) > dxr + 0.3) return;
          var c = ev2(X, Y, aa); if (c.cost < best.cost - 1e-6) { best = c; moved = true; }
        });
      }
    }
  }
  return best;
}
function spring(o, k, target, w, dt) {          /* kritisch gedämpfte Feder: weich, ohne Überschwingen */
  var x = o[k], v = o[k + 'v'] || 0, f = 1 + 2 * dt * w, oo = w * w, hoo = dt * oo, hhoo = dt * hoo, det = 1 / (f + hhoo);
  o[k] = (f * x + dt * v + hhoo * target) * det; o[k + 'v'] = (v + hoo * (target - x)) * det;
}
var HPL = { sig: '', L: null, R: null };
var KROT = 12;   /* Kosten fürs Schiefhalten der Hand: lieber Finger spreizen als die ganze Hand drehen */
var KA = 8, WA = 16, WA2 = 40, GLF = 3;   /* GLF: Finger fürs Glissando */   /* Handneigung: Vorliebe, die jetzige zu behalten; Federstärke normal und bei Eile */
function keyU(p) { return wl[p] + (isBlack[p] ? 0.29 : 0.5); }
/* ---- Fingersatz nach den Regeln, die Klavierlehrer und Parncutt et al. (1997) beschreiben ----
   Spannen zwischen zwei Fingern (Halbtöne, rechte Hand, tieferer Finger zuerst):
   [kleinste machbare, kleinste bequeme, kleinste entspannte, größte entspannte, größte bequeme, größte machbare] */
var FSPAN = { '12': [-5, -3, 1, 5, 8, 10], '13': [-4, -2, 3, 7, 9, 11], '14': [-3, -1, 5, 9, 10, 12], '15': [-1, 1, 7, 10, 13, 15],
  '23': [1, 1, 1, 2, 3, 5], '24': [1, 1, 3, 4, 5, 7], '25': [2, 2, 5, 6, 8, 10], '34': [1, 1, 1, 2, 2, 4], '35': [1, 1, 3, 4, 5, 7], '45': [1, 1, 1, 2, 3, 5] };
/* Regelgewichte des Fingersatzes (aus dem Video eines echten Pianisten abgeglichen, siehe tests/) */
var FP = { same: 4, str: 3, rel1: 2, rel2: 1, imp: 0, impC: 14, oct: 1.5, octC: 5, ffp: 0, ffpC: 0.5, cross: 1.5, crossB: 0, t34: 1, bT1: 0, bT1c: 1, bT5: 1.5, bT5c: 0.5, weak: 0.35, rep: 5.25, rep2: 4, seqW: 3, rest: 0.25, keep: 0, fig: 2, vid: 50 };
/* 22.12. fs22 (gehört zur weichen Hand): drei Dinge, die eine Hand nicht so macht. Zwei lange Finger kreuzen sich nicht (kr: kleiner Finger auf den tieferen Nachbarn des Ringfingers),
   der Daumen geht bei einem Schritt oder Triller nicht auf Schwarz (dt), und hat die Hand Zeit, setzt sie lieber neu an, als sich zu verrenken (ruhe). */
var FS22 = { kr: 7, dt: 2.5, ruhe: 0.45, zw: 1, gl: 1, on: false };
function spanCost(fa, pa, fb, pb, side, seq, gap) {
  var neu = seq && FS22.on;
  if (fa === fb) return pa === pb ? FP.keep : (FP.same + Math.abs(pa - pb) * 0.6) * (neu ? 1 - (1 - FS22.ruhe) * clamp((gap - 0.35) / 0.25, 0, 1) : 1);   /* derselbe Finger auf anderem Ton: nur zum Umsetzen */
  var f1 = Math.min(fa, fb), f2 = Math.max(fa, fb), p1 = fa < fb ? pa : pb, p2 = fa < fb ? pb : pa;
  var d = (p2 - p1) * side, T0 = FSPAN['' + f1 + f2], c = 0, sw = seq ? FP.seqW : 0, T = [T0[0] - sw, T0[1] - sw, T0[2], T0[3], T0[4] + sw, T0[5] + sw];
  if (d < T[1]) c += FP.str * (T[1] - d); if (d > T[4]) c += FP.str * (d - T[4]);                         /* Dehnung */
  if (d < T[2]) c += (T[2] - d) * (f1 === 1 ? FP.rel1 : FP.rel2); if (d > T[3]) c += (d - T[3]) * (f1 === 1 ? FP.rel2 : FP.rel1);   /* zu eng / zu weit */
  if (d < T[0] || d > T[5]) c += seq ? FP.imp : FP.impC;                                                   /* geht nicht: Hand muss umsetzen */
  if (d >= 11 && !(f1 === 1 && f2 === 5)) c += seq ? FP.oct : FP.octC;                                       /* Oktave greift man mit Daumen und kleinem Finger */
  /* Fünf-Finger-Lage: benachbarte Tasten mit benachbarten Fingern (Abstand der Finger passt zum Abstand der Tasten) */
  if (d > 0) { var wd = Math.abs(keyU(p2) - keyU(p1)); c += Math.min(2, Math.abs((f2 - f1) - wd) * (seq ? FP.ffp : FP.ffpC)); }
  if (seq && f1 === 1 && d < 0) c += FP.cross + (isBlack[fa === 1 ? pb : pa] && !isBlack[fa === 1 ? pa : pb] ? FP.crossB : 0);   /* Daumen unter- oder übersetzen */
  if (neu && f1 > 1 && d < 0) c += FS22.kr;
  if (neu && Math.abs(pa - pb) <= 2 && (fa === 1 && isBlack[pa] && !isBlack[pb] || fb === 1 && isBlack[pb] && !isBlack[pa])) c += FS22.dt;
  if (neu && d > T0[3] && (f2 === 5 && f1 < 3)) c -= Math.min(d - T0[3], sw) * (f1 === 1 ? FP.rel2 : FP.rel1);   /* nacheinander darf die Hand auch weiter aufgehen (5 2 1 über eine Dezime) */
  if (seq && fa === 3 && fb === 4) c += FP.t34 + (!isBlack[pa] && isBlack[pb] ? 1 : 0);
  return c;
}
function fingerDP(ev, side) {
  if (FS22.neu) { ev.forEach(function (e) { e.gl = e.n.length === 1 && !!e.n[0].gl; }); return finger24(ev, side); }
  /* Kandidaten je Ereignis: Finger in Tonhöhen-Reihenfolge (rechts: tief = Daumen, links: tief = kleiner Finger) */
  var combos = {};
  function combs(n) { if (combos[n]) return combos[n]; var r = []; (function rec(s, k, acc) { if (acc.length === n) { r.push(acc.slice()); return; } for (var f = s; f <= 5; f++) { acc.push(f); rec(f + 1, k, acc); acc.pop(); } })(1, n, []); return (combos[n] = r); }
  ev.forEach(function (e) { e.gl = e.n.length === 1 && !!e.n[0].gl; });
  var st = ev.map(function (e) {
    var ps = e.n.slice().sort(function (x, y) { return (x.p - y.p) * side; });
    if (e.gl) return { e: e, ps: ps, cand: [{ fs: [GLF], c: 0 }] };
    var m = Math.min(ps.length, 5), cand = combs(m).map(function (c) {
      var fs = [], cost = 0;
      ps.forEach(function (n, i) { fs.push(c[Math.min(i, m - 1)]); });
      for (var i = 0; i < m; i++) {
        var p = ps[i].p, f = c[i];
        if (isBlack[p] && f === 1) cost += m > 1 ? FP.bT1c : FP.bT1;          /* Daumen möglichst nicht auf Schwarz (außer Akkord/Oktave) */
        if (isBlack[p] && f === 5) cost += m > 1 ? FP.bT5c : FP.bT5;
        if (f >= 4 && m === 1) cost += FP.weak;
        if (ps[i].fv && ps[i].fv !== f) cost += FP.vid; if (ps[i].fw && ps[i].fw !== f) cost += 1e4;                 /* Vorlage vom echten Pianisten (aus dem Video erkannt) */                           /* schwächere Finger etwas seltener */
        for (var j = i + 1; j < m; j++) cost += spanCost(f, p, c[j], ps[j].p, side, false);
      }
      return { fs: fs, c: cost };
    });
    return { e: e, ps: ps, cand: cand };
  });
  /* Viterbi über die Ereignisse: Übergänge nach den Spannen-Regeln */
  var prev = null;
  st.forEach(function (s, k) {
    s.best = s.cand.map(function (cd) {
      if (!prev) return { v: cd.c, from: -1 };
      var gap = s.e.s - prev.e.s, endPrev = Math.max.apply(null, prev.ps.map(function (n) { return n.e; })), rest = s.e.s - endPrev;
      var w = rest > 0.35 || gap > 0.9 ? FP.rest : 1;   /* nach einer Pause darf die Hand frei umsetzen */
      var bi = -1, bv = 1e18;
      prev.cand.forEach(function (pc, pi) {
        /* jeder neue Ton wird am nächstgelegenen Ton davor gemessen (so zählt im Akkord der passende Finger) */
        var t = 0;
        s.ps.forEach(function (nb, j) { var bj = 0, bd = 1e9; prev.ps.forEach(function (na, q) { var dd = Math.abs(na.p - nb.p); if (dd < bd) { bd = dd; bj = q; } }); t += spanCost(pc.fs[bj], prev.ps[bj].p, cd.fs[j], nb.p, side, true, gap); });
        /* derselbe Finger gleich danach auf einer anderen Taste: bei schnellem Spiel macht das kein Pianist */
        if (gap < 0.4) s.ps.forEach(function (nb, j) { prev.ps.forEach(function (na, q) { if (pc.fs[q] === cd.fs[j] && na.p !== nb.p) t += gap < 0.2 ? FP.rep : FP.rep2; }); });
        /* fs22: auch der vorletzte Ton zählt. Derselbe Finger auf einer entfernten Taste heißt Hüpfen, derselbe Ton mit anderem Finger heißt Umgreifen */
        var vor = FS22.on && k > 1 && s.e.s - st[k - 2].e.s < 0.8 ? st[k - 2] : null, vc = vor && vor.cand[prev.best[pi].from];
        if (vc) s.ps.forEach(function (nb, j) { vor.ps.forEach(function (na, q) { if (vc.fs[q] === cd.fs[j]) t += FS22.zw * Math.max(0, Math.abs(na.p - nb.p) - 2); else if (na.p === nb.p) t += FS22.gl; }); });
        t /= s.ps.length;
        var v = prev.best[pi].v + t * w;
        if (v < bv) { bv = v; bi = pi; }
      });
      return { v: bv + cd.c, from: bi };
    });
    prev = s;
  });
  if (!st.length) return;
  var last = st[st.length - 1], bi = 0;
  last.best.forEach(function (b, i) { if (b.v < last.best[bi].v) bi = i; });
  for (var k = st.length - 1; k >= 0; k--) {
    var s = st[k], cd = s.cand[bi];
    s.ps.forEach(function (n, i) { n.hf = cd.fs[i]; });
    bi = s.best[bi].from;
  }
  /* Wiederkehrende Figur (z. B. G-D-G-D im Bass): derselbe Ton bekommt immer denselben Finger, wie es ein Mensch übt.
     Nur wenn der Ton in kurzer Zeit oft vorkommt und der Finger im Anschlag frei ist und die Reihenfolge stimmt. */
  for (var pass = 0; pass < FP.fig; pass++) st.forEach(function (s, k) {
    if (s.ps.length > 1) return;   /* Griffe (Oktaven, Akkorde) behalten ihren Fingersatz */
    s.ps.forEach(function (n, i) {
      if (n.fv || n.fw) return;            /* Finger vom echten Pianisten bleibt */
      var cnt = {}, tot = 0;
      for (var q = k - 8; q <= k + 8; q++) { var o = st[q]; if (!o || Math.abs(o.e.s - s.e.s) > 1.6) continue; o.ps.forEach(function (m) { if (m.p === n.p && m.hf) { cnt[m.hf] = (cnt[m.hf] || 0) + 1; tot++; } }); }
      if (tot < 3) return;
      var bf = n.hf; Object.keys(cnt).forEach(function (f) { if (cnt[f] > cnt[bf] || !cnt[bf]) bf = +f; });
      if (bf === n.hf || cnt[bf] < tot * 0.5) return;
      if (FS22.on) {   /* nur tauschen, wenn es zu den Nachbarn mindestens so gut passt */
        var um = function (f) { var c = 0; [k - 1, k + 1].forEach(function (q) { var o = st[q]; if (!o || Math.abs(o.e.s - s.e.s) > 0.8) return; o.ps.forEach(function (m) { c += q < k ? spanCost(m.hf, m.p, f, n.p, side, true, s.e.s - o.e.s) : spanCost(f, n.p, m.hf, m.p, side, true, o.e.s - s.e.s); }); }); return c; };
        if (um(bf) > um(n.hf)) return;
      }
      if (s.ps.some(function (m, j) { return j !== i && (m.hf === bf || (j < i ? m.hf >= bf : m.hf <= bf)); })) return;
      n.hf = bf;
    });
  });
}
/* ---- 24.12. fs24: Fingersatz neu, gegen Lehrbuch und Notenausgaben abgeglichen (tests/fingersatz) ----
   Anlass (Marvin 24.12. 19:36 Berlin): „die hand und fingerhaltung usw prüfen“. Die Rechnung oben sah immer nur auf den Ton davor. Sie griff C-Dur links, a-Moll und den Anfang von
   Für Elise anders als jede Klavierschule. Hier zählen immer drei Anschläge zusammen (Lage der Hand), noch liegende Töne halten ihren Finger fest,
   und der Daumen geht beim Untersetzen nicht auf Schwarz. Werte F24 mit tests/fingersatz/abgleich.js gesucht. */
/* Spannen wie oben, aber „entspannt“ nach Lehrbuch: ab der Quinte nimmt man außen den fünften Finger, der dritte reicht bis zur Quarte */
var SPAN24 = Object.assign({}, FSPAN, { '12': [-5, -3, 1, 5, 8, 10], '13': [-4, -2, 3, 5, 8, 11], '14': [-3, -1, 4, 7, 9, 12], '24': [1, 1, 3, 5, 6, 7], '25': [2, 2, 4, 8, 9, 10], '34': [1, 1, 1, 2, 3, 4], '45': [1, 1, 1, 2, 4, 5] });
var SP24 = []; Object.keys(SPAN24).forEach(function (k) { SP24[+k] = SPAN24[k]; });
var F24 = { eng: 1.51, weit: 0.58, zwang: 0.49, unter: 3.78, uebS: 3.19, kreuz: 20, gleich: 14, wdh: 5, dS: 4.09, kS: 4.99, dSg: 0.32, kSg: 1.04, schwach: 0.47, lage: 0.48, huepf: 4.19, um: 2, halt: 15.19, vier: 0.69, frei: 0.3, dreh: 4.88, gE: 0.73, gW: 0.74, gW2: 0.74, lE: 1.55, lW: 1.82, weich: 0.03, u4: 1.41, quart: 1.19, drei5: 0.73, lageE: 0.73, lageW: 0.39, form: 2.8, form2: 0.46, figur: 2, ruhU: 0.8, chrom: 10.69, terz: 0.8, griffS: 0.39, weg: 0.5, los: 0.25 };
function f24Griff(fa, pa, fb, pb, side) {   /* zwei Töne zugleich: tieferer Finger zuerst */
  var T = SP24[fa * 10 + fb], d = (pb - pa) * side, c = 0;
  if (d < T[2]) c += (T[2] - d) * F24.gE; if (d > T[3]) c += (d - T[3]) * (fa === 1 ? F24.gW : F24.gW2);
  if (d >= 5 && fa === 1 && fb < 5) c += F24.drei5;                              /* ab der Quarte lieber mit dem kleinen Finger außen */
  if (d < T[1]) c += 2 * (T[1] - d); if (d > T[4]) c += 3 * (d - T[4]); if (d > T[5]) c += 8;
  if (d >= 11 && !(fa === 1 && fb === 5)) c += 5; if (fa === 1 && fb === 2 && d >= 3) c += F24.terz;
  return c;
}
var F24X = [0, 0, 1.15, 2.05, 2.95, 4];   /* wo die Finger in Ruhe liegen, in weißen Tasten ab dem Daumen */
function f24Weg1(fa, pa, fb, pb, side, gap) {   /* Weg der ganzen Hand zwischen zwei Anschlägen, je schneller desto teurer. Eine Taste Spielraum gleichen die Finger aus */
  var d = Math.abs((keyU(pb) - keyU(pa)) * side - F24X[fb] + F24X[fa]) - 1; return d <= 0 ? 0 : F24.weg * Math.min(14, d * Math.min(3, 0.25 / Math.max(0.06, gap)));
}
function f24Folge(fa, pa, fb, pb, side, eil, los) {   /* zwei Töne nacheinander. eil 0 (Zeit genug) bis 1 (schnell). los: der erste Ton ist schon losgelassen (27.12., Runde 6) */
  var W = F24; if (fa === fb) return pa === pb ? 0 : W.gleich * (0.35 + 0.65 * eil) * (los ? W.los : 1) + 0.25 * Math.abs(pa - pb);
  if (pa === pb) return W.wdh;
  var auf = fa < fb, f1 = auf ? fa : fb, f2 = auf ? fb : fa, d = (auf ? pb - pa : pa - pb) * side, T = SP24[f1 * 10 + f2], c = 0;
  if (d < 0) {
    if (f1 !== 1) return W.kreuz + 0.5 * -d;                                   /* lange Finger kreuzen sich nicht */
    c = W.unter * (1 + W.ruhU * (1 - eil)) + (f2 === 4 ? W.u4 : 0) + (d < -2 ? (-2 - d) * W.quart * 0.3 : 0) + (d < -4 ? (-4 - d) * W.quart : 0) + (f2 === 5 ? 5 : 0);           /* Daumen unter- oder übersetzen, höchstens eine kleine Terz */
    if (isBlack[auf ? pa : pb]) c += W.uebS;                                    /* dabei nie auf Schwarz landen */
    return c;
  }
  if (d < T[2]) c += (T[2] - d) * W.eng * (f1 === 1 ? W.lE : 1); if (d > T[3]) c += (d - T[3]) * W.weit * (f1 === 1 ? W.lW : 1);
  if (d > T[4]) c += W.zwang * (d - T[4]) * (0.3 + 0.7 * eil);
  if (f1 >= 3 && f2 >= 4 && !isBlack[auf ? pa : pb] === false && !isBlack[auf ? pb : pa]) c += W.vier;   /* 3 auf Schwarz neben 4 auf Weiß */
  return c;
}
function f24Mitte(a, b) { return b < 2.5 ? 4 : b < 4.5 || a > b ? 3 : 2; }   /* Griff mit Daumen und kleinem Finger außen: mittlerer Finger nach den Abständen (Halbtöne) zum Daumen und zum kleinen Finger */
function f24Form(q, ps, side) {   /* Schulgriffe für drei und vier Töne ab der Quinte: 1 3 5, 1 2 5, 1 4 5, 1 2 3 5, 1 2 4 5 */
  var m = ps.length, D = ps.map(function (n) { return (n.p - ps[0].p) * side; }), w = D[m - 1]; if (m < 3 || m > 4 || w < 6 || w > 12) return 0;
  var c = (q[0] !== 1 ? 1 : 0) + (q[m - 1] !== 5 ? 1 : 0); if (m === 3) return c + (q[1] !== f24Mitte(D[1], w - D[1]) ? 1 : 0);
  return c + (q[1] !== 2 ? 1 : 0) + (q[2] !== (w - D[2] < 2.5 ? 4 : 3) ? 1 : 0);
}
function f24Drei(fa, pa, fb, pb, fc, pc, side, eil) {   /* Lage der Hand über drei Anschläge */
  var W = F24, c = 0;
  var chr = Math.abs(pb - pa) === 1 && pc - pb === pb - pa; if (chr) c += (isBlack[pb] ? fb !== 3 : fb > 2) ? W.chrom : 0;   /* chromatisch: Schwarz mit dem dritten Finger, 1 3 1 3 ist hier kein Hüpfen */
  if (fa === fc && chr && fa !== fb) return c * eil;
  if (fa === fc) { if (pa !== pc) c += W.huepf * Math.min(4, 0.5 + Math.abs(pa - pc) * 0.25) * eil; else c = 0; return c; }
  if (pa === pc) return W.um;                                                   /* derselbe Ton mit anderem Finger */
  var auf = fa < fc, f1 = auf ? fa : fc, f2 = auf ? fc : fa, d = (auf ? pc - pa : pa - pc) * side, T = SP24[f1 * 10 + f2];
  if (d > 0 && d < T[2]) c += W.lageE * (T[2] - d); if (d > T[3]) c += W.lageW * (d - T[3]);
  if (d < T[1]) c += W.lage * Math.min(4, (T[1] - d) * W.weich); else if (d > T[4]) c += W.lage * Math.min(4, (d - T[4]) * W.weich);
  /* gebrochener Dreiklang: dieselben Finger wie im Griff */
  var a = pa * side, b = pb * side, e = pc * side, F0 = fa, F1 = fb, F2 = fc, x; if (a > b) { x = a; a = b; b = x; x = F0; F0 = F1; F1 = x; } if (b > e) { x = b; b = e; e = x; x = F1; F1 = F2; F2 = x; } if (a > b) { x = a; a = b; b = x; x = F0; F0 = F1; F1 = x; }
  var w = e - a, h1 = b - a;   /* F0 daumenseitig, F2 außen */
  if (w >= 6 && w <= 12 && h1 > 1 && w - h1 > 1) {
    if (F0 === 1 && F2 === 5) c += (F1 === f24Mitte(h1, w - h1) ? 0 : W.form2) - (fc === 1 && isBlack[pc] ? W.dS : 0);   /* im Griff darf der Daumen auf Schwarz */
    else if (F0 === 1 && F1 < F2 && F1 > 1) c += W.form2 * 0.7;
    else c += W.form2 * 0.5 * ((F0 !== 1 ? 1 : 0) + (F2 !== 5 ? 1 : 0));
  }
  if ((pb - pa) * (pc - pb) > 0 && (fb - fa) * (fc - fb) < 0 && fb !== 1) c += W.dreh * (fa === 1 && fc === 1 ? 2 : 1);
  return c * eil;
}
/* ---- 26.12. Schule: erkannte Tonleitern, chromatische Läufe und Dreiklang-Arpeggien bekommen den Fingersatz der Klavierschulen.
   Anlass (Marvin 26.12. 20:33 Berlin): „so wie ein Klavierlehrer es einem beibringen würde“. Regeln und Quellen: tests/fingersatz/REGELN.md, Prüfung: tests/fingersatz/schule.js.
   dur und moll: Finger je Stufe 1 bis 7 für rechts und links, nach Grundton C bis H. Die Wertesuche (abgleich.js) kennt diese Tabellen nicht. ---- */
var SCHULE = { an: true, k: 40, min: 7, minA: 5, gap: 0.75, minL: 7, lk: 0.5,
  dur: ['1231234 1432132', '2312341 3214321', '1231234 1432132', '3123412 3214321', '1231234 1432132', '1234123 1432132', '2341231 4321321', '1231234 1432132', '3412312 3214321', '1231234 1432132', '4123123 3214321', '1231234 1321432'],
  moll: ['1231234 1432132', '3412312 3214321', '1231234 1432132', '3123412 2143213', '1231234 1432132', '1234123 1432132', '3412312 4321321', '1231234 1432132', '3412312 3214321', '1231234 1432132', '4123123 2132143', '1231234 1321432'],
  /* 26.12. Runde 4 (Fund des Prüfers): melodisch aufwärts (erhöhte 6. Stufe) greift rechts ab Cis und Fis anders als harmonisch, natürlich (tiefe 7. Stufe) links ab Gis, sonst läge der Daumen auf Ais, Dis oder Fis. Quellen: tests/fingersatz/REGELN.md F5a bis F5c */
  mel: { 1: '2312341 3214321', 6: '2312341 4321321' }, nat: { 8: '3412312 3213214' },
  dS: [0, -1, 1, -1, 2, 3, -1, 4, -1, 5, -1, 6], mS: [0, -1, 1, 2, -1, 3, -1, 4, 5, 5, 6, 6] };
function f24Leiter(p, r, side) {   /* p: Töne eines Laufs in eine Richtung r. Rückgabe: Finger je Ton oder null */
  var m = p.length, k, t, F = [], chrom = true, best = null;
  for (k = 1; k < m; k++) if (Math.abs(p[k] - p[k - 1]) !== 1) chrom = false;
  if (chrom) {   /* chromatisch: Schwarz mit 3, Weiß mit dem Daumen, bei zwei weißen Tasten nebeneinander nimmt die äußere den zweiten Finger */
    for (k = 0; k < m; k++) { var q = p[k], nb = q - side; F.push(isBlack[q] ? 3 : !isBlack[nb] && (p[k - 1] === nb || p[k + 1] === nb) ? 2 : 1); }
    return F;
  }
  if (m < SCHULE.min) return null;
  for (t = 0; t < 12; t++) for (var mo = 0; mo < 2; mo++) {
    var G = mo ? SCHULE.mS : SCHULE.dS, ok = true, lt = false, h6 = false, t7 = false, dg = [];
    for (k = 0; k < m && ok; k++) { var o = ((p[k] - t) % 12 + 12) % 12, g = G[o]; if (g < 0 || (k && ((g - dg[k - 1]) * r + 7) % 7 !== 1)) ok = false; dg.push(g); if (mo && o === 11) lt = true; if (mo && o === 9) h6 = true; if (mo && o === 10) t7 = true; }
    if (!ok) continue;
    var ext = (p[0] - t) % 12 === 0 || (p[m - 1] - t) % 12 === 0, w = mo ? (lt ? 4 : ext ? 2 : 0) : ext ? 3 : 1;   /* Moll mit Leitton, sonst die Tonart, deren Grundton am Rand des Laufs liegt */
    if (!best || w > best.w) best = { w: w, t: t, mo: mo, dg: dg, h6: h6, t7: t7 };
  }
  if (!best) return null;
  /* harte Regel: im Lauf nie der Daumen auf Schwarz, solange der Lauf eine weiße Taste hat. Erst die Tabelle der gespielten Moll-Form, dann die anderen. Passt keine, rechnet die Wertesuche */
  var T = best.mo ? [best.t7 && SCHULE.nat[best.t], best.h6 && SCHULE.mel[best.t], SCHULE.moll[best.t], SCHULE.mel[best.t], SCHULE.nat[best.t]] : [SCHULE.dur[best.t]], ws = false, c, tab; F = null;
  for (k = 0; k < m; k++) if (!isBlack[p[k]]) ws = true;
  for (c = 0; c < T.length && !F; c++) { if (!T[c]) continue; tab = T[c].split(' ')[side > 0 ? 0 : 1]; F = [];
    for (k = 0; k < m; k++) { F.push(+tab[best.dg[k]]); if (ws && F[k] === 1 && isBlack[p[k]]) { F = null; break; } } }
  if (!F) return null;
  var e = r * side > 0 ? m - 1 : 0, s = e ? -1 : 1, t = e;   /* Ende auf der Seite des kleinen Fingers: reichen die Finger bis zum letzten Ton, wird nicht mehr untergesetzt (C-Dur endet 1 2 3 4 5) */
  while (F[t] !== 1 && t !== (e ? 0 : m - 1)) t += s;
  var L = Math.abs(e - t) + 1, f = F[t + s]; if (F[t] === 1 && f >= 3 && f + L <= 5 && !(f + L === 5 && isBlack[p[e]])) for (k = 0; k < L; k++) F[t - s * k] = f + 1 + k;
  return F;
}
function f24Arp(p, r, side) {   /* gebrochener Dur- oder Moll-Dreiklang über mehr als eine Oktave */
  var m = p.length, k, pcs = [], F = [], pc = function (q) { return (q % 12 + 12) % 12; };
  for (k = 0; k < m; k++) if (pcs.indexOf(pc(p[k])) < 0) pcs.push(pc(p[k]));
  if (pcs.length !== 3) return null;
  pcs.sort(function (x, y) { return x - y; });
  var iv = '' + (pcs[1] - pcs[0]) + (pcs[2] - pcs[1]) + (12 - pcs[2] + pcs[0]); if ('435435'.indexOf(iv) < 0 && '345345'.indexOf(iv) < 0) return null;
  function nx(q) { do { q += side; } while (pcs.indexOf(pc(q)) < 0); return q; }
  var T = Math.min(p[0], p[m - 1]);   /* Daumen auf dem tiefsten Ton. Ist der schwarz, auf der ersten weißen Taste des Dreiklangs dahinter */
  if (isBlack[pc(T)] && !pcs.every(function (x) { return isBlack[x]; })) { do { T = nx(T); } while (isBlack[pc(T)]); }
  var n1 = nx(T), n2 = nx(n1), ia = Math.abs(n2 - n1), gp = 12 - Math.abs(n2 - T), x = ia >= 5 ? 4 : gp >= 5 ? 3 : gp === 4 && isBlack[pc(n2)] ? 3 : 4;
  for (k = 0; k < m; k++) { var c = pc(p[k]); F.push(c === pc(T) ? 1 : c === pc(n1) ? 2 : x); }
  var e = r * side > 0 ? m - 1 : 0, d = e ? 0 : m - 1; if (F[e] === 1) F[e] = 5; if (F[d] === x) F[d] = 2;
  return F;
}
function f24Schule(st, side) {
  var n = st.length, i = 0, j, k, F, P = function (k) { return st[k].ps[0].p; }, ein = function (k) { var s = st[k]; return s && s.ps.length === 1 && !s.gl && !s.ps[0].fv; };
  function lauf(i, r, lo, hi) { var j = i, d; while (ein(j + 1) && (d = (P(j + 1) - P(j)) * r) >= lo && d <= hi && st[j + 1].s - st[j].s < SCHULE.gap) j++; return j; }
  function toene(i, j) { var a = []; for (var k = i; k <= j; k++) a.push(P(k)); return a; }
  while (i < n - 1) {
    if (!ein(i) || !ein(i + 1) || P(i + 1) === P(i)) { i++; continue; }
    var r = P(i + 1) > P(i) ? 1 : -1; F = null;
    j = lauf(i, r, 1, 3); if (j - i >= 4) F = f24Leiter(toene(i, j), r, side);
    if (!F) { j = lauf(i, r, 3, 5); if (j - i + 1 >= SCHULE.minA) F = f24Arp(toene(i, j), r, side); }
    if (F) { for (k = i; k <= j; k++) st[k].sf = F[k - i]; i = j; } else i++;
  }
  /* 27.12. (Runde 6): Fünf-Finger-Lage. Eine gebundene Folge einzelner Töne, die genau fünf weiße Tasten nebeneinander braucht (Für Elise: E Dis E Dis E H D C A),
     spielt die Schule in einer Lage: jeder Finger hat seine Taste, die schwarze nimmt der Finger der weißen darunter. Weich (SCHULE.lk je Ton), damit der Zusammenhang
     davor und danach weiter mitreden kann. Nicht, wenn dabei Daumen oder kleiner Finger auf Schwarz kämen, und nicht in erkannten Leitern und Dreiklängen. */
  var wt = function (q) { return Math.floor(q / 12) * 7 + [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6][q % 12]; };
  for (i = 0; i < n; i = j + 1) {
    j = i; if (!ein(i)) continue;
    while (ein(j + 1) && st[j + 1].s - st[j].s < SCHULE.gap && st[j + 1].s - st[j].ps[0].e < 0.12) j++;
    if (j - i + 1 < SCHULE.minL) continue;
    var lo = 1e9, hi = -1e9, gut = true; for (k = i; k <= j; k++) { var u = wt(P(k)); if (u < lo) lo = u; if (u > hi) hi = u; if (st[k].sf) gut = false; }
    if (!gut || hi - lo !== 4) continue;
    for (k = i; k <= j; k++) { u = wt(P(k)) - lo; if (isBlack[P(k)] && (u === 0 || u === 4)) gut = false; }
    if (gut) for (k = i; k <= j; k++) st[k].lf = side > 0 ? wt(P(k)) - lo + 1 : 5 - (wt(P(k)) - lo);
  }
  st.forEach(function (s) { if (s.sf) s.K.forEach(function (g) { if (g.f[0] !== s.sf) g.c += SCHULE.k; }); else if (s.lf) s.K.forEach(function (g) { if (g.f[0] !== s.lf) g.c += SCHULE.lk; }); });
}
/* ---- 26.12. Runde 4 (Fund K7, Für Elise begann 3 2 3 2 3 1 und kam später als 5 4 5 4 5 2): Dieselbe Tonfolge (gleiche Tasten, gleicher Rhythmus, gleiche gehaltene Töne, mindestens 5 Anschläge)
   bekommt überall im Stück denselben Fingersatz. Gleiche Stellen werden zu Gruppen verbunden, jede Stelle stimmt mit ihrem Fingersatz aus dem zweiten Durchgang ab.
   Der bessere gewinnt: der, den die Wertesuche öfter wählt, und bei Gleichstand der von Stellen mit Vorlauf (dem Stückanfang und dem Einsatz nach einer Pause fehlt der Blick zurück).
   Abweichen kostet danach fest Punkte (FIGUR5.fest), ein dritter Durchgang rechnet neu. Die Strafe ist mit Absicht begrenzt: Wo derselbe Fingersatz an einer Stelle einen weiten Griff,
   einen doppelten Finger oder eine Kreuzung erzwänge, bleibt die Stelle anders (gemessen: bei 1000 Punkten 13 statt 20 Abweichungen, aber ein weiter Griff und eine Kreuzung mehr).
   Versucht und verworfen: den Gewinner nach den Kosten über alle Stellen wählen (33 statt 20 Abweichungen, Gegenprobe echt.js 97,0 auf 96,3 %).
   Preis: die Hand wandert etwas mehr (weg.js 0,795 auf 0,837). Prüfung: tests/fingersatz/stuecke.js figurAnders. Im Test schaltet FIGUR5=0 ab, in der App FIGUR5.an = false.
   27.12. (Runde 6): verfeinert, siehe unten in f24Gleich. hart: Strafe, wenn der dritte Durchgang einen Daumen neu auf Schwarz in einen Lauf brächte. wegV: Einspruch, wenn die
   Hand mit dem Fingersatz der Mehrheit je Stelle um mehr als so viel weiter wanderte als mit den eigenen. guete: dann gilt der Fingersatz mit dem kürzesten Handweg (wegT: Mindestabstand).
   Gemessen (wegV 2,2 bis 2,8 fast gleich, darunter mehr Fingerwechsel, darüber mehr Handweg): Daumen auf Schwarz neben Weiß 10 auf 7, weg.js 0,828 auf 0,796, figurAnders 20 auf 24, wechsel 131 auf 148.
   2,6 statt 2,5: Bei 2,5 lag Für Elise (C H A nach dem tiefen E) genau auf der Grenze und bekam 4 2 1, gemischt aus 4 3 2 und 3 2 1. ---- */
var FIGUR5 = { an: true, vor: 0.5, fest: 8, wegT: 0.05, wegV: 2.6, guete: true, hart: 20 };
function f24Gleich(st, side) {
  var n = st.length, U = [], T = [], I = [], B = {}, k, d, any = false;
  if (n < 10) return false;
  function find(x) { while (U[x] !== x) x = U[x] = U[U[x]]; return x; }
  /* zur Stelle gehört auch, was die Hand dabei noch hält (Melodieton über einer Begleitfigur): sonst bekäme die Figur mit und ohne gehaltenen Ton denselben Finger */
  function liegt(k) { var a = [], i, t = st[k].s + 0.05; for (i = Math.max(0, k - 8); i < k; i++) st[i].ps.forEach(function (q) { if (q.e > t) a.push(q.p); }); return a.length ? '_' + a.sort().join('_') : ''; }
  for (k = 0; k < n; k++) { U.push(k); T.push(st[k].ps.map(function (q) { return q.p; }).join('+') + liegt(k)); if (k) I.push(Math.round(Math.log(Math.max(st[k].s - st[k - 1].s, 0.02)) * 5)); }
  for (k = 0; k + 4 < n; k++) {
    var key = '', ok = true; for (d = 0; d < 5; d++) { if (st[k + d].gl || (d && T[k + d] === T[k + d - 1])) ok = false; key += T[k + d] + (d < 4 ? '~' + I[k + d] + '~' : ''); }   /* reine Tonwiederholung bleibt frei: dort wechselt der Finger mit Absicht */
    if (!ok) continue; if (B[key] == null) B[key] = k; else if (k - B[key] >= 5) { for (d = 0; d < 5; d++) U[find(k + d)] = find(B[key] + d); any = true; }
  }
  if (!any) return false;
  var C = {}, r, f, w, q, ch = false;
  for (k = 0; k < n; k++) { r = find(k); q = C[r] || (C[r] = { m: 0, v: {} }); f = st[k].ps.map(function (x) { return x.hf; }).join('');
    w = 1 + (k && st[k].s - st[k - 1].s < 0.6 ? FIGUR5.vor : 0); q.m++; q.v[f] = (q.v[f] || 0) + w; q.l = f; }
  /* 27.12. (Runde 6): Gewinner nach Güte, nicht nach Mehrheit. Die Mehrheit setzte im Bergkönig rechts (f cis f) den Daumen an vier statt einer Stelle auf Cis und
     ließ die Hand weiter wandern (weg.js 0,795 auf 0,837). Jetzt zählt je Gruppe zuerst die harte Regel (kein Daumen auf Schwarz neben Weiß im Lauf, gezählt wie in
     tests/fingersatz/schule.js), dann die Mehrheit wie bisher. Wanderte die Hand mit dem Fingersatz der Mehrheit aber deutlich weiter als mit den eigenen Fingersätzen
     der Stellen (Handweg zu den Nachbarn, gemessen wie tests/fingersatz/weg.js, Schwelle FIGUR5.wegV je Stelle), gilt der Fingersatz mit dem kürzesten Handweg,
     und hilft auch der nicht, bleibt die Gruppe ohne Vorgabe. */
  var cur = function (j) { return st[j].ps.map(function (x) { return x.hf; }).join(''); };
  var pos = function (j, f) { var s = st[j], a = 0, i; for (i = 0; i < s.ps.length; i++) a += keyU(s.ps[i].p) - side * F24X[+f.charAt(i) || 3]; return a / s.ps.length; };
  var weg = function (j, f) { var c = 0, a = pos(j, f); [j - 1, j + 1].forEach(function (i) { var o = st[i]; if (!o) return; c += Math.max(0, Math.min(40, Math.abs(pos(i, cur(i)) - a) / Math.max(0.08, Math.abs(o.s - st[j].s))) - 5); }); return c; };
  var hart = function (j, f) { var s = st[j], o = st[j - 1], y = st[j + 1]; if (f !== '1' || !isBlack[s.ps[0].p] || !o || !y || o.ps.length !== 1 || y.ps.length !== 1) return 0;
    var d1 = Math.abs(s.ps[0].p - o.ps[0].p), d2 = Math.abs(y.ps[0].p - s.ps[0].p); return d1 >= 1 && d1 <= 4 && d2 >= 1 && d2 <= 4 && s.s - o.s < 0.5 && y.s - s.s < 0.5 && (!isBlack[o.ps[0].p] || !isBlack[y.ps[0].p]) ? 1 : 0; };
  var x; for (k = 0; k < n; k++) { q = C[find(k)]; if (q.m < 2 || Object.keys(q.v).length < 2) continue; if (!q.g) { q.g = {}; q.w0 = 0; } q.w0 += weg(k, cur(k)); for (x in q.v) { r = q.g[x] || (q.g[x] = { h: 0, w: 0 }); r.h += hart(k, x); r.w += weg(k, x); } }
  for (k = 0; k < n; k++) { q = C[find(k)];
    if (st[k].ps.length === 1 && st[k].ps[0].hf !== 1 && hart(k, '1')) st[k].K.forEach(function (g) { if (g.f[0] === 1) g.c += FIGUR5.hart; });   /* der neue Durchgang bringt keinen Daumen auf Schwarz neu in einen Lauf */
    if (q.m < 2 || Object.keys(q.v).length < 2) continue;
    if (q.b == null) { var b = q.l; for (x in q.v) if (q.v[x] > q.v[b]) b = x;   /* b: Mehrheit */
      for (x in q.v) if (q.g[x].h < q.g[b].h) b = x;
      if (q.g[b].w > q.w0 + FIGUR5.wegV * q.m && FIGUR5.guete) for (x in q.v) if (q.g[x].h === q.g[b].h && q.g[x].w < q.g[b].w - FIGUR5.wegT * q.m) b = x;   /* die Mehrheit ließe die Hand weiter wandern: dann der Fingersatz mit dem kürzesten Handweg */
      q.b = q.g[b].w > q.w0 + FIGUR5.wegV * q.m ? '' : b; }   /* '' = Einspruch: vereinheitlicht wanderte die Hand an diesen Stellen weiter als mit den eigenen Fingersätzen */
    if (!q.b) continue; ch = true;
    st[k].K.forEach(function (g) { if (g.f.join('') !== q.b) g.c += FIGUR5.fest; }); }
  return ch;
}
function finger24(ev, side) {
  /* zwei Durchgänge: der zweite kennt die Figuren des Stücks und greift dieselbe Figur (auch eine Oktave höher) immer gleich, wie es ein Mensch übt */
  var G = {}, M = f24Weg(ev, side, null, G); if (M && F24.figur) f24Weg(ev, side, M, G);   /* G: Griffe und Übergänge des ersten Durchgangs, der zweite rechnet sie nicht noch einmal */
  if (M && FIGUR5.an && f24Gleich(G.st, side)) f24Weg(ev, side, {}, G);   /* dritter Durchgang nur, wenn gleiche Stellen verschieden gegriffen sind */
  if (G.st && ev.some(function (e) { return e.n.some(function (n) { return n.fw; }); })) { window.KTFinger.eng(G.st); f24Weg(ev, side, null, G); }   /* 30.12. selbst gewählte Finger (ktfinger.js) */
}
function f24Weg(ev, side, FM, G) {
  var W = F24, KB = {}, st = G.st || [], k, i, j;
  function komb(m) { if (KB[m]) return KB[m]; var r = []; (function rec(s, a) { if (a.length === m) { r.push(a.slice()); return; } for (var f = s; f <= 5; f++) { a.push(f); rec(f + 1, a); a.pop(); } })(1, []); return (KB[m] = r); }
  if (!G.st) ev.forEach(function (e) {
    var ps = e.n.slice().sort(function (x, y) { return (x.p - y.p) * side; }), m = Math.min(ps.length, 5), gl = ps.length === 1 && !!ps[0].gl;
    var K = gl ? [{ f: [GLF], c: 0 }] : komb(m).map(function (q) {
      var c = 0, f = ps.map(function (n, z) { return q[Math.min(z, m - 1)]; });
      for (var a = 0; a < m; a++) {
        var p = ps[a].p; if (isBlack[p] && q[a] === 1) c += m > 1 ? W.dSg : W.dS; if (isBlack[p] && q[a] === 5) c += m > 1 ? W.kSg : W.kS;
        if (m === 1 && q[a] > 3) c += W.schwach * (q[a] - 3); if (ps[a].fv && ps[a].fv !== q[a]) c += FP.vid;
        for (var b = a + 1; b < m; b++) c += f24Griff(q[a], p, q[b], ps[b].p, side) / Math.max(1, m - 1);
      }
      if (m > 2) c += W.form * f24Form(q, ps, side);
      return { f: f, c: c, b: c };
    });
    st.push({ s: e.s, ps: ps, K: K, gl: gl });
  });
  if (!st.length) return null; if (!G.st && SCHULE.an) f24Schule(st, side); G.st = st;
  function key(k) { var b = st[k].ps, u = b[0].p, t = function (q) { return q ? q.ps.map(function (n) { return n.p - u; }).join() : '-'; }; return u % 12 + '|' + t(st[k - 1]) + '|' + t(st[k]) + '|' + t(st[k + 1]); }
  if (FM) st.forEach(function (s, k) { var q = FM[key(k)]; if (!q || s.gl) return; var tot = 0, x; for (x in q) tot += q[x]; if (tot > 1) s.K.forEach(function (g) { g.c += W.figur * (1 - (q[g.f.join('')] || 0) / tot); }); });
  function nah(A, p) { var b = 0, d = 1e9; A.ps.forEach(function (n, z) { var q = Math.abs(n.p - p); if (q < d) { d = q; b = z; } }); return b; }
  function halt(A, a, B, b) {   /* noch liegende Töne von A behalten ihren Finger, während B spielt */
    var c = 0; A.ps.forEach(function (n, z) { if (n.e < B.s + 0.05) return; var f = A.K[a].f[z];
      B.ps.forEach(function (m, y) { var g = B.K[b].f[y]; if (n.p === m.p) return; if (f === g) c += W.halt; else if (f < g ? (m.p - n.p) * side < 0 : (n.p - m.p) * side < 0) c += W.halt * 0.6; else c += Math.min(W.halt * 0.4, 0.5 * (f < g ? f24Griff(f, n.p, g, m.p, side) : f24Griff(g, m.p, f, n.p, side))); }); });
    return c;
  }
  /* V[a][b]: bester Weg, der mit Griff a (vorher) und b (jetzt) endet */
  st[0].V = [st[0].K.map(function (q) { return q.c; })]; st[0].Z = null;
  for (k = 1; k < st.length; k++) {
    var A = st[k - 1], B = st[k], C = st[k - 2], gap = B.s - A.s, eil = clamp(1.25 - gap * 1.1, 0.15, 1) * (A.ps.length > 1 && B.ps.length > 1 ? W.griffS : 1), ruh = Math.max.apply(null, A.ps.map(function (n) { return n.e; })) < B.s - 0.35 || gap > 1.2;
    /* 27.12. (Runde 6, Für Elise endete rechts auf dem A mit 2 statt 1): Ist der Ton davor schon losgelassen und Zeit bis zum nächsten (Atempause zwischen zwei Figuren),
       setzt die Hand neu an. Derselbe Finger auf einer anderen Taste ist dann kein Hüpfen, er kostet nur noch einen Teil (F24.los) */
    var los = gap >= 0.4 && Math.max.apply(null, A.ps.map(function (n) { return n.e; })) < B.s - 0.12;
    var w = ruh ? W.frei : 1, P1 = B.P1 || A.K.map(function (qa, a) { return B.K.map(function (qb, b) { var t = 0; B.ps.forEach(function (n, y) { var z = nah(A, n.p); t += f24Folge(qa.f[z], A.ps[z].p, qb.f[y], n.p, side, eil, los) + f24Weg1(qa.f[z], A.ps[z].p, qb.f[y], n.p, side, gap); }); return t / B.ps.length * w + halt(A, a, B, b); }); });
    var g2 = C && !ruh && !A.ruh && B.s - C.s < 1.3 ? clamp(1.3 - (B.s - C.s) * 0.7, 0.3, 1) : 0, P2 = B.P2 || null;
    if (g2 && !P2) {
      var J = B.ps.map(function (n) { var z = nah(A, n.p), x = nah(C, C.ps.length > 1 ? n.p : A.ps[z].p); return [x, C.ps[x].p, z, A.ps[z].p, n.p, new Array(216)]; });   /* je Finger-Dreier nur einmal rechnen */
      P2 = C.K.map(function (qc) { return A.K.map(function (qa) { return B.K.map(function (qb) { var t = 0; for (var y = 0; y < J.length; y++) { var q = J[y], fc = qc.f[q[0]], fa = qa.f[q[2]], fb = qb.f[y], i3 = fc * 36 + fa * 6 + fb; t += q[5][i3] === undefined ? (q[5][i3] = f24Drei(fc, q[1], fa, q[3], fb, q[4], side, g2)) : q[5][i3]; } return t / J.length; }); }); });
    }
    var H = B.P1 ? B.H : C && C.ps.some(function (n) { return n.e > B.s + 0.05; }) ? C.K.map(function (qc, c) { return B.K.map(function (qb, b) { return halt(C, c, B, b); }); }) : null;
    B.ruh = ruh; B.P1 = P1; B.P2 = P2; B.H = H; B.V = []; B.Z = [];
    for (i = 0; i < A.K.length; i++) { B.V.push([]); B.Z.push([]); for (j = 0; j < B.K.length; j++) {
      var bv = 1e18, bz = 0, V = A.V; for (var c = 0; c < V.length; c++) { var v = V[c][i] + (P2 ? P2[c][i][j] : 0) + (H ? H[c][j] : 0); if (v < bv) { bv = v; bz = c; } }
      B.V[i].push(bv + (P1[i][j] + B.K[j].c)); B.Z[i].push(bz); } }
  }
  var L = st[st.length - 1], bi = 0, bj = 0; L.V.forEach(function (r, a) { r.forEach(function (v, b) { if (v < L.V[bi][bj]) { bi = a; bj = b; } }); });
  for (k = st.length - 1; k >= 0; k--) { var s = st[k]; s.ps.forEach(function (n, z) { n.hf = s.K[bj].f[z]; }); if (k) { var nx = s.Z[bi][bj]; bj = bi; bi = nx; } }
  var R = {}; st.forEach(function (s, k) { var y = key(k), f = s.ps.map(function (n) { return n.hf; }).join(''), q = R[y] || (R[y] = {}); q[f] = (q[f] || 0) + (Object.keys(q).length ? 1 : 1.5); }); return R;
}
/* ---- Hände trennen: links liegt links, rechts liegt rechts. Die Hand-Erkennung aus dem Video gibt nur einen Hinweis.
   Je Anschlag wird eine Trennstelle gewählt; Überkreuzen, mehr als eine Oktave in einer Hand und große Sprünge kosten. ---- */
function splitHands() {
  var N = S.notes.filter(function (n) { return n.h === 'L' || n.h === 'R'; }); if (N.length < 4) return 0;
  N.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
  var ev = []; N.forEach(function (n) { var e = ev[ev.length - 1]; if (e && n.s - e.s < 0.06) e.n.push(n); else ev.push({ s: n.s, n: [n] }); });
  ev.forEach(function (e) { e.n.sort(function (a, b) { return a.p - b.p; }); });
  function cen(arr) { if (!arr.length) return null; var s = 0; arr.forEach(function (n) { s += n.p; }); return s / arr.length; }
  var prev = null;
  ev.forEach(function (e) {
    var n = e.n.length; e.opt = [];
    for (var k = 0; k <= n; k++) {
      var L = e.n.slice(0, k), R = e.n.slice(k), c = 0;
      L.forEach(function (x) { var hh = x.h0 || x.hv; if (hh && hh !== 'L') c += 0.8; }); R.forEach(function (x) { var hh = x.h0 || x.hv; if (hh && hh !== 'R') c += 0.8; });
      if (L.length && L[L.length - 1].p - L[0].p > 12) c += 20; if (R.length && R[R.length - 1].p - R[0].p > 12) c += 20;
      e.opt.push({ k: k, L: L, R: R, c: c, cl: cen(L), cr: cen(R), loR: R.length ? R[0].p : null, hiL: L.length ? L[L.length - 1].p : null });
    }
    e.best = e.opt.map(function (o) {
      if (!prev) { var m0 = {}; o.L.forEach(function (x) { m0[x.p] = { h: 'L', t: e.s }; }); o.R.forEach(function (x) { m0[x.p] = { h: 'R', t: e.s }; }); return { v: o.c, from: -1, cl: o.cl, cr: o.cr, hl: o.L, hr: o.R, mem: m0 }; }
      var bv = 1e18, bi = -1, bs = null;
      prev.opt.forEach(function (po, pi) {
        var pb = prev.best[pi], t = 0, cl = o.cl != null ? o.cl : pb.cl, cr = o.cr != null ? o.cr : pb.cr;
        if (o.cl != null && pb.cl != null) t += 0.08 * Math.max(0, Math.abs(o.cl - pb.cl) - 7);
        if (o.cr != null && pb.cr != null) t += 0.08 * Math.max(0, Math.abs(o.cr - pb.cr) - 7);
        /* noch klingende Töne der anderen Hand dürfen nicht überkreuzt werden */
        pb.hl.forEach(function (x) { if (x.e > e.s + 0.06 && o.loR != null && o.loR < x.p) t += 6; });
        pb.hr.forEach(function (x) { if (x.e > e.s + 0.06 && o.hiL != null && o.hiL > x.p) t += 6; });
        /* Hände wechseln die Seite: die rechte Hand landet deutlich unter der linken */
        if (o.loR != null && cl != null && o.loR < cl - 2) t += 3;
        if (o.hiL != null && cr != null && o.hiL > cr + 2) t += 3;
        /* Muster einer Hand: spielt gerade nur eine Hand und kann sie den Ton noch greifen (Oktave), bleibt er bei ihr */
        var lastL = -9, lastR = -9; pb.hl.forEach(function (x) { if (x.s > lastL) lastL = x.s; }); pb.hr.forEach(function (x) { if (x.s > lastR) lastR = x.s; });
        function reach(arr, add) { var ps = arr.filter(function (x) { return e.s - x.s < 0.9; }).map(function (x) { return x.p; }).concat(add.map(function (x) { return x.p; })); return Math.max.apply(null, ps) - Math.min.apply(null, ps) <= 12; }
        if (!o.L.length && e.s - lastL < 0.7 && e.s - lastR > 1.2 && reach(pb.hl, o.R)) t += 1.8;
        if (!o.R.length && e.s - lastR < 0.7 && e.s - lastL > 1.2 && reach(pb.hr, o.L)) t += 1.8;
        /* Puls einer Hand: spielt eine Hand gleichmäßige Achtel (Begleitmuster) und dieser Ton kommt genau im nächsten Schlag, gehört er zu ihr */
        function pulse(arr) { var ts = []; arr.forEach(function (x) { if (!ts.some(function (q) { return Math.abs(q - x.s) < 0.07; })) ts.push(x.s); }); ts.sort(function (a, b) { return a - b; }); if (ts.length < 2) return null; var t2 = ts[ts.length - 1], d = t2 - ts[ts.length - 2], g = e.s - t2; if (d < 0.1 || d > 0.5 || Math.abs(g - d) > 0.36 * d) return null; var lp = arr.filter(function (x) { return Math.abs(x.s - t2) < 0.07; }).map(function (x) { return x.p; }); return lp; }
        var plL = pulse(pb.hl), plR = pulse(pb.hr);
        function near(lp, add) { return lp && add.every(function (x) { return lp.some(function (q) { return Math.abs(q - x.p) <= 12; }); }); }
        /* nur wenn die andere Hand gerade einen Ton hält (Melodie liegt, Begleitung läuft weiter) */
        var holdR = pb.hr.some(function (x) { return x.e > e.s + 0.06; }), holdL = pb.hl.some(function (x) { return x.e > e.s + 0.06; });
        if (plL && holdR && !holdL && !o.L.length && near(plL, o.R)) t += 2.2;
        if (plR && holdL && !holdR && !o.R.length && near(plR, o.L)) t += 2.2;
        /* wiederkehrendes Motiv: derselbe Ton kam vor kurzem von der anderen Hand */
        if (pb.mem) { o.L.forEach(function (x) { var m = pb.mem[x.p]; if (m && m.h === 'R' && e.s - m.t < 6) t += 0.7; }); o.R.forEach(function (x) { var m = pb.mem[x.p]; if (m && m.h === 'L' && e.s - m.t < 6) t += 0.7; }); }
        /* Handwechsel ohne Grund kostet: dieselbe Hand hätte es greifen können */
        var pL = po.L.length, pR = po.R.length;
        if (e.s - prev.s < 0.7) {
          if (o.L.length && !o.R.length && pR && !pL && reach(po.R, o.L)) t += 0.6;
          if (o.R.length && !o.L.length && pL && !pR && reach(po.L, o.R)) t += 0.6;
        }
        var v = pb.v + t;
        if (v < bv) { bv = v; bi = pi; bs = { cl: cl, cr: cr }; }
      });
      var hl = o.L.length ? o.L.concat(prev.best[bi].hl.filter(function (x) { return e.s - x.s < 1.3; })) : prev.best[bi].hl.filter(function (x) { return e.s - x.s < 1.3; });
      var hr = o.R.length ? o.R.concat(prev.best[bi].hr.filter(function (x) { return e.s - x.s < 1.3; })) : prev.best[bi].hr.filter(function (x) { return e.s - x.s < 1.3; });
      var mem = Object.assign({}, prev.best[bi].mem || {}); o.L.forEach(function (x) { mem[x.p] = { h: 'L', t: e.s }; }); o.R.forEach(function (x) { mem[x.p] = { h: 'R', t: e.s }; });
      return { v: bv + o.c, from: bi, cl: bs.cl, cr: bs.cr, hl: hl, hr: hr, mem: mem };
    });
    prev = e;
  });
  var last = ev[ev.length - 1], bi = 0, ch = 0;
  last.best.forEach(function (b, i) { if (b.v < last.best[bi].v) bi = i; });
  for (var k = ev.length - 1; k >= 0; k--) {
    var e = ev[k], o = e.opt[bi];
    o.L.forEach(function (x) { if (x.h !== 'L') { x.h = 'L'; x.f = null; ch++; } }); o.R.forEach(function (x) { if (x.h !== 'R') { x.h = 'R'; x.f = null; ch++; } });
    bi = e.best[bi].from;
  }
  S.splitFix = ch; return ch;
}
function restTip(i) { var m = HAND.mcp[i], l = HAND.c0[i] * HAND.L[i]; return [m[0] + Math.sin(HAND.th0[i]) * l, m[1] + Math.cos(HAND.th0[i]) * l]; }
/* Erreicht die Hand bei Lage X alle Töne dieses Anschlags? (irgendeine Tiefe und Drehung genügt) */
var PGY = [0.5, 0, 1, -0.5, 1.4, 1.8, 2.1], PGA = [0, -0.2, 0.2];   /* 22.12.: wahrscheinlichste Lage zuerst, es genügt eine */   /* um die Ruhelage, mal Handgröße */
function evOK(e, X, sd, tol) {
  for (var iy = 0; iy < PGY.length; iy++) for (var ia = 0; ia < PGA.length; ia++) {
    var ok = true;
    for (var j = 0; j < e.n.length && ok; j++) { var n = e.n[j], yr = keyYR(n.p, n.hf - 1); fingerCalc(n.hf - 1, keyU(n.p), yr[0], yr[1], X, Y0s(sd) + PGY[iy] * HAND.s, Math.cos(PGA[ia] + HAND.a0), Math.sin(PGA[ia] + HAND.a0), sd, null, keyXb(n.p)); if (FT.r > tol) ok = false; }
    if (ok) return true;
  }
  return false;
}
/* Glissando: viele Einzeltöne sehr schnell hintereinander (unter 0,05 s Abstand) in eine Richtung, Schritt für Schritt.
   Ein Pianist wischt dann mit einem Finger (Fingernagel) über die Tasten: jeder Ton ist ein eigener Anschlag, alle mit demselben Finger. */
function markGliss(N) {
  N.forEach(function (n) { n.gl = false; });
  var i = 0;
  while (i < N.length) {
    var j = i, dir = 0;
    while (j + 1 < N.length && N[j + 1].s - N[j].s < 0.05) {
      var dp = N[j + 1].p - N[j].p, d0 = dp > 0 ? 1 : dp < 0 ? -1 : 0;
      if (!d0 || Math.abs(dp) > 3 || (dir && d0 !== dir)) break;
      dir = d0; j++;
    }
    if (j - i + 1 >= 6) for (var k = i; k <= j; k++) N[k].gl = true;
    i = Math.max(j, i + 1);
  }
}
/* ---- Handplan: wo jede Hand wann liegt, für das ganze Stück im Voraus ----
   Eine Lage bleibt, solange alle Töne mit dem Handmodell erreichbar sind (dieselben Grenzen wie beim Zeichnen).
   Erst wenn das nicht mehr geht, setzt die Hand um: so spät wie möglich und rechtzeitig vor dem nächsten Ton. */
var OCT = { L: [], R: [] };
function octNear(hk, t) { var A = OCT[hk]; if (!A || !A.length) return false; var lo = 0, hi = A.length; while (lo < hi) { var m = (lo + hi) >> 1; if (A[m] < t) lo = m + 1; else hi = m; } return (lo < A.length && A[lo] - t < 0.9) || (lo > 0 && t - A[lo - 1] < 0.9); }
function octNow(hk, n) { return !!n.oct; }
function planHand(hk) {
  var sd = hk === 'R' ? 1 : -1, N = S.notes.filter(function (n) { return n.h === hk; }).sort(function (x, y) { return x.s - y.s; });
  markGliss(N);
  OCT[hk] = [];
  var ev = [];
  /* Töne, die fast gleichzeitig beginnen, sind ein Griff. Ausnahme Glissando: dort ist jeder Ton ein eigener Anschlag. */
  N.forEach(function (n) { var e = ev[ev.length - 1]; if (e && n.s - e.s < 0.06 && !n.gl && !e.n[0].gl) e.n.push(n); else ev.push({ s: n.s, n: [n] }); });
  FS22.on = weichOn(); FS22.neu = fs24On(); fingerDP(ev, sd);
  /* Zeiten der Oktavgriffe (Daumen und kleiner Finger, eine Oktave oder mehr): dazwischen bleibt die Hand gespreizt */
  ev.forEach(function (e) {
    var f1 = e.n.filter(function (n) { return n.hf === 1; }), f5 = e.n.filter(function (n) { return n.hf === 5; });
    if (f1.length && f5.length && Math.abs(f1[0].p - f5[0].p) >= 11) { OCT[hk].push(e.s); e.oct = Math.min(f1[0].p, f5[0].p); f1.forEach(function (n) { n.oct = true; }); f5.forEach(function (n) { n.oct = true; }); }
  });
  /* die weiche Hand plant ihre Lage selbst (weichPlan): hier genügt die Mitte, das spart beim Öffnen die Hälfte der Zeit. Genau nur, wenn die Ersatzhand gezeichnet wird */
  var grob = handGrob(), rt = [0, 1, 2, 3, 4].map(function (i) { return restTip(i)[0]; });
  ev.forEach(function (e) {
    var c = 0; e.n.forEach(function (n) { c += keyU(n.p) - sd * rt[n.hf - 1]; }); c /= e.n.length;
    /* erreichbare Lagen um die Mitte herum absuchen */
    var lo = null, hi = null, st = 0.1, okC = !grob && evOK(e, c, sd, 0.2);
    if (grob) lo = hi = c; else if (okC) { lo = hi = c; while (lo - c > -4 && evOK(e, lo - st, sd, 0.2)) lo -= st; while (hi - c < 4 && evOK(e, hi + st, sd, 0.2)) hi += st; }
    else {
      for (var d = st; d <= 3 && lo == null; d += st) { if (evOK(e, c - d, sd, 0.2)) lo = hi = c - d; else if (evOK(e, c + d, sd, 0.2)) lo = hi = c + d; }
      if (lo != null) { var m0 = lo; while (lo - m0 > -4 && evOK(e, lo - st, sd, 0.2)) lo -= st; while (hi - m0 < 4 && evOK(e, hi + st, sd, 0.2)) hi += st; }
    }
    if (lo == null) { lo = hi = c; e.hard = true; }   /* geht mit einer Lage gar nicht (zu weit): Mitte, die Finger strecken sich so gut es geht */
    /* Oktave: die Hand sitzt mittig über der Oktave (nicht am Rand des Erreichbaren), so fährt sie mit der Spreizung zur nächsten Oktave */
    if (e.oct != null && !e.hard) { var cc = clamp(c, lo, hi); lo = Math.max(lo, cc - 0.35); hi = Math.min(hi, cc + 0.35); }
    e.I0 = lo; e.I1 = hi; e.id = clamp(c, lo, hi);
  });
  var B = [], cur = null;
  ev.forEach(function (e) {
    /* jede neue Oktave bekommt eine eigene Handlage: die ganze Hand fährt hin, statt nur Daumen und kleinen Finger zu strecken */
    var newOct = e.oct != null && cur && cur.oct != null && cur.oct !== e.oct;
    if (cur && !newOct && e.s - cur.t1 < 1.6 && Math.max(cur.j0, e.I0) <= Math.min(cur.j1, e.I1)) {
      cur.j0 = Math.max(cur.j0, e.I0); cur.j1 = Math.min(cur.j1, e.I1); cur.ev.push(e); cur.t1 = e.s; cur.ids += e.id;
      if (e.oct != null) cur.oct = e.oct;
    } else { cur = { j0: e.I0, j1: e.I1, ev: [e], t0: e.s, t1: e.s, ids: e.id, oct: e.oct }; B.push(cur); }
  });
  B.forEach(function (b) { b.P = clamp(b.ids / b.ev.length, b.j0, b.j1); b.up = 0; b.ev.forEach(function (e) { e.n.forEach(function (n) { n.hb = b; }); }); });
  /* Lage glätten: innerhalb des Erreichbaren näher an der vorigen und nächsten Lage (weniger Hin und Her) */
  B.forEach(function (b) { b.c = b.P; });
  for (var it = 0; it < 12; it++) for (var k = 0; k < B.length; k++) {
    var b = B[k], pb = B[k - 1], nb = B[k + 1], s = 0.4 * b.c, w = 0.4;
    if (pb && b.t0 - pb.t1 < 1) { s += 0.3 * pb.P; w += 0.3; }
    if (nb && nb.t0 - b.t1 < 1) { s += 0.3 * nb.P; w += 0.3; }
    var mg = Math.min(0.25, (b.j1 - b.j0) / 2);   /* nicht ganz an den Rand des Erreichbaren */
    b.P = clamp(s / w, b.j0 + mg, b.j1 - mg);
  }
  for (var k2 = 0; k2 < B.length; k2++) {
    var b2 = B[k2], n2 = B[k2 + 1];
    if (!n2) { b2.dep = 1e9; b2.arr = 1e9; break; }
    var d2 = Math.abs(n2.P - b2.P), gp = n2.t0 - b2.t1, md = clamp(0.14 + 0.04 * d2, 0.16, 0.5), arr = n2.t0 - 0.03, dep = Math.max(b2.t1 + 0.08, arr - md);
    if (gp < 0.4) { dep = b2.t1 + Math.min(0.1, gp * (d2 < 2.5 ? 0.45 : 0.3)); arr = n2.t0 - 0.015; }   /* schnelle Figur: gleich nach dem Anschlag losgleiten, die ganze Lücke nutzen */
    /* Runde 15 (Prüfer r20: Hand 25 pt neben der noch klingenden Oktave): erst losfahren, wenn die gehaltenen Töne dieser Lage ausklingen, solange danach Zeit für den Weg bleibt */
    var endB = 0; b2.ev.forEach(function (e) { e.n.forEach(function (n) { if (n.e > endB) endB = n.e; }); });
    var mdMin = clamp(0.1 + 0.035 * d2, 0.12, 0.3);
    if (endB > dep && !(gp < 0.4 && d2 < 2.5)) dep = Math.max(dep, Math.min(endB - 0.03, arr - mdMin));   /* schnelle kleine Figuren gleiten weiter durch die ganze Lücke */
    if (dep > arr - 0.05) dep = arr - 0.05;
    if (dep < b2.t1 + 0.02) dep = Math.min(b2.t1 + 0.02, arr - 0.02);
    b2.dep = dep; b2.arr = Math.max(arr, dep + 0.03);
  }
  return B;
}
var FZ_AN = /[?&]fz=1/.test(location.search);
function fzArt() { return FZ_AN || S.set.fzahl === true; }   /* Fingerzahlen statt Notennamen auf den fallenden Noten. Aus bis Marvins Okay, ansehen mit ?fz=1 */
var FS24_AUS = /[?&]finger=0/.test(location.search);   /* Rückfall: ?finger=0 (Fingersatz wie bis 6.6.42; die Hand selbst seit 6.6.46 nur noch über ?weich=0), dauerhaft: S.set.fs24 = false */
function fs24On() { return !FS24_AUS && S.set.fs24 !== false; }
function handPlans() {
  var nL = 0; for (var i = 0; i < S.notes.length; i++) if (S.notes[i].h === 'L') nL++;
  var wo = (weichOn() ? 'f' : '') + (fs24On() ? 'g' : '') + (S.tonK ? 't' + S.tonK : '') + (FSV ? 'p' + FSV : ''), sig = wo + (handGrob() ? 'r' : '') + S.notes.length + '|' + nL + '|' + (S.songId || S.key || '') + '|' + Math.round(HKL * 10) + '|' + JSON.stringify(HSTY);
  if (sig !== HPL.sig || HPL.n !== S.notes) { HPL.sig = sig; HPL.n = S.notes;   /* dasselbe Stück neu geöffnet: gleiche Kennung, aber neue Noten ohne Finger */ HPL.nk = (S.fvName || '') + wo + S.notes.length + '|' + nL + '|' + (S.songId || S.key || ''); HPL.L = planHand('L'); HPL.R = planHand('R'); }
  return HPL;
}
function planAt(B, t) {
  if (!B || !B.length) return null;
  var lo = 0, hi = B.length - 1;
  if (t < B[0].t0) return { P: B[0].P, up: 0, b: B[0] };
  while (lo < hi) { var m = (lo + hi + 1) >> 1; if (B[m].t0 <= t) lo = m; else hi = m - 1; }
  var b = B[lo], nb = B[lo + 1];
  if (nb && t >= b.dep) { var f = clamp((t - b.dep) / (b.arr - b.dep), 0, 1); f = f * f * (3 - 2 * f); return { P: b.P + (nb.P - b.P) * f, up: 0, b: f > 0.5 ? nb : b, from: b, to: nb, mv: f < 1, f: f, d: Math.abs(nb.P - b.P) }; }
  return { P: b.P, up: 0, b: b };
}
/* glatter geschlossener Umriss durch Punkte (Catmull-Rom als Bézier) */
function smoothPath(c, pts) {
  var n = pts.length; c.moveTo(pts[0][0], pts[0][1]);
  for (var i = 0; i < n; i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
  c.closePath();
}
/* Finger von der Wurzel b zur Spitze e (Bildschirm-Punkte): leicht verjüngt, an den Gelenken etwas kräftiger, Spitze rund */
function fingerPath(c, b, e, wb, wt) {
  var dx = e[0] - b[0], dy = e[1] - b[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = -uy, ny = ux;
  var prof = [[0, 1], [0.3, 0.96], [0.45, 0.99], [0.6, 0.92], [0.74, 0.95], [0.86, 0.88], [1, 0.84]], L1 = [], R1 = [];
  prof.forEach(function (q) { var hw = (wb / 2) * q[1] * (wt / wb / 0.84 * (q[0]) + (1 - q[0])), px = b[0] + dx * q[0], py = b[1] + dy * q[0]; L1.push([px + nx * hw, py + ny * hw]); R1.push([px - nx * hw, py - ny * hw]); });
  c.moveTo(L1[0][0], L1[0][1]);
  for (var i = 1; i < L1.length; i++) { var m0 = L1[i - 1], m1 = L1[i]; c.quadraticCurveTo(m0[0], m0[1], (m0[0] + m1[0]) / 2, (m0[1] + m1[1]) / 2); }
  var lt = L1[L1.length - 1], rt = R1[R1.length - 1], ht = Math.hypot(lt[0] - rt[0], lt[1] - rt[1]) / 2;
  c.lineTo(lt[0], lt[1]);
  c.bezierCurveTo(lt[0] + ux * ht * 1.3, lt[1] + uy * ht * 1.3, rt[0] + ux * ht * 1.3, rt[1] + uy * ht * 1.3, rt[0], rt[1]);
  for (var j = R1.length - 2; j >= 0; j--) { var r0 = R1[j + 1], r1 = R1[j]; c.quadraticCurveTo(r0[0], r0[1], (r0[0] + r1[0]) / 2, (r0[1] + r1[1]) / 2); }
  c.lineTo(R1[0][0], R1[0][1]);
  var hb = wb / 2; c.bezierCurveTo(R1[0][0] - ux * hb, R1[0][1] - uy * hb, L1[0][0] - ux * hb, L1[0][1] - uy * hb, L1[0][0], L1[0][1]);
  c.closePath();
}
/* Umriss der Handfläche (rechte Hand, Handkoordinaten): Handgelenk, Daumenballen, Knöchel, Kleinfingerballen */
var PALM = [[-1.3, -5.2], [-1.75, -3.3], [-2.05, -1.7], [-1.5, -0.6], [-1.25, -0.05], [-0.62, 0.42], [0, 0.66], [0.55, 0.55], [1.18, 0.34], [1.75, -0.22], [1.98, -0.75], [1.95, -2.0], [1.65, -3.4], [1.3, -5.2]];
var VEIN0 = [0.2, -4.3];   /* Handgelenk-Mitte: dort laufen die leuchtenden Adern zusammen */
/* ---- echte Hand aus dem Foto: jeder Finger wird als Ganzes gedreht und minimal verkürzt oder gestreckt,
   die Handfläche bleibt, wie sie ist. Erst auf eine eigene Fläche gezeichnet, dann mit Umriss in Handfarbe auf die Bühne. ---- */
function handCanvas(h, U, dpr) {
  var sc = U * dpr, w = Math.ceil((HBOX.x1 - HBOX.x0) * sc / 32) * 32, hh = Math.ceil((HBOX.y1 - HBOX.y0) * sc / 32) * 32;
  if (h.cA && w <= h.cA.width && hh <= h.cA.height && w > h.cA.width * 0.7) return sc;   /* nicht bei jedem Zoom-Schritt neu anlegen */
  h.cA = document.createElement('canvas'); h.cA.width = w; h.cA.height = hh; h.xA = h.cA.getContext('2d');
  h.cB = document.createElement('canvas'); h.cB.width = w; h.cB.height = hh; h.xB = h.cB.getContext('2d');
  h.cL = document.createElement('canvas'); h.cL.width = w; h.cL.height = hh; h.xL = h.cL.getContext('2d');   /* Schattenebene der gezeichneten Hand */
  return sc;
}
/* Handfläche: Daumenballen und die Haut zwischen Daumen und Zeigefinger gehen mit dem Daumen mit.
   Über die Fläche liegt ein feines Gitter. Jeder Gitterpunkt dreht um das Sattelgelenk, am Daumen ganz, zur Handmitte,
   zum Zeigefinger und zum Handgelenk hin immer weniger. Die Haut dehnt und staucht sich dadurch weich, ohne Knick oder Kante.
   Das verformte Bild wird je Daumenstellung zwischengespeichert. */
var PW = { C: TCMC, ia: 0.28, pu: -0.05, ua: -1.2, ub: -2.3, r0: 40, sag: 55, spmax: 2.3, sy0: 290, sy1: 370, gx0: -40, gx1: 250, gy0: 120, gy1: 480, nx: 14, ny: 18, bx: -160, by: 60, bw: 600, bh: 450, cache: {}, keys: [], src: null, alpha: null };
/* Wie stark ein Punkt der Handfläche mit dem Daumen mitdreht: nach seiner Richtung vom Sattelgelenk aus.
   Auf der Linie zum Zeigefinger-Knöchel gar nicht, über den ganzen Daumen voll, zum Handgelenk hin auslaufend.
   Das Handgelenk selbst bleibt ganz liegen. */
function pwWeight(x, y) {
  var sm = function (q) { q = clamp(q, 0, 1); return q * q * (3 - 2 * q); }, C = PW.C;
  if (PW.tt == null) { PW.tt = Math.atan2(HM.thumb.tip[1] - C[1], HM.thumb.tip[0] - C[0]); PW.ti = Math.atan2(HM.index.base[1] - C[1], HM.index.base[0] - C[0]) + PW.ia; }
  var dx = x - C[0], dy = y - C[1], r = Math.hypot(dx, dy), u = Math.atan2(dy, dx) - PW.tt;
  while (u > Math.PI) u -= 2 * Math.PI; while (u < -Math.PI) u += 2 * Math.PI;
  var ui = PW.ti - PW.tt, w;
  if (u >= ui) w = 0; else if (u >= PW.pu) w = sm((ui - u) / (ui - PW.pu)); else if (u >= PW.ua) w = 1; else if (u >= PW.ub) w = sm((u - PW.ub) / (PW.ua - PW.ub)); else w = 0;
  return w * sm(r / PW.r0) * (1 - sm((y - 415) / 25));
}
function pwBuild(rot) {
  var pm = HM.palm, P = PW;
  if (!P.src) {
    P.src = document.createElement('canvas'); P.src.width = pm.w; P.src.height = pm.h;
    var sg = P.src.getContext('2d'); sg.drawImage(HIMG, pm.ax, 0, pm.w, pm.h, 0, 0, pm.w, pm.h);
    try { P.alpha = sg.getImageData(0, 0, pm.w, pm.h).data; } catch (e) { P.alpha = null; }
  }
  var cv = document.createElement('canvas'); cv.width = P.bw; cv.height = P.bh; var g = cv.getContext('2d'), ox = P.bx, oy = P.by, C = P.C;
  var W = function (x, y) {
    var w = pwWeight(x, y), an = rot * w, c = Math.cos(an), s = Math.sin(an), dx = x - C[0], dy = y - C[1], px = C[0] + dx * c - dy * s, py = C[1] + dx * s + dy * c;
    /* Kuhle: beim Spreizen sinkt die Schwimmhaut zwischen Daumen und Zeigefinger rund ein, statt sich gerade zu spannen */
    var sp = Math.min(P.spmax, Math.max(0, -rot) / 0.4), q = clamp((y - P.sy0) / (P.sy1 - P.sy0), 0, 1), A = sp * P.sag * 4 * w * (1 - w) * (1 - q * q * (3 - 2 * q));
    if (A > 0) { var vx = C[0] - px, vy = C[1] - py, l = Math.hypot(vx, vy) || 1; px += vx / l * A; py += vy / l * A; }
    return [px, py];
  };
  var nx = P.nx, ny = P.ny, sx = (P.gx1 - P.gx0) / nx, sy = (P.gy1 - P.gy0) / ny, cells = [], i, j;
  for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
    var xa = P.gx0 + i * sx, ya = P.gy0 + j * sy;
    if (Math.max(pwWeight(xa, ya), pwWeight(xa + sx, ya), pwWeight(xa, ya + sy), pwWeight(xa + sx, ya + sy)) > 1e-3) cells.push([xa, ya]);
  }
  /* unverformter Teil: alles außer den bewegten Gitterzellen */
  g.save(); g.beginPath(); g.rect(-10, -10, P.bw + 20, P.bh + 20);
  cells.forEach(function (q) { g.rect(q[0] - ox, q[1] - oy, sx, sy); });
  g.clip('evenodd'); g.drawImage(P.src, pm.off[0] - ox, pm.off[1] - oy); g.restore();
  function solid(x, y) {   /* deckt das Foto hier ganz? Nur dann die Dreiecke leicht überlappen (sonst sieht man Linien im weichen Rand) */
    if (!P.alpha) return true; var px = Math.round(x - pm.off[0]), py = Math.round(y - pm.off[1]);
    if (px < 0 || py < 0 || px >= pm.w || py >= pm.h) return false; return P.alpha[(py * pm.w + px) * 4 + 3] > 250;
  }
  function tri(s0, s1, s2) {
    var d0 = W(s0[0], s0[1]), d1 = W(s1[0], s1[1]), d2 = W(s2[0], s2[1]), ex = solid((s0[0] + s1[0] + s2[0]) / 3, (s0[1] + s1[1] + s2[1]) / 3) ? 0.7 : 0.25;
    var mx = (d0[0] + d1[0] + d2[0]) / 3, my = (d0[1] + d1[1] + d2[1]) / 3;
    var e = function (d) { var vx = d[0] - mx, vy = d[1] - my, l = Math.hypot(vx, vy) || 1; return [d[0] + vx / l * ex - ox, d[1] + vy / l * ex - oy]; };
    var q0 = e(d0), q1 = e(d1), q2 = e(d2);
    g.save(); g.beginPath(); g.moveTo(q0[0], q0[1]); g.lineTo(q1[0], q1[1]); g.lineTo(q2[0], q2[1]); g.closePath(); g.clip();
    var x0 = s0[0], y0 = s0[1], x1 = s1[0], y1 = s1[1], x2 = s2[0], y2 = s2[1], u0 = d0[0] - ox, v0 = d0[1] - oy, u1 = d1[0] - ox, v1 = d1[1] - oy, u2 = d2[0] - ox, v2 = d2[1] - oy;
    var den = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
    var ta = ((u1 - u0) * (y2 - y0) - (u2 - u0) * (y1 - y0)) / den, tc = ((u2 - u0) * (x1 - x0) - (u1 - u0) * (x2 - x0)) / den;
    var tb = ((v1 - v0) * (y2 - y0) - (v2 - v0) * (y1 - y0)) / den, td = ((v2 - v0) * (x1 - x0) - (v1 - v0) * (x2 - x0)) / den;
    g.transform(ta, tb, tc, td, u0 - ta * x0 - tc * y0, v0 - tb * x0 - td * y0);
    g.drawImage(P.src, pm.off[0], pm.off[1]); g.restore();
  }
  cells.forEach(function (q) { var xa = q[0], ya = q[1], xb = xa + sx, yb = ya + sy; tri([xa, ya], [xb, ya], [xb, yb]); tri([xa, ya], [xb, yb], [xa, yb]); });
  return cv;
}
function drawPhotoHand(h, hk, sd, col, kw, keyBot, W, H, dpr, HXU, Yd, alpha) {
  var U = kw * HAND.s / HKEY, sc, A, B;   /* die 2D-Zeichenfläche wird nur vorbereitet, wenn sie gebraucht wird */
  /* Jeder Finger ist ein steifes Stück, das sich in seinem Grundgelenk dreht (Daumen: im Sattelgelenk am Handgelenk).
     Kürzer heißt gekrümmt (von oben gesehen), länger als im Foto wird nichts. */
  /* Gezeichnete Hand: Knochen aus dem Handmodell, Haut aus glatten Kurven (kthand.js) */
  var pose = { thumb: 0, d: [0, 0, 0, 0, 0], k: [1, 1, 1, 1, 1], pr: [0, 0, 0, 0, 0], bk: [0, 0, 0, 0, 0] };
  for (var fi = 0; fi < 5; fi++) {
    var fg0 = h.fg[fi], phN0 = Math.atan2(-Math.cos(fg0.th), Math.sin(fg0.th)), dd = phN0 - HAND.ph[fi];
    while (dd > Math.PI) dd -= 2 * Math.PI; while (dd < -Math.PI) dd += 2 * Math.PI;
    var kk = Math.min(1, fg0.ln / HAND.L[fi]);
    if (fi === 0) {   /* Daumen: Länge im Modell ab Sattelgelenk, gezeichnet werden nur die Glieder ab dem Grundgelenk */
      var Lc = HAND.L[0] * HKEY / HAND.s, dCM = Math.hypot(HM.thumb.base[0] - TCMC[0], HM.thumb.base[1] - TCMC[1]);
      pose.thumb = dd; pose.k[0] = clamp((kk * Lc - dCM) / Math.max(1, Lc - dCM), 0.6, 1);
    } else { pose.d[fi] = dd; pose.k[fi] = kk * (1 - 0.08 * fg0.pr); }   /* Anschlag: das Endglied beugt sich minimal, von oben wirkt der Finger etwas kürzer */
    pose.pr[fi] = fg0.pr; pose.bk[fi] = fg0.bk || 0;
  }
  if (RSTON && S.set.hspr === true && window.KTRefH && drawSpriteHand(h, hk, sd, col, kw, alpha)) return;   /* 14.12. echte Hände (Schalter, Standard aus); solange die Bilder laden, die gezeichnete Hand */
  var refLook = S.set.handStyle === 'ref' && window.KTHand && KTHand.drawRef;
  if (refLook) { drawRefHand(h, hk, sd, col, kw, keyBot, W, H, dpr, HXU, Yd, alpha, pose); return; }
  if (ST3.on && S.set.hand3d !== false && window.KTStage3D) {
    /* 3D-Hand: dieselbe Stellung, dieselbe Lage auf dem Bildschirm wie die 2D-Hand */
    /* ruhende Hand atmet leicht (nur in Pausen, ohne Einfluss auf das Treffen) */
    var br3 = (h.idle || 0) * 0.05 * Math.sin(nowS * 1.6 + (hk === 'L' ? 0 : 1.3));
    var th3 = -(h.a + HAND.a0), U3 = kw * HAND.s / HKEY, co3 = Math.cos(th3), si3 = Math.sin(th3), tx3 = HXU(h.X, hk), ty3 = keyBot - (Yd + br3) * kw;
    var a3 = sd * U3 * co3, c3m = -sd * U3 * si3, b3 = U3 * si3, d3 = U3 * co3, M3 = ST3.hm[hk];
    M3[0] = a3; M3[1] = b3; M3[2] = c3m; M3[3] = d3; M3[4] = tx3 - a3 * HA[0] - c3m * HA[1]; M3[5] = ty3 - b3 * HA[0] - d3 * HA[1];
    /* Hauttöne: Standard aus dem Masterprompt; die Einstellung „hell“ oder „kräftig“ verschiebt sie */
    var sk0 = S.set.skin && S.set.skin !== 'warm' ? KTHand.STYLES[S.set.skin] : null, sk3 = sk0 ? { light: sk0.light, top: sk0.top, mid: sk0.bot, dark: sk0.dark, nail: sk0.nail } : null;
    var fd3 = [H - 10, H + 2];   /* das Handgelenk blendet die Hand selbst aus (am Modell gemessen), hier nur der Bühnenrand */
    KTStage3D.hand(hk, pose, M3, { U: U3, col: col, key: col, alpha: alpha, skin: sk3, tint: 0.66, ow: Math.max(1, Math.min(1.7, kw * 0.055)), fade: fd3, keyY: [ST3.kt - kw * 0.4, keyBot + kw * 0.4] });
    return;
  }
  sc = handCanvas(h, U, dpr); A = h.xA; B = h.xB;
  A.setTransform(1, 0, 0, 1, 0, 0); A.clearRect(0, 0, h.cA.width, h.cA.height);
  A.setTransform(sc, 0, 0, sc, -HBOX.x0 * sc, -HBOX.y0 * sc); A.imageSmoothingEnabled = true; A.imageSmoothingQuality = 'high';
  if (window.KTHand) {
    A.save(); A.translate(-HA[0], -HA[1]);
    var LA = h.xL; LA.setTransform(A.getTransform());
    var Uu = kw * HAND.s / HKEY, owp = Math.max(0.9, Math.min(1.7, kw * 0.05)) / Uu;   /* Konturbreite in Bildpunkten der Hand */
    KTHand.draw(A, pose, S.set.skin || 'warm', LA, hk === 'L' ? [255, 189, 115] : [138, 216, 255], { col: col, ow: owp, sx: kw * 0.05 / Uu, sy: kw * 0.18 / Uu, hx: SHD ? SHD[0] * kw / Uu : null, hy: SHD ? SHD[1] * kw / Uu : null, fade: [HA[1] + (Yd * kw + (H - keyBot) * HZB[3]) / Uu, HA[1] + (Yd * kw + (H - keyBot) * 1.02) / Uu] });
    A.restore();
  }
  var ox = HBOX.x0 * U, oy = HBOX.y0 * U, cw = h.cA.width / dpr, ch = h.cA.height / dpr;
  cx.save();
  if (vis.split) { var x0 = hk === 'L' ? 0 : vis.a.w * kw + (vis.g || 0), x1 = hk === 'L' ? vis.a.w * kw : W; cx.beginPath(); cx.rect(x0, 0, x1 - x0, H); cx.clip(); }
  cx.globalAlpha = alpha;
  cx.translate(HXU(h.X, hk), keyBot - Yd * kw); cx.scale(sd, 1); cx.rotate(-(h.a + HAND.a0));
  /* Kontaktschatten: wo eine Kuppe auf der Taste aufliegt, ein kleiner weicher Schatten */
  for (var ci = 0; ci < 5; ci++) {
    var cf = h.fg[ci]; if (cf.pr < 0.05) continue;
    var cm = HAND.mcp[ci], cxp = (cm[0] + Math.sin(cf.th) * cf.ln) * kw, cyp = -(cm[1] + Math.cos(cf.th) * cf.ln) * kw + kw * 0.12, cr = kw * 0.42;
    var csg = cx.createRadialGradient(cxp, cyp, 0, cxp, cyp, cr); csg.addColorStop(0, 'rgba(12,8,30,' + (0.32 * cf.pr) + ')'); csg.addColorStop(1, 'rgba(12,8,30,0)');
    cx.fillStyle = csg; cx.fillRect(cxp - cr, cyp - cr, cr * 2, cr * 2);
  }
  /* Leuchten unter gedrückten Fingerkuppen */
  cx.globalCompositeOperation = 'lighter';
  for (var i = 0; i < 5; i++) {
    var fg = h.fg[i]; if (fg.pr < 0.05) continue;
    var mm = HAND.mcp[i], ex = (mm[0] + Math.sin(fg.th) * fg.ln) * kw, ey = -(mm[1] + Math.cos(fg.th) * fg.ln) * kw, r = kw * 1.1;
    var rg2 = cx.createRadialGradient(ex, ey, 0, ex, ey, r); rg2.addColorStop(0, rgba(col, 0.5 * fg.pr)); rg2.addColorStop(1, rgba(col, 0));
    cx.fillStyle = rg2; cx.fillRect(ex - r, ey - r, r * 2, r * 2);
  }
  cx.globalCompositeOperation = 'source-over';
  /* Schatten, Glow und Kontur sind schon in der Hand gezeichnet (eine Kopie statt vieler, schneller auf dem Handy) */
  cx.drawImage(h.cA, ox, oy, cw, ch);
  cx.restore();
}
/* Hände wie auf den Referenzbildern (6.5.0): gezeichnet von oben, Finger fast gestreckt, dunkle Kontur, Farbstich der Hand,
   Leuchten in der Handfarbe, Handgelenk mit zwei Unterarmlinien. Stellung und Lage kommen unverändert aus dem Planer. */
var REFH = { fwm: 0.95, wy: 8, wt: 0.1, kn: 48, ow: 0.55, afa: 1, wsoft: 0, cuff: 1 };   /* Runde 40: Hand deckt voll, breites Bündchen statt Auslauf (Runde 39 machte den Ballen durchsichtig) */   /* Runde 37: weiches Handgelenk */   /* Runde 32: Kontur etwa 1 pt statt 1,2 pt */   /* Runde 10 (Prüfer r14, Referenzhand): Handgelenk tiefer und schmaler (Soll 2,4 W) */   /* 6.5.0 Runde 3: schlankere Finger, Kontur dünner (Referenz 1 bis 1,5 px), dunkler Ärmel deckend wie im Bild */   /* 6.5.0 Runde 2: breitere Hand, kürzere Finger wie Referenz (Breite mit Daumen ~5,8 W) */   /* Referenzhand: Finger etwa 0,9 W breit, Handrücken kürzer, Handgelenk schmaler */
var SKINS = { warm: [232, 179, 148], hell: [242, 200, 174], kraeftig: [214, 156, 120] };
/* 6.5.1 Leistung (Marvins Leistungstest 12.12.: 4,8 Bilder pro Sekunde, Hände 191 ms je Bild): jede gezeichnete Hand entsteht auf einem eigenen Rechenstrang (kthandw.js).
   Die Seite schickt Stellung und Farben hin und setzt immer das zuletzt fertige Handbild ein; Lage und Drehung der Hand kommen weiter aus diesem Bild, nur der Fingerstand ist bis zu einem Handbild alt.
   Ohne Worker (alter Browser, Fehler) und bis das erste Bild da ist, zeichnet die Seite selbst wie bisher. Ändert sich nichts, wird gar nicht neu gezeichnet */
var HW = { ok: null, mode: 'main', seq: 0, w: {}, n: 0, ms: 0, frame: 0, em: 0, emN: 0, wms: [], wl: [[], []], wlo: null, rec: [], nodata: false, t0: 0, why: '' };
/* Wege: 'main' die Seite zeichnet selbst (bei mehr als 5 ms je Hand abwechselnd nur eine Hand je Bild), 'trial' der Rechenstrang wird nebenher ausprobiert,
   'worker' die Hände kommen aus dem Rechenstrang. Gewählt wird nach eigener Messung auf dem Gerät: der Rechenstrang nur, wenn er eine Hand nicht viel langsamer
   zeichnet, als die Seite bisher für ein ganzes Bild brauchte (dann ist alles andere flüssig und die Finger mindestens so schnell wie vorher) */
/* 6.5.4: Die Wahl (Seite oder Rechenstrang, klein oder fein) wird je Gerät gemerkt (14 Tage). Marvins Handy 12.12.: Seite 170 ms je Hand, nebenher 5 ms;
   die Probephase lief dort viele Sekunden mit 3 bis 6 Bildern pro Sekunde und schaltete mitten im Spiel um. Mit der gemerkten Wahl startet es gleich richtig */
function hwMem() { try { var m = JSON.parse(localStorage.getItem('kt:hwpick') || 'null'); return m && m.v === 1 && Date.now() - (m.ts || 0) < 14 * 864e5 ? m : null; } catch (e) { return null; } }
function hwSave(m) { if (/[?&](hw|lr)=/.test(location.search)) return; try { m.v = 1; m.ts = Date.now(); m.d = new Date().toLocaleDateString('de-DE'); localStorage.setItem('kt:hwpick', JSON.stringify(m)); } catch (e) {} }
function hwForget() { try { localStorage.removeItem('kt:hwpick'); } catch (e) {} }
function hwOn() {
  if (HW.ok !== null) return HW.ok;
  HW.ok = false;
  try { HW.ok = typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined' && !!OffscreenCanvas.prototype.transferToImageBitmap && !/[?&]hw=0/.test(location.search); } catch (e) { HW.ok = false; }
  if (HW.ok && /[?&]hw=1/.test(location.search)) { HW.mode = 'worker'; HW.tried = true; HW.why = 'fest eingestellt'; }   /* zum Prüfen: Rechenstrang erzwingen */
  var mem = /[?&](hw|lr)=/.test(location.search) ? null : hwMem();
  if (mem && window.KTHand && KTHand.lores) {
    if (mem.m === 'worker' && HW.ok) { HW.mode = 'worker'; HW.tried = true; HW.wlo = !!mem.lo; HW.why = 'gemerkt seit ' + mem.d + (mem.w ? ', ' + mem.w : ''); }
    else if (mem.m === 'main') { HW.tried = true; LR.slow = !!mem.slow; }
    if (mem.m === 'main' || HW.mode === 'worker') { LR.pick = !!mem.lo; LR.why = 'gemerkt seit ' + mem.d; KTHand.lores(LR.pick); }
  }
  return HW.ok;
}
function hwOff(why, keep) {
  if (!keep) { hwForget(); HW.nodata = true; }   /* Fehler oder Hänger: nichts merken, beim nächsten Start neu wählen */
  HW.ok = false; HW.why = why || ''; HW.mode = 'main';
  Object.keys(HW.w).forEach(function (k) { try { HW.w[k].terminate(); } catch (e) {} }); HW.w = {};
  ['L', 'R'].forEach(function (k) { var h = hands[k]; if (h) { h.wFly = null; h.wPend = null; h.wSig = ''; if (h.wImg) ['a', 'b', 't'].forEach(function (q) { if (h.wImg[q]) h.wImg[q].close(); }); h.wImg = null; h.sSig = ''; } });
  dirty();
}
function hwGet(hk) {
  var w = HW.w[hk]; if (w) return w;
  try { w = HW.w[hk] = new Worker('kthandw.js'); } catch (e) { hwOff('Start: ' + e); return null; }
  w.onmessage = function (e) { hwDone(hk, e.data); };
  w.onerror = function (e) { hwOff('Fehler: ' + (e && e.message)); };
  return w;
}
function hwSend(h, hk, rq) { var w = hwGet(hk); if (!w) return; h.wFly = rq; h.wFlyT = performance.now(); try { w.postMessage(rq.msg); } catch (e) { hwOff('Senden: ' + e); } }
function hwDone(hk, d) {
  var h = hands[hk];
  if (!d || d.err) { hwOff('Zeichnen: ' + (d && d.err)); return; }
  var rq = h && h.wFly && h.wFly.msg.seq === d.seq ? h.wFly : null;
  if (!h || !rq || HW.ok !== true) { ['a', 'b', 't'].forEach(function (k) { if (d[k]) d[k].close(); }); return; }
  var old = h.wImg; if (old) ['a', 'b', 't'].forEach(function (k) { if (old[k]) old[k].close(); });
  h.wImg = { a: d.a, b: d.b, t: d.t || null, sc: rq.msg.sc, fg: rq.fg };
  h.wFly = null; h.wN = (h.wN || 0) + 1; HW.n++; HW.ms += d.ms || 0; if (PERF.test) PERF.test.hw.push(d.ms || 0);
  if (HW.mode === 'trial' && h.wN > 2) { HW.wms.push(d.ms || 0); HW.wl[rq.msg.lores ? 0 : 1].push(d.ms || 0); }   /* die ersten Bilder eines Rechenstrangs sind Anlauf; 6.5.4: getrennt nach klein und fein */
  if (h.wPend) { var p = h.wPend; h.wPend = null; hwSend(h, hk, p); }
  if (HW.mode !== 'main') dirty();
}
function hwDecide() {
  if (HW.mode !== 'trial') return;
  var el = performance.now() - HW.t0, done = HW.wms.length >= 8, late = el > 5000 && (HW.wms.length >= 3 || el > 15000);   /* 6.5.4: ohne 3 Messbilder bis 15 s warten (der Rechenstrang braucht beim ersten Start Anlauf) */
  if (!done && !late) return;
  var b = HW.wms.slice().sort(function (x, y) { return x - y; }), med = b.length ? b[b.length >> 1] : 1e9, mainF = HW.em * 2;   /* bisher je Bild (beide Hände) */
  if (b.length >= 3 && med <= Math.max(30, 1.5 * mainF)) {
    var mk = lrMed(HW.wl[0]), mf = lrMed(HW.wl[1]);
    HW.wlo = !(HW.wl[0].length >= 2 && HW.wl[1].length >= 2 && mf < 0.85 * mk);   /* nebenher 'fein' nur, wenn klar schneller */
    HW.mode = 'worker'; HW.why = 'gewählt: ' + med.toFixed(0) + ' ms je Hand nebenher gegen ' + mainF.toFixed(0) + ' ms je Bild';
    var wtx = 'nebenher klein ' + (HW.wl[0].length ? mk.toFixed(1) : '-') + ' ms, fein ' + (HW.wl[1].length ? mf.toFixed(1) : '-') + ' ms je Hand';
    LR.pick = HW.wlo; LR.why = 'gemessen: ' + wtx; KTHand.lores(HW.wlo);
    hwSave({ m: 'worker', lo: HW.wlo, w: med.toFixed(0) + ' ms je Hand nebenher gegen ' + mainF.toFixed(0) + ' ms je Bild' });
  }
  else {
    hwOff((b.length ? 'Seite schneller: ' + med.toFixed(0) : 'Rechenstrang lieferte zu wenig: -') + ' ms je Hand nebenher gegen ' + mainF.toFixed(0) + ' ms je Bild', true); HW.ok = false; HW.nodata = b.length < 3;
    if (LR.pick === null) { LR.t0 = 0; LR.last = 0; LR.iv = [[], []]; }   /* die Wahl klein/fein auf der Seite beginnt neu */
    else if (!HW.nodata) hwSave({ m: 'main', lo: LR.pick, slow: LR.slow });
  }
}
/* 6.5.2: Rechenart der Hände selbst wählen. 'klein': weiche Ebenen in halber oder viertel Auflösung, fertige Hautverläufe (am Rechner deutlich schneller);
   'fein': alles in voller Auflösung wie 6.5.0. Beide sehen gleich aus (mittlere Abweichung unter 1 von 255). Welche auf einem Gerät flüssiger läuft,
   hängt davon ab, ob es die Hände mit dem Prozessor oder dem Grafikchip zeichnet; deshalb misst die App beim Spielen den Abstand der Bilder in beiden
   abwechselnd (je 1,2 s, nach 2,5 s Anlauf) und bleibt bei der schnelleren. 'fein' nur, wenn sie klar schneller ist (unter 85 %) */
var LR = { t0: 0, last: 0, fr: -1, skip: 0, iv: [[], []], pick: null, why: '', slow: false };
function lrMed(a) { var b = a.slice().sort(function (x, y) { return x - y; }); return b.length ? b[b.length >> 1] : 0; }
function lrTick() {
  if (LR.pick !== null || !window.KTHand || !KTHand.lores || HW.mode !== 'main') return;
  var now = performance.now();
  if (v.paused && !S.demo) { LR.last = 0; return; }
  if (!LR.t0 || !LR.last) { if (!LR.t0) LR.t0 = now; LR.last = now; return; }
  var d = now - LR.last; LR.last = now;
  var el = now - LR.t0; if (el < 2500) return;
  var k = Math.floor((el - 2500) / 1200);
  if (k >= 4 || /[?&]lr=[01]/.test(location.search)) {
    var a = lrMed(LR.iv[0]), b = lrMed(LR.iv[1]), fx = location.search.match(/[?&]lr=([01])/);
    LR.pick = fx ? fx[1] === '1' : !(LR.iv[1].length >= 3 && LR.iv[0].length >= 3 && b < 0.85 * a);
    KTHand.lores(LR.pick); LR.slow = Math.min(a || 1e9, b || 1e9) > 22;
    LR.why = fx ? 'fest eingestellt' : 'gemessen: klein ' + a.toFixed(0) + ' ms, fein ' + b.toFixed(0) + ' ms je Bild';
    if (!HW.nodata && (!hwOn() || HW.tried || !(HW.em > 6 || LR.slow))) hwSave({ m: 'main', lo: LR.pick, slow: LR.slow });   /* 6.5.4: kein Rechenstrang mehr zu probieren */
    ['L', 'R'].forEach(function (q) { if (hands[q]) hands[q].sSig = ''; });
    return;
  }
  var lo = k % 2 === 0;
  if (KTHand.lores() !== lo) { KTHand.lores(lo); LR.skip = 2; ['L', 'R'].forEach(function (q) { if (hands[q]) hands[q].sSig = ''; }); return; }
  if (LR.skip > 0) { LR.skip--; return; }
  if (d > 0 && d < 1000) LR.iv[lo ? 0 : 1].push(d);
}
function handImage(h, hk, sc, pose, RO, tint, col, fgS) {
  if (LR.fr !== HW.frame) { LR.fr = HW.frame; lrTick(); }
  var W0 = h.cA.width, H0 = h.cA.height;
  var sig = JSON.stringify(pose) + '|' + JSON.stringify(tint) + '|' + JSON.stringify(RO.fade) + '|' + RO.arm + '|' + RO.ow + '|' + RO.rim + '|' + RO.glow + '|' + RO.mir + '|' + h.palK + '|' + col + '|' + sc + '|' + W0 + 'x' + H0;
  if (hwOn() && HW.mode !== 'main' && hands[hk] === h) {
    if (h.wFly && performance.now() - h.wFlyT > (!h.wN ? 10000 : HW.mode === 'trial' ? 6000 : Math.max(2500, 5 * HW.ms / Math.max(1, HW.n)))) hwOff('hängt');   /* 6.5.2: Grenze wächst mit der gemessenen Zeit je Handbild */   /* das erste Bild braucht Anlauf (am Rechner gut 2 s) */   /* Rechenstrang hängt: die Seite zeichnet wieder selbst */
    else {
      if (sig !== h.wSig) {
        h.wSig = sig;
        var rq = { msg: { seq: ++HW.seq, w: W0, h: H0, sc: sc, x0: HBOX.x0, y0: HBOX.y0, HA: HA, pose: pose, O: RO, tint: tint, col: col, lores: HW.mode === 'trial' ? HW.seq % 2 === 0 : HW.wlo !== null ? HW.wlo : KTHand.lores() }, fg: fgS };   /* 6.5.4: in der Probe abwechselnd klein und fein */
        if (h.wFly) h.wPend = rq; else hwSend(h, hk, rq);
      }
      hwDecide();
      if ((HW.mode === 'worker' || HW.mode === 'trial') && h.wImg) return h.wImg;   /* 6.5.4: schon während der Probe, die Seite zeichnet dann nicht mehr selbst */
    }
  }
  /* auf der Seite zeichnen. Unverändert: das letzte Bild bleibt. Teuer (über 5 ms je Hand): abwechselnd nur eine Hand je Bild */
  var alt = (HW.em > 5 || LR.slow) && h.sImg && h.sImg.sc === sc && h.sImg.a.width === W0 && (HW.frame & 1) !== (hk === 'L' ? 0 : 1);
  if ((sig !== h.sSig || !h.sImg) && !alt) {
    var t0 = performance.now(), A = h.xA;
    A.setTransform(1, 0, 0, 1, 0, 0); A.clearRect(0, 0, W0, H0);
    A.setTransform(sc, 0, 0, sc, -HBOX.x0 * sc, -HBOX.y0 * sc); A.imageSmoothingEnabled = true; A.translate(-HA[0], -HA[1]);
    KTHand.drawRef(A, h.xB, h.xL, pose, RO);
    var t = null;
    if (tint.length) {
      if (!h.cT || h.cT.width !== W0 || h.cT.height !== H0) { h.cT = document.createElement('canvas'); h.cT.width = W0; h.cT.height = H0; h.xT = h.cT.getContext('2d'); }
      KTHand.tint(h.xT, h.cA, tint, col); t = h.cT;
    }
    h.sSig = sig; h.sImg = { a: h.cA, b: h.cB, t: t, sc: sc, fg: fgS };
    if (!v.paused || S.demo) {
      var dtm = performance.now() - t0; HW.emN++; HW.em = HW.emN < 4 ? dtm : HW.em * 0.85 + dtm * 0.15; HW.rec.push(dtm); if (HW.rec.length > 4) HW.rec.shift();
      if (HW.mode === 'main' && ((LR.pick !== null && HW.emN > 20 && (HW.em > 6 || LR.slow)) || (HW.emN >= 6 && Math.min.apply(null, HW.rec) > 30)) && hwOn() && !HW.tried) { HW.tried = true; HW.mode = 'trial'; HW.t0 = performance.now(); HW.wms = []; HW.wl = [[], []]; }   /* 6.5.4: sind die letzten 4 Handbilder alle über 30 ms, sofort probieren, ohne erst klein/fein zu messen */
    }
  }
  return h.sImg;
}
/* 13.12. (Marvin, Karte nach der TikTok-Auswertung: Variante B): Hände zu 80 % deckend, die leuchtende Taste ist unter dem Finger zu sehen wie im Klavier-Tutorial von PianosTutorials. Schalter „Hände durchscheinend“, Standard an */
function HTHRU() { return S.set.hthru === false ? 1 : 0.8; }
/* 14.12. Licht und Glut um die Hände (Thread „Baue Licht und Glut um die Hände“, kthandfx.js): nur lesen, nichts an den Händen ändern.
   Kontaktstellen aus den klingenden Noten: Taste in der Perspektive der Referenz-Bühne, Höhe dort, wo die Kuppen liegen.
   S.set.hfx: '' / false = aus (Standard), true/'K' nur Lichtpunkt und Funken unter der echten Kuppe (15.12.), 'A'/'B'/'C' mit Schein (verloren blind). HFXP = Stellschrauben zum Abgleich mit den Handbildern. */
var HFXP = { ty: 0.3, tyP: 0.05, hy: 1.15 }, HFXT = { tips: [], hands: [] };
function hfxDraw(active, CX, kw, dpr, W, H) {
  if (!S.set.fx || !RSTG.kh) return;
  var parts = S.set.hspr === true && (S.set.hpart === 'A' || S.set.hpart === 'B' || S.set.hpart === 'C' || S.set.hpart === 'D'), yT = RSTG.kt + RSTG.kh * (parts ? HFXP.tyP : HFXP.ty), tips = HFXT.tips, hs = HFXT.hands, now = T();
  tips.length = 0; hs.length = 0;
  var RT = parts && RSTG.tips, y0 = HL.y || 0, st = HFXT.st || (HFXT.st = { L: [-9, -9, -9, -9, -9], R: [-9, -9, -9, -9, -9], p: { L: [0, 0, 0, 0, 0], R: [0, 0, 0, 0, 0] } });
  if (RT) ['L', 'R'].forEach(function (hk) {   /* 15.12. echte Kuppen der Teile-Hand (CSS-Punkte der Ebene, oben = HL.y) */
    var A = RT[hk]; if (!A || (S.focus !== 'B' && S.focus !== hk)) return;
    for (var i = 0; i < 5; i++) { var q = A[i]; if (!q) continue; var pr = q[2] || 0;
      if (pr > 0.5 && st.p[hk][i] <= 0.5) st[hk][i] = nowS; st.p[hk][i] = pr;
      if (pr > 0.05) tips.push({ id: hk + i + ':' + st[hk][i].toFixed(3), x: q[0], y: q[1] + y0, col: q[3] || COLS[hk].rgb, age: nowS - st[hk][i], held: pr > 0.5, pr: pr }); }
  });
  for (var ap in active) {
    if (RT) break;   /* Kuppen bekannt: Licht nicht mehr aus der Taste */
    var n = active[ap]; if (!n || !n.h || (S.focus !== 'B' && S.focus !== n.h)) continue;
    var x = RSTG.PSX ? RSTG.PSX(CX(+ap), yT) : CX(+ap);
    tips.push({ id: ap + ':' + n.s, x: x, y: yT + (isBlack[+ap] ? -RSTG.kh * 0.12 : 0), col: COLS[n.h].rgb, age: now - n.s, held: n.e > now + 0.02 });
  }
  ['L', 'R'].forEach(function (hk) {
    var h = hands[hk]; if (h.X == null || (S.focus !== 'B' && S.focus !== hk) || !RSTG.X) return;
    var yH = RSTG.kt + RSTG.kh * HFXP.hy; hs.push({ x: RSTG.PSX ? RSTG.PSX(RSTG.X(h.X, hk), yH) : RSTG.X(h.X, hk), y: yH, col: COLS[hk].rgb });
  });
  KTHandFX.draw(cx, { cv: cv, dpr: dpr, y0: HL.y || 0, W: W, H: H, kw: kw, kt: RSTG.kt, kb: RSTG.kb, t: nowS, lvl: ST3.on ? ST3.lvl : 2, noStar: parts, theme: THM.key, var: typeof S.set.hfx === 'string' ? S.set.hfx : 'K', hands: hs, tips: tips });
}
/* 14.12. Echte Hände: fertige Bilder (Blender-Hand, mit lokaler Bild-KI zu echter Haut veredelt, ktrefh.js). Lage aus demselben Handplaner
   wie die gezeichnete Hand: die Mitte der Fingerspitzen von Zeige-, Mittel- und Ringfinger liegt dort, wo die Finger des Planers liegen;
   welche Finger gedrückt sind, wählt das Bild (32 Stellungen), Wechsel mit 70 ms Überblendung */
/* 22.12. Weiche Hand (Marvin 22.12. 10:50 Berlin: „unflüssig, springen mit den fingern, der hand hin und her … ‚schnallt‘ so auf anstatt entspannt auf und zu zu gehen“):
   ein gemaltes Bild auf einem Netz mit 15 Gliedern, Weg der Hand für das ganze Stück vorausgeplant (kthandweich.js). Ersetzt den Wechsel zwischen acht fertigen Haltungen.
   Für alle an, seit 22.12. 13:15 Berlin schlanker und heller (Marvin 12:11: „wie ‚würste‘“, danach „c mischung“). Rückfall auf die gemalte Hand davor: S.set.hw22 = false, für einen Aufruf ?weich=0. Beide Hände werden gesammelt und in weichFlush in einem Zug gezeichnet. */
var WH_AUS = /[?&]weich=0/.test(location.search), WHQ = [], WHW = 0, WHT = { s: -1, ms: 0 }, WHF = { x: 1, y: 1, rot: 1, tilt: 1, roll: 1 };
/* 23.12. geplante Kamera (cam23) und klare, dunkle Bühne (klar23) aus App-PR 79, jetzt mit der gemalten Hand. Für alle an seit 6.6.40 (Marvins Karte 23.12. 23:12 Berlin: „A, ruhig, live schalten“).
   Rückfall auf 6.6.39: S.set.neu23 = false (einzeln cam23, klar23), für einen Aufruf ?neu23=0, ?cam23=0 oder ?klar23=0. blitz23 bleibt aus: Variante B mit kräftigem Blitz beim Anschlag, nur zum Ansehen mit ?blitz23=1 */
var N23Q = {}; location.search.replace(/[?&](neu23|cam23|klar23|blitz23)=([01])/g, function (_, k, w) { N23Q[k] = w === '1'; });
/* klar23: die Verläufe über und unter der Bühne in der dunklen Farbe des Themas statt immer violett */
var KL23 = { an: false, th: '' };
function klarRand(an, th) {
  KL23.an = an; KL23.th = th; var el = document.documentElement, f = an ? { glut: '7,3,3', mondnacht: '4,7,18', kristall: '13,8,26', teich: '9,12,18', klassik: '6,5,12' }[th] : '';
  el.classList.toggle('kt-klar23', an); ['--swT', '--swB'].forEach(function (k) { if (f) el.style.setProperty(k, f); else el.style.removeProperty(k); });
}
function on23(k) { return N23Q[k] != null ? N23Q[k] : N23Q.neu23 != null ? N23Q.neu23 : S.set[k] !== false && S.set.neu23 !== false; }
var WHERS = false;   /* Ersatzhand gebraucht, weil die weiche Hand nicht lädt */
function handGrob() { return weichOn() && RSTON && !WHERS; }   /* nur solange wirklich die weiche Hand gezeichnet wird, die Ersatzhand braucht die genaue Lage */
function weichOn() { return !WH_AUS && S.set.hw22 !== false && S.set.hspr === true && S.set.hpart === 'D' && hpOn() && !!window.KTHandWeich && KTHandWeich.Q.st >= 0; }
/* Bahn einer Hand für das ganze Stück, neu nur bei anderen Noten oder deutlich anderem Tastenformat. Lange Stücke in Häppchen von 4 ms je Bild */
function weichPlan(h, hk, hr) {
  var PL = handPlans(), P = h.wP, neu = h.wK !== PL.nk || h.wN !== S.notes || P && Math.abs(hr / P.hr - 1) > 0.12;
  if (!neu) { if (h.wG || h.wJ) weichMehr(h); return h.wP; }
  var frisch = !P || h.wN !== S.notes; h.wK = PL.nk; h.wN = S.notes; h.wG = h.wJ = null; var A = [], sm = 0, sn = 0;
  S.notes.forEach(function (n) { if (!n.hf || n.h !== 'L' && n.h !== 'R') return; var u = keyU(n.p); sm += u; sn++; if (n.h === hk) A.push({ s: n.s, e: n.e, u: u, bl: isBlack[n.p], f: n.hf - 1, o: n }); });
  var q = [A, hk === 'R' ? 1 : -1, sn ? sm / sn : 0, hr]; if (A.length <= 24 || A.length <= 90 && (WHS.aus || !window.Worker)) return h.wP = KTHandWeich.plan.apply(null, q);
  h.wQ = q; if (!weichStrang(h, q)) h.wG = KTHandWeich.planG.apply(null, q); return weichNah(h, frisch);
}
/* langes Stück: sofort nur die Umgebung der Stelle (oder die nächstliegenden Töne, wenn die Hand gerade lange pausiert), der Rest über die nächsten Bilder */
/* 25.12. (Marvin: „das hängt manchmal zurück, buggt“): der ganze Weg wird in einem eigenen Strang gerechnet (kthandplan.js), die Seite zeichnet solange ungestört weiter.
   Geht das nicht, rechnet sie wie vorher selbst in Häppchen. ?strang=0 schaltet ab */
var WHS = { w: null, id: 0, h: {}, aus: /[?&]strang=0\b/.test(location.search) };
function weichStrang(h, q) {
  if (WHS.aus || !window.Worker) return false;
  /* rechnet er noch an einem alten Stück: neu anfangen. Was noch gebraucht wird, bekommt er gleich wieder */
  var alt = false, neu = [h.wJ = ++WHS.id], id; WHS.h[h.wJ] = { h: h, q: q, ab: performance.now() };
  for (id in WHS.h) if (WHS.h[id].h.wJ !== +id) { delete WHS.h[id]; alt = true; }
  if (alt && WHS.w) { WHS.w.terminate(); WHS.w = null; neu = Object.keys(WHS.h); }
  if (!WHS.w) {
    try { WHS.w = new Worker('kthandplan.js' + (window.KTHand3d && KTHandWeich === KTHand3d ? '' : '?hand=alt')); } catch (e) { weichStrangWeg(e); return true; }
    WHS.w.onmessage = function (e) {
      var m = e.data, j = WHS.h[m.id], k = j && j.h; if (m.err) { weichStrangWeg(m.err); return; }
      delete WHS.h[m.id]; if (!j || k.wJ !== m.id) return;   /* inzwischen anderes Stück */
      if (m.P) { j.q[0].forEach(function (n) { n.o._los = null; }); m.P.F.forEach(function (L) { L.forEach(function (c) { c.o = j.q[0][c.o].o; c.o._los = c.e; }); }); }
      k.wJ = k.wQ = null; k.wP = m.P; dirty();
    };
    WHS.w.onerror = function (e) { if (e.preventDefault) e.preventDefault(); weichStrangWeg(e.message); };
  }
  try {
    neu.forEach(function (n) { var q = WHS.h[n].q; WHS.w.postMessage({ id: +n, N: q[0].map(function (n) { return { s: n.s, e: n.e, u: n.u, bl: n.bl, f: n.f }; }), sd: q[1], mid: q[2], hr: q[3], HP: KTHandWeich.HP }); });
  } catch (e) { weichStrangWeg(e); }
  return true;
}
function weichStrangWeg(warum) {   /* Strang fällt aus: offene Aufträge rechnet die Seite selbst */
  WHS.aus = true; WHS.err = String(warum || ''); if (WHS.w) { try { WHS.w.terminate(); } catch (e) {} WHS.w = null; }
  for (var id in WHS.h) { var h = WHS.h[id].h; if (h.wJ === +id) { h.wJ = null; h.wG = KTHandWeich.planG.apply(null, h.wQ); } } WHS.h = {}; dirty();
}
function weichNah(h, neu) {
  /* rechnet der Strang schon am ganzen Weg, reichen bis dahin die nächsten Töne: sonst stand das Bild beim Spulen 50 bis 270 ms */
  var q = h.wQ, A = q[0], t = T(), kurz = !!h.wJ && !neu, N = A.filter(function (n) { return n.e > t - (kurz ? 0.8 : 5) && n.s < t + (kurz ? 3 : 14); }); h.wA = t - (kurz ? 0.5 : 2); h.wE = t + (kurz ? 2 : 9);
  if (kurz && N.length > 24) { N = N.sort(function (a, b) { return a.s - b.s; }).slice(0, 24); h.wE = Math.max(t + 0.3, N[23].s - 0.3); }
  if (N.length < 2) N = A.slice().sort(function (a, b) { return Math.abs(a.s - t) - Math.abs(b.s - t); }).slice(0, kurz ? 12 : 40);
  return h.wP = KTHandWeich.plan(N, q[1], q[2], q[3]);
}
function weichMehr(h) {
  var a = performance.now(), t = T(), r, rec = document.body.classList.contains('recfull'); if (WHT.s !== nowS) { WHT.s = nowS; WHT.ms = 0; }
  if (h.wJ && WHS.h[h.wJ] && a - WHS.h[h.wJ].ab > 15000) weichStrangWeg('keine Antwort');
  if (rec && h.wJ) { h.wJ = null; h.wG = KTHandWeich.planG.apply(null, h.wQ); }   /* Videoaufnahme: jedes Bild mit der fertigen Bahn */
  while (h.wG && (rec || WHT.ms < 4)) { r = h.wG.next(); var b = performance.now(); WHT.ms += b - a; a = b; if (r.done) { h.wG = h.wQ = null; h.wP = r.value; return; } }
  if (t < h.wA || t > h.wE) weichNah(h); if (h.wG) dirty();
}
function drawWeichHand(h, hk, sd, col, kw, alpha) {
  if (!KTHandWeich.ready()) { KTHandWeich.start(); WHW = WHW || performance.now(); if (performance.now() - WHW > 2500) { if (!WHERS) { WHERS = true; HPL.sig = ''; } return false; } setTimeout(dirty, 120); return true; }   /* Netz lädt noch: kurz keine Hand statt einer anderen, danach die Ersatzhand */
  WHW = 0; var P = weichPlan(h, hk, RSTG.kh / kw); if (!P) return false;
  var R = KTHandWeich.hand(P, { t: T(), w: nowS, kw: kw, kt: RSTG.kt, kh: RSTG.kh, SX: function (u) { return RSTG.X(u, hk); } });
  weichUeber(h, R, P, kw); R.hk = hk; R.col = col.rgb || col; R.fx = S.set.fx !== false; R.kb = RSTG.kb; WHQ.push(R); return true;
}
/* Spulen, Wiederholen oder eine neu gerechnete Bahn: die Hand gleitet in 0,35 s hinüber, statt umzuspringen */
function weichUeber(h, R, P, kw) {
  var t = T(), l = h.wV, k, f = 0;
  if (l && l.n === S.notes && nowS - l.now < 0.3 && nowS >= l.now && Math.abs(l.kw / kw - 1) < 0.05 && (l.P !== P || Math.abs(t - l.t) > 0.25)) {
    h.wO = { now: l.now, d: {}, q: R.P.map(function (p, i) { return { yaw: l.R.P[i].yaw - p.yaw, c: l.R.P[i].c - p.c, up: l.R.P[i].up - p.up }; }) };
    for (k in WHF) h.wO.d[k] = l.R[k] - R[k];
  }
  if (h.wO) { f = 1 - clamp((nowS - h.wO.now) / 0.35, 0, 1); f = f * f * (3 - 2 * f); if (f <= 0 || nowS < h.wO.now) h.wO = null; }
  if (h.wO) { for (k in WHF) R[k] += h.wO.d[k] * f; R.P.forEach(function (p, i) { var q = h.wO.q[i]; p.yaw += q.yaw * f; p.c += q.c * f; p.up += q.up * f; }); }
  h.wV = { R: R, P: P, t: t, now: nowS, n: S.notes, kw: kw };
}
function weichFlush(dpr, a) {
  if (!WHQ.length) return; var q = WHQ; WHQ = []; if (a < 1) q.forEach(function (R) { R.alpha = (R.alpha == null ? 1 : R.alpha) * a; }); if (!KTHandWeich.paint(cx, q, dpr)) return;
  var tS = T(); q.forEach(function (R) { (RSTG.tips || (RSTG.tips = {}))[R.hk] = R.tips.map(function (p) { return [p[0], p[1] - (HL.y || 0)]; }); (RSTG.tipsH || (RSTG.tipsH = {}))[R.hk] = [nowS, tS]; (RSTG.ext || (RSTG.ext = {}))[R.hk] = null; }); RSTG.hly = HL.y || 0; RSTG.tipsT = nowS; RSTG.tipsS = tS;
}
function drawSpriteHand(h, hk, sd, col, kw, alpha) {
  if (!h.fg || !RSTG.kh || !RSTG.X) return false;
  if (weichOn() && drawWeichHand(h, hk, sd, col, kw, alpha)) return true;
  if ((S.set.hpart === 'A' || S.set.hpart === 'B' || S.set.hpart === 'C') && KTRefH.parts && drawPartHand(h, hk, sd, col, kw, alpha)) return true;
  if (S.set.hpart === 'D' && KTRefH.whole && drawWholeHand(h, hk, sd, col, kw, alpha)) return true;
  if (S.set.hpart === 'D' && KTRefH.whole && KTRefH.whole.Q && !KTRefH.whole.Q.ok && !KTRefH.whole.Q.fail) { ST3.hw = ST3.hw || performance.now(); if (performance.now() - ST3.hw < 1500) { setTimeout(dirty, 200); return true; } }   /* 22.12.: Blatt lädt noch, höchstens 1,5 s keine Hand statt einer anderen, danach die Ersatzhand */
  var mask = 0, sx = 0;
  for (var i = 0; i < 5; i++) { var f = h.fg[i], m = HAND.mcp[i]; if (f.pr > 0.45) mask |= 1 << i; if (i >= 1 && i <= 3) sx += (m[0] + Math.sin(f.th) * f.ln) / 3; }
  if (h.spM !== mask) { h.spP = h.spM == null ? mask : h.spM; h.spM = mask; h.spT = nowS; }
  var mix = clamp((nowS - (h.spT || 0)) / 0.07, 0, 1);
  var ty = RSTG.kt + RSTG.kh * RSTV.ty, x0 = RSTG.X(h.X, hk) + sd * sx * kw;
  var fr = RSTG.kb + kw * 0.95 * 0.788, d = clamp((ty - RSTG.kt) / Math.max(1, fr - RSTG.kt), 0, 1), xs = RSTG.W / 2 + (x0 - RSTG.W / 2) * (1 + RSTV.ps * d);
  var M = KTRefH.R.meta, sc = M ? kw * (1 + RSTV.ps * d) / (M.ppm * M.key_m) * RSTV.hs : 1;
  return KTRefH.draw(cx, { mask: mask, prev: h.spP, mix: mix, x: xs, y: ty, s: sc, mir: sd < 0, col: col.rgb || col, a: alpha, rim: S.set.fx !== false ? RSTV.rim : 0, glow: S.set.fx !== false ? RSTV.gl : 0 });
}
/* 14.12. (Masterprompt Referenzniveau): Hände aus Teilen (ktrefh.js parts). Jeder Finger zielt mit der Spitze auf die Stelle, an die der Handplaner
   ihn legt, wird beim Drücken eingezogen und bekommt Licht an der Kuppe. Die Hand dreht sich leicht mit dem Planer, gehaltene Finger bleiben auf der Taste.
   Schalter S.set.hpart ('' = bisherige Bilder, 'A' echte Haut, 'B' gezeichnet aus Thema 5, 'C' aus Marvins Handblatt 15.12.), Standard aus bis Marvins Okay */
var RSTP = { hs: 1.0, ty: 0.0, arm: 1, rot: 0.6, tipl: 1, rim: 0.45, tint: 0.15, tilt: -0.15, arma: 0.9, op: 1, flim: 0.2 };
function drawPartHand(h, hk, sd, col, kw, alpha) {
  var v = S.set.hpart, M = KTRefH.parts.meta(v); if (!M) { KTRefH.parts.start(v); return false; }
  var tx = [], mx = 0;
  /* Fingerspitzen wie beim Planer: Handlage um den Handwinkel gedreht (drawRefHand: rotate(-(h.a + a0))), sonst liegen die Spitzen bis zu einer Taste daneben */
  var ang = -((h.a || 0) + (HAND.a0 || 0)), ca = Math.cos(ang), sa = Math.sin(ang);
  for (var i = 0; i < 5; i++) { var f = h.fg[i], m = HAND.mcp[i], lx = m[0] + Math.sin(f.th) * f.ln, ly = m[1] + Math.cos(f.th) * f.ln; tx[i] = lx * ca + ly * sa; if (i >= 1 && i <= 3) mx += tx[i] / 3; }
  var ty = RSTG.kt + RSTG.kh * RSTP.ty, x0 = RSTG.X(h.X, hk) + sd * mx * kw;
  var fr = RSTG.kb + kw * 0.95 * 0.788, d = clamp((ty - RSTG.kt) / Math.max(1, fr - RSTG.kt), 0, 1), xs = RSTG.W / 2 + (x0 - RSTG.W / 2) * (1 + RSTV.ps * d);
  var kws = kw * (1 + RSTV.ps * d), sc = kws / (M.ppm * M.key_m) * RSTP.hs, kpx = kws / sc;
  var an = KTRefH.parts.anchor(M), rgb = col.rgb || col, F = [];
  for (var j = 0; j < 5; j++) {
    var fj = h.fg[j], l0 = HAND.c0[j] * HAND.L[j];
    F[j] = { dx: (tx[j] - mx) * kpx, r: clamp(fj.ln / Math.max(1e-3, l0), 0.85, 1.18), pr: clamp(fj.pr, 0, 1), kc: rgb };
    /* Anschlagzeit je Finger (für den kurzen Stern an der Kuppe) */
    if (!h.pst) h.pst = [-9, -9, -9, -9, -9]; if (!h.ppr) h.ppr = [0, 0, 0, 0, 0];
    if (fj.pr > 0.5 && h.ppr[j] <= 0.5) h.pst[j] = nowS; h.ppr[j] = fj.pr; F[j].st = nowS - h.pst[j];
  }
  /* Ruhende Hand nur wenig blasser (Prüfer Runde 1 und 2: „verblasst zum Geist“) */
  /* Daumen: keine eigene Taste, wenn er frei ist, dann bleibt er in seiner Bildlage */
  if (h.fg[0].pr < 0.05) F[0].dx = null;
  var fx = S.set.fx !== false;
  var PO = { v: v, x: xs, y: ty, s: sc, mir: sd < 0, col: rgb, a: RSTP.op ? 1 : 0.85 + 0.15 * alpha, arm: RSTP.arm ? (RSTG.H || 2000) / sc : 0, rim: fx ? RSTP.rim : 0, glow: fx ? RSTV.gl : 0, tipl: fx ? RSTP.tipl : 0, tint: RSTP.tint, rot: RSTP.tilt - clamp((h.a || 0) * RSTP.rot, -0.3, 0.3), arma: RSTP.arma, flim: RSTP.flim, f: F }, pok = KTRefH.parts.draw(cx, PO);
  /* 15.12. Kuppen in Bildschirmpunkten für andere Ebenen (Licht-Helfer: Lichtpunkt unter der echten Kuppe statt aus der Taste), window.__kt.RSTG.tips.L/R */
  (RSTG.tips || (RSTG.tips = {}))[hk] = PO.tipsScr || null; RSTG.tipsT = nowS; RSTG.tipsS = T(); if (RSTG.ext) RSTG.ext[hk] = null; (RSTG.tipsH || (RSTG.tipsH = {}))[hk] = [nowS, RSTG.tipsS];
  return pok;
}
/* 15.12. Hand D (Thread „Hände auf Referenzniveau“): ganze Hand aus Marvins Handblatt, KTRefH.whole. Lage und Finger wie bei drawPartHand
   (gleicher Handplaner), die Stellung wählt ktrefh.js nach den gedrückten Fingern. RSTW: hw Handbreite Daumen bis kleiner Finger in Tasten,
   ty Höhe der Mittelfingerkuppe auf der Taste (0 Oberkante, 1 Vorderkante), tint Bühnenlicht auf der Haut, dk Abdunkeln, sink Absenken beim Drücken */
var RSTW = { hw: 4.0, ty: 0.28, sy: 0.88, tint: 0.72, tintT: { glut: 0.72, kristall: 0.2, mondnacht: 0.6 }, tintC: { kristall: 0.06 }, rimC: 2.0, glC: 0.9, dk: 0.95, rim: 1.1, gl: 0.5, rot: 0.6, tilt: -0.12, sink: 0.06 };
/* 16.12. Thread „Hände, Finger und Effekte auf Referenz“ (Marvin: „höre nicht auf bis du das ziel erreicht hast“), gemessen neben Referenz 3, 5, 7:
   fl Finger 1,15 mal so lang wie im Handblatt (Prüfer: kurz wie ein Handschuh), sm Hautmodell 2 (farbiges Licht multipliziert, mehr Kontrast, nicht milchig),
   gf Schein folgt den Fingern, slv Ärmel schräg nach außen unten (Referenz: Ärmel aus den Ecken), Mondnacht: Haut bleibt warm, Blau nur in Saum und Schein */
var RSTW2 = { fit2: true, ext: true, fl: 1.25, sm: 2, gf: true, slv: true, slx: 0.85, hw: 5.0, ty: 0.2, tilt: -0.2, hz: 2.0, hzm: 0.45, lum: { mondnacht: 1 }, tintT: { glut: 0.42, kristall: 0.3, mondnacht: 0.22 }, tintC: { kristall: 0.14, mondnacht: 0.1 } };   /* Blindprüfer 16.12.: Hand 6 statt 4 bis 5,5 Tasten breit, Kristall nimmt das Blau zu wenig an, Mondnacht links zu satt orange */
if (S.set.hd2 !== false) { ['fit2', 'ext', 'fl', 'sm', 'gf', 'slv', 'slx', 'tilt', 'lum', 'tintT', 'tintC'].forEach(function (k) { RSTW[k] = RSTW2[k]; }); }
/* 16.12. (Marvin 13:11: „generell sieht die Klaviatur ganz komisch aus, so dünn und lang“). Gemessen an Referenz Thema 3 (gleicher Ausschnitt, 768 breit):
   Tasten laufen fast parallel (vorn höchstens 3 % breiter, hier waren es 38 %), sichtbare Länge mit Vorderkante 4,6 Tastenbreiten (hier 5,25).
   kb16: ps 0,38 → 0,08 und kh 4,5 → 3,9; Hände bleiben gleich groß und gleich weit auf den Tasten (hw und ty gleichen die schmalere Vorderseite und die
   kürzere Taste aus). S.set.kb16 = false: Klaviatur wie 6.6.13 */
var KB16 = { ps: 0.08, kh: 3.9, hw: 4.45, ty: 0.32 };
if (S.set.kb16 !== false) { RSTV.ps = KB16.ps; RSTV.kh = KB16.kh; RSTW.hw = KB16.hw; RSTW.ty = KB16.ty; }
if (S.set.hd2 !== false) { RSTW.hw = RSTW2.hw; RSTW.ty = RSTW2.ty; RSTV.hz = RSTW2.hz; RSTV.hzm = RSTW2.hzm; }   /* 16.12. Hände so groß wie in der Referenz, Klaviatur höher, mehr Boden für Hände und Ärmel (Referenz 3: Tasten bei 52 % der Bildhöhe) */
/* 20.12. VP20 (Marvin 23:15 und 23:16 UTC: „100 mal näher an die Video-Referenzen“, „die Klaviatur und die Hände sind komische Proportion“, „der Zoom und die Kameraführung nicht wie im Video“).
   Gemessen an Perfect Pair (Bild 432x768, 3 s, 26,6 s, 42 s): Klaviatur flach von vorn, 21 bis 24 weiße Tasten (gut 3 Oktaven), Taste 6,4 mal so lang wie breit,
   Hand 5 bis 6 Tasten breit und etwa so hoch wie die Taste lang. Schalter S.set.vp20 (kein UI, Standard aus = wie 6.6.24): 1 Proportionen, 2 dazu Bühne beim Spielen ohne Leisten (nur Hochformat), 3 dazu Haut wie im Video */
var VP20 = { kh: 6.9, kc: 0.36, ps: 0, nk: 19, nkx: 22, nkx2: 22, hz: 1.1, hzm: 0.45, fz: 0.25, hw: 4.8, fl: 1.04, ty: 0.34, sg: 0.5, si: 0.13 }, VPK = null;   /* Hände: Blindprüfer 20.12. „um ein Drittel zu kurz, hängen nicht unter die Tastatur“, im Video Kuppe bis Handgelenk 1,2 Tastenlängen */
var VPKV = ['kh', 'kc', 'ps', 'nk', 'nkx', 'nkx2', 'hz', 'hzm'], VPKW = ['slv', 'tint', 'gl', 'rim', 'glC', 'rimC', 'sm', 'gcol', 'sglo'];
var VP20U = /[?&]vp20=0/.test(location.search);   /* Rückfall nur für diesen Aufruf: ?vp20=0 zeigt die Spielansicht wie 6.6.25 */
if (/[?&]linie=tief\b/.test(location.search)) VP20.fz = 0.13;   /* 26.12. nur zum Vergleichen, Standard aus: Klaviatur tiefer (Boden 13 statt 25 % der Höhe, Trefferlinie bei rund 72 %). Kehrt die Aufteilung vom 20.12. um, deshalb entscheidet Marvin */
function vpLv() { return VP20U ? 0 : (S.set.vp20 | 0); }
function vpOn() { return vpLv() > 0; }
/* Handwerte gehören zum Handblatt (applyHandSheet setzt hw, fl, ty, Farben neu), darum legt vpHands sie nach jedem Blattwechsel obendrauf */
function vpHands() {
  if (!vpOn()) return;
  RSTW.hw = VP20.hw; RSTW.fl = VP20.fl; RSTW.ty = VP20.ty; RSTW.slv = false;   /* im Video keine Ärmel, das Handgelenk läuft aus */
  if (vpLv() >= 3) Object.assign(RSTW, { tint: 0, tintT: { glut: 0, kristall: 0, mondnacht: 0 }, tintC: {}, lum: {}, gl: VP20.sg, rim: 0.2, glC: VP20.sg, rimC: 0.25, sm: 3, gcol: [255, 228, 196], sglo: VP20.si, shd: { glut: 0.25, kristall: 0.25, mondnacht: 0.3 } });   /* Stufe 3: Haut wie im Video, kaum Themenfarbe auf den Händen. 21.12. (Marvin: „haut bisschen leuchten, mehr cartoon artig/glatt“): Toonhaut sm 3 und warmer Schein */
}
function applyVP20() {
  if (!VPK) { VPK = { V: {}, W: {} }; VPKV.forEach(function (k) { VPK.V[k] = RSTV[k]; }); VPKW.forEach(function (k) { VPK.W[k] = hshCopy(RSTW[k]); }); }
  VPKV.forEach(function (k) { RSTV[k] = VPK.V[k]; }); VPKW.forEach(function (k) { RSTW[k] = hshCopy(VPK.W[k]); });
  if (vpOn()) VPKV.forEach(function (k) { RSTV[k] = VP20[k]; });
  if (typeof HSH !== 'undefined' && HSH && HSH.bak) applyHandSheet(HSH.on); else vpHands();
}
applyVP20();
/* 17.12. (Marvin 10:12 UTC: „Die Hand wird noch größer und kleiner und gelutscht, und bewegt sich generell (samt den Fingern) nicht smooth“, 10:14: „nicht gleitend“).
   GL17 (Standard an, S.set.gl17 = false: wie 6.6.15): Hand D gleitet. Kamera hält ihre Breite (Vorausschau, Halten, langsames Zoomen, keine Zoom-Linse), Hand kaum noch breiter/schmaler,
   Stellungswechsel weich überblendet und mindestens 0,4 s gehalten, Druck der Finger und Absenken der Hand mit Federn. Stellschrauben: CAM17 hier, GL17 in ktrefh.js */
/* 17.12. Paket H (Marvin 15:02 UTC „neu aber bisschen mehr cartoon“, 14:57 „alles auf Referenzniveau“): Hand H, gemalt mit klarer Kontur und Tonstufen, lange Finger
   mit hohem Knöchelgrat, Blick von hinten oben wie Referenz Thema 5. Blatt „KT Handblatt Figma I Lang 17-12.png“ (Figma-Bild-KI, nur Textprompt), Zuschnitt
   tests/referenz-buehne/ganz_b.py Profil I, Herkunft in ref/LIES-MICH. Läuft im selben Werkzeug wie Hand D (hpart 'D'), nur Blatt und Stellschrauben wechseln.
   HH17 (S.set.hh17 = true schaltet Hand H ein, nur mit hd2, weil die Spreizung fit2 braucht; aus = Hand D wie 6.6.16). Standard AUS bis zur Blindprüfung und Marvins Okay.
   Runde 3 (17.12. abends): fl 1,02 (Finger sind lang gemalt; ≠ 1 hält den Weg über die Warteschlange, GL17 legt Teile nur dann vorab an), hw 5,4, wenig Fächer,
   Kuppen tiefer auf der Taste (ty 0,22), kurzer Anflug (lift). tintC: kalte Hand nimmt Blau an, tintT: warme Hand nicht zu satt (Glut 0,2: Pink der rechten Hand biss sich mit dem Feuer, Gutachter 17.12.), lum: Mondnacht weniger milchig. */
function hshCopy(v) { return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; }
var HH17 = { base: 'ref/haende-k', fl: 1.02, sy: 0.96, hw: 5.4, tilt: -0.1, fan: [0, -0.03, 0, 0.02, 0.05], lift: 0.06, prD: 110, tintC: { kristall: 0.26, mondnacht: 0.7 }, tintT: { glut: 0.2, kristall: 0.17, mondnacht: 0.13 }, lum: { mondnacht: 0.18 }, shd: { glut: 0.55, kristall: 0.6, mondnacht: 0.8 }, cs: 0.8, ty: 0.22 };
/* 17.12. abends Blindset 9 (rechte Hand in Mondnacht milchig weiß, wie Handschuh oder Aufkleber ohne Schatten): kalte Hand nimmt mehr Blau an (tintC 0,7),
   weniger weißes Durchleuchten (lum 0,18), weicher Fallschatten auf den Tasten (shd, ktrefh.js wdark). */
/* Prüfer 17.12.: Werte nicht nur beim Laden setzen und nichts teilen. HSH.bak sichert die Felder von Hand D (tiefe Kopie), applyHandSheet schaltet in beide
   Richtungen, die Zeichnung prüft je Bild, ob der Schalter sich geändert hat oder das Blatt nicht geladen werden konnte (dann zurück auf Hand D). */
var HHL = hshCopy(HH17); HHL.base = 'ref/haende-l'; HHL.tintT = { glut: 0.42, kristall: 0.3, mondnacht: 0.13 }; HHL.tintC = { kristall: 0.4, mondnacht: 0.7 };   /* Paket H Runde 5: Blatt L (Gemini, Blatt K halbrealistisch nachgemalt, gleiche Haltung). hhL: L statt K in allen Themen, Standard aus */
function hhMn() { return S.set.hhM !== false && THM.key === 'mondnacht'; }   /* Blindrunde 5 (17.12.): L schlägt D in Mondnacht bei allen drei Prüfern, Glut und Kristall nicht. Deshalb L nur in Mondnacht als Standard, Rückfall hhM:false */
var HHM = hshCopy(HHL); HHM.base = 'ref/haende-m';   /* Runde 6 (17.12. abends, Marvin: Finger gerader, wie eine echte Hand): Blatt M, lange fast gerade parallele Finger. Blindrunde 21 (17.12.): M vor 6.6.20 in Glut und Kristall, gleich in Mondnacht, darum Standard in allen Themen. Rückfall hhN:false */
var HHT = hshCopy(HHM); HHT.base = 'ref/haende-t';   /* 20.12. (Marvin 18.12. 05:39 UTC: „Finger bzw Hand bisschen mehr toon artig“): Blatt T = Blatt M als Toon (tests/referenz-buehne/toon.py: glatte Flächen, 3 Tonstufen, warme Kontur, Falten als Tuschelinien), gleiche Form und Knöchel. Rückfall tn20:false = Blatt M */
var HP22L = { kristall: { r: [70, 150, 255], g: ['60,150,255', '130,200,255', '190,225,255'] }, mondnacht: { r: [110, 130, 255], g: ['90,120,255', '150,175,255', '205,215,255'] } };   /* Randlicht und Kuppenglut in den kühlen Themen blau, Thema Glut bleibt orange (Referenz) */
var HHP = hshCopy(HH17); HHP.base = 'ref/haende-q'; HHP.tilt = 0;   /* 22.12. (Marvin 21.12. „B aber noch viel besser“, 22.12. „noch besser“): Stil B = Blatt K mit neun gemalten Haltungen (Blatt Q und R aus Marvins Gemini), die Stellung folgt dem Spielzustand (PS21) */
/* Seit 22.12. für alle an (Marvin per Karte 10:32 Berlin: „Gemalte Hand live schalten“). Rückfall auf die Hand davor (Blatt T): hp22 = false, für einen Aufruf ?hand=0. Nur die blasse Haut: hp22w = false */
var HP_AUS = /[?&]hand=0\b/.test(location.search);
function hpOn() { return !HP_AUS && S.set.hp22 !== false; }
function hhCfg() { return hpOn() ? HHP : S.set.hhN !== false ? (S.set.tn20 !== false ? HHT : HHM) : S.set.hhL === true || (S.set.hh17 !== true && hhMn()) ? HHL : HH17; }
var HSH = { keys: ['fl', 'sy', 'hw', 'ty', 'tilt', 'fan', 'lift', 'prD', 'tintC', 'tintT', 'lum', 'shd', 'cs'], bak: null, on: false, cfg: null };
function hh17() { return (hpOn() || S.set.hh17 === true || S.set.hhN !== false || hhMn()) && S.set.hd2 !== false && !(window.KTRefH && KTRefH.whole && KTRefH.whole.Q && KTRefH.whole.Q.fb === hhCfg().base); }
function applyHandSheet(on) {
  if (!HSH.bak) { HSH.bak = {}; HSH.keys.forEach(function (k) { HSH.bak[k] = hshCopy(RSTW[k]); }); }
  var C = hhCfg(); HSH.keys.forEach(function (k) { if (on) RSTW[k] = hshCopy(C[k]); else if (HSH.bak[k] === undefined) delete RSTW[k]; else RSTW[k] = hshCopy(HSH.bak[k]); });
  HSH.on = on; HSH.cfg = on ? C : null;
  vpHands();   /* VP20: Handgröße wie im Video über dem Blatt */
  if (window.KTRefH && KTRefH.whole && KTRefH.whole.base) KTRefH.whole.base(on ? C.base : 'ref/haende-d');
}
if (hh17()) applyHandSheet(true);
function GL17() { return S.set.gl17 !== false && S.set.hspr === true && S.set.hpart === 'D' && !!RSTON; }
var CAM17 = { la: 5, back: 0.6, hold: 2.5, hy: 2, w: 1.4, wo: 3, m: 1 };
var KV2L = { kh: 5.9, kc: 0.37, hz: 0.62 };   /* Blindmessung Runde 3 (17.12.): Klaviatur größer und tiefer, das leere Unterdrittel schrumpft (hängt an kv2) */
var CNAH = { back: 1.5, lead: 0.8, nk: 14, nkx: 16, fall: 0.55, soon: 0.9, la: 2.5, kh: 5.6, kc: 0.34, hz: 0.75 };   /* Tasten länger und weniger Boden: Referenz Thema 7 Trefferlinie bei 51 % der Höhe, Tasten 145 pt, Boden 75 pt */   /* Paket B nahe Kamera: 15 bis 18 Tasten, Blick auf gut die halbe Fallzeit, 0,9 s sicher im Bild, Breite aus 2,5 s Vorausschau */
function slvCol() { var b = THM.bg ? (THM.bg.rgb || THM.bg) : null; if (!b || b.length < 3) return [34, 28, 36]; return [Math.round(b[0] * 0.4 + 14), Math.round(b[1] * 0.4 + 11), Math.round(b[2] * 0.4 + 15)]; }   /* Ärmelstoff: Bodenfarbe des Themas, dunkel */
function drawWholeHand(h, hk, sd, col, kw, alpha) {
  var h17 = hh17(); if (h17 !== HSH.on || (h17 && HSH.cfg !== hhCfg())) applyHandSheet(h17);   /* auch Themenwechsel K/L */   /* Schalter im Lauf oder Ladefehler des Blatts (Prüfer 17.12.) */
  var Wh = KTRefH.whole; if (!Wh.ready()) { Wh.start(); return false; }
  var tx = [], mx = 0, prm = 0;
  var ang = -((h.a || 0) + (HAND.a0 || 0)), ca = Math.cos(ang), sa = Math.sin(ang);
  for (var i = 0; i < 5; i++) { var f = h.fg[i], m = HAND.mcp[i], lx = m[0] + Math.sin(f.th) * f.ln, ly = m[1] + Math.cos(f.th) * f.ln; tx[i] = lx * ca + ly * sa; if (i >= 1 && i <= 3) mx += tx[i] / 3; prm = Math.max(prm, clamp(f.pr, 0, 1)); }
  var gl = GL17(), dt = h.wdT == null ? 0 : clamp(nowS - h.wdT, 0, 0.1); h.wdT = nowS;
  var tS = T(); if (gl && (h.wdS == null || Math.abs(tS - h.wdS) > 0.5)) { h.wd = {}; h.wsk = null; } h.wdS = tS;   /* Sprung im Lied, Schleife: Lage und Stellung neu, nicht nachrutschen */
  if (gl) { if (h.wsk == null) { h.wsk = prm; h.wskv = 0; } else if (dt > 0) spring(h, 'wsk', prm, 12, dt); prm = clamp(h.wsk, 0, 1); }   /* 17.12. GL17: ganze Hand senkt sich weich, nicht mit jedem Anschlag ruckartig */
  var ty = RSTG.kt + RSTG.kh * (RSTW.ty + RSTW.sink * prm), x0 = RSTG.X(h.X, hk) + sd * mx * kw;
  var fa20 = S.set.fa20 !== false && S.set.fj20 !== false && gl, tyD = fa20 && h.tyTip != null && isFinite(h.tyTip) ? h.tyTip : ty;   /* FA20: Fluchtpunkt-Verzerrung dort rechnen, wo die Kuppen liegen (letztes Bild), nicht am Ankerpunkt, sonst liegen äußere Kuppen bis 0,4 Tasten daneben */
  var fr = RSTG.kb + kw * 0.95 * 0.788, d = clamp((ty - RSTG.kt) / Math.max(1, fr - RSTG.kt), 0, 1), dD = clamp((tyD - RSTG.kt) / Math.max(1, fr - RSTG.kt), 0, 1), xs = RSTG.W / 2 + (x0 - RSTG.W / 2) * (1 + RSTV.ps * dD);   /* Gegenprüfung 20.12.: Größe der Hand weiter aus dem Ankerpunkt, nur die Lage aus den Kuppen */
  var kws = kw * (1 + RSTV.ps * d), sc = RSTW.hw * kws / 255, kpx = kws / sc, rgb = (RSTW.fit2 && THM.to && THM.cur !== THM.to && THM.to[hk]) || col.rgb || col, F = [];   /* Gegenprüfung 16.12.: beim Themenwechsel gleich die Zielfarbe, sonst ein neues Sammelbild je Mischfarbe */
  for (var j = 0; j < 5; j++) { var kxj = fa20 && h.fg[j].kx != null ? (h.fg[j].kx - h.X) * sd : null; F[j] = { dx: ((kxj != null ? kxj : tx[j]) - mx) * kpx, pr: clamp(h.fg[j].pr, 0, 1), kc: rgb, up: h.fg[j].up || 0 }; }   /* FA20: Finger mit Zieltaste zielen auf deren Mitte statt auf die Kuppe des Planers */
  var fx = S.set.fx !== false;
  var cold = rgb[2] > rgb[0] + 20, tC = cold && RSTW.tintC[THM.key] != null;   /* 15.12. kalte Notenfarbe: Haut bleibt warm, das Blau sitzt im Saum (Prüfer: blaue Hand grau-lila und milchig) */
  var PO = { x: xs, y: ty, s: sc, sy: RSTW.sy, mir: sd < 0, col: rgb, a: 1, rim: fx ? (tC ? RSTW.rimC : RSTW.rim) : 0, glow: fx ? (tC ? RSTW.glC : RSTW.gl) : 0, tint: fx ? (tC ? RSTW.tintC[THM.key] : RSTW.tintT[THM.key] != null ? RSTW.tintT[THM.key] : RSTW.tint) : 0, dk: RSTW.dk,
    rot: RSTW.tilt - clamp((h.a || 0) * RSTW.rot, -0.3, 0.3), f: F, st: h.wd || (h.wd = {}), t: nowS, dt: dt, fing: S.set.wfing !== false, gl: gl,
    fl: RSTW.fl || 1, fit2: !!RSTW.fit2, sm: hpOn() && S.set.hp22w !== false && RSTW.sm === 3 ? 5 : RSTW.sm || 1,   /* HP22 Variante warme Haut (Prüfer 22.12.: Hand fast so hell wie die weißen Tasten), hp22w = false: wie vorher */ gcol: RSTW.gcol || null, sglo: fx && RSTW.sglo ? RSTW.sglo : 0, gf: !!RSTW.gf, slv: !!RSTW.slv, slx: RSTW.slx, slc: RSTW.slv ? slvCol() : null, lum: fx && RSTW.lum ? RSTW.lum[THM.key] || 0 : 0, fan: RSTW.fan || null, lift: RSTW.lift || 0, prD: RSTW.prD || 0, shd: fx && RSTW.shd ? RSTW.shd[THM.key] || 0 : 0, cs: fx && RSTW.cs ? RSTW.cs : 0 };   /* 16.12. wfing: Finger bewegen sich einzeln (Marvin verlangt), false = feste Hand wie 6.6.13 */
  /* Planer 17.12. abends (Marvin 19:31 UTC: Finger zu gebeugt, Hand soll sich dreidimensional bewegen, hoch, runter, vor, zurück, gleitend): Schalter hm3, Rückfall hm3:false.
     Fährt die Hand seitlich, hebt sich das Handgelenk und kommt der Kamera etwas näher (größer, Handrücken stärker verkürzt) und neigt sich in die Fahrtrichtung;
     beim Anschlag senkt sie sich und streckt sich nach vorn; in Ruhe atmet sie leicht. Finger 8 % länger (weniger gekrümmt). */
  if (S.set.hm3 !== false) {
    if (h.m3x == null || !(dt > 0) || Math.abs(xs - h.m3x) > kws * 6) { h.m3x = xs; h.m3v = 0; }
    else { var vK = clamp((xs - h.m3x) / dt / Math.max(1, kws), -10, 10); h.m3x = xs; h.m3v += (vK - h.m3v) * Math.min(1, dt * 5); }
    var mvA = clamp(Math.abs(h.m3v) / 3.5, 0, 1), bob = Math.sin(nowS * 1.6 + (sd < 0 ? 0 : 2.2)), rS = clamp(-h.m3v * 0.014, -0.09, 0.09);
    PO.y -= kws * (0.42 * mvA + 0.035 * bob * (1 - prm)) - kws * 0.06 * prm;
    PO.s *= 1 + 0.06 * mvA - 0.015 * prm;
    PO.sy = (PO.sy || 1) * (1 - 0.08 * mvA + 0.05 * prm + 0.012 * bob);
    PO.rot += sd < 0 ? -rS : rS;
    PO.fl = (PO.fl || 1) * 1.08;
  }
  /* 20.12. FJ20 (Marvin 18.12.: Finger, Knöchel, Handgelenk nicht anatomisch und fließend): Finger aus Gliedern, die nacheinander beugen (ktrefh.js wjoints),
     und beim Gleiten ziehen die freien Finger weich hinterher (drag, Bogenmaß im Blatt, Feder). Rückfall fj20:false = 6.6.22 */
  if (S.set.fj20 !== false && gl) {
    PO.fj = true;
    var dv = h.m3v || 0, dTg = clamp(-dv * 0.016, -0.05, 0.05) * sd * (S.set.fjDrag != null ? +S.set.fjDrag : 1);
    var wdo = h.wd || (h.wd = {}); if (h.fjd == null || !isFinite(h.fjd) || !wdo.fj) { h.fjd = 0; h.fjdv = 0; wdo.fj = 1; }   /* h.wd wird beim Sprung im Lied neu angelegt */ else if (dt > 0) spring(h, 'fjd', dTg, 7, dt);
    PO.drag = h.fjd;
    /* 20.12. FA20 (Marvin 04:31 UTC: Finger spreizen zu wenig, erreichen die Tasten nicht): jeder Finger dreht sich auf seine Taste, Gelenke beugen kräftiger, Anflug höher. Rückfall fa20:false = 6.6.23 */
    if (fa20) { PO.aimOn = true; PO.big = true; }
  }
  /* 21.12. PS21 (Chef-Auftrag 21.12., Marvins Kritik 17.12. 21:52 „spreizen sich kaum und bewegen sich kaum“): Ruhe, Oktave, Akkord und Lauf bekommen
     klar verschiedene Handposen wie im Referenzbild (ktrefh.js wpose). Schalter ps21, Standard aus bis Marvins Okay zum Bild. */
  if ((S.set.ps21 === true || hpOn()) && PO.fj) PO.ps = true;   /* HP22 braucht die Zustände aus PS21 */
  if (hpOn() && S.set.hp22w !== false && HP22L[THM.key]) { PO.rc = HP22L[THM.key].r; PO.rcg = HP22L[THM.key].g; }
  if (hpOn() && PO.fj) PO.psH = true;   /* nur mit Zuständen im geladenen Blatt (ktrefh wholeDraw) */
  if (S.set.vweit !== false && ST3.on) PO.s *= S.set.vweitH || (HSH.on && (HSH.cfg === HHM || HSH.cfg === HHT) ? 0.97 : 1.06);   /* Blindrunde 22 (17.12.): Blatt M wirkt zu groß, 0,97 nie schlechter, im Mittel +1 */   /* Planer 17.12.: bei weiterer Ansicht die Hand nur halb so stark verkleinern (Prüfer: kleinere Hände wirkten schwächer) */
  if (fa20 && PO.s > 0) for (var jf = 0; jf < 5; jf++) F[jf].dx *= sc / PO.s * (S.set.faK || 1);   /* FA20: dx war in Blattpunkten bei Größe sc gerechnet, hm3 und vweit ändern die Größe danach (Kuppen außen lagen sonst bis 0,4 Tasten daneben) */
  var ok = Wh.draw(cx, PO);
  if (fa20 && PO.tipsScr) { var tyS = 0; for (var jt = 1; jt <= 3; jt++) tyS += PO.tipsScr[jt][1] / 3; h.tyTip = tyS + (HL.y || 0); } else h.tyTip = null;
  (RSTG.tips || (RSTG.tips = {}))[hk] = PO.tipsScr || null; RSTG.hly = HL.y || 0; RSTG.tipsT = nowS; RSTG.tipsS = T(); (RSTG.tipsH || (RSTG.tipsH = {}))[hk] = [nowS, RSTG.tipsS]; RSTG.pose = RSTG.pose || {}; RSTG.pose[hk] = PO.pose; (RSTG.ext || (RSTG.ext = {}))[hk] = RSTW.ext ? PO.extScr || null : null;
  return ok;
}
function drawRefHand(h, hk, sd, col, kw, keyBot, W, H, dpr, HXU, Yd, alpha, pose) {
  var pT0 = PERF.test ? performance.now() : 0, pT1 = 0, pT2 = 0;   /* 6.5.4: Leistungstest teilt die Zeit der Seite auf */
  var U = kw * HAND.s / HKEY, sc = handCanvas(h, U, dpr);
  var y0s = keyBot - Yd * kw, yW = y0s + (468 - HA[1]) * U;   /* Handgelenk auf dem Bildschirm (ohne Drehung) */
  var pk = hk + ':' + col.join(',') + ':' + (S.set.skin || 'warm') + ':' + THM.key;
  if (h.palK !== pk) {
    h.palK = pk; h.pal = KTHand.refPalette(col, SKINS[S.set.skin] || SKINS.warm);
    /* Runde 6 (Prüfer): der dunkle Ärmel (Referenzbild) nimmt in den anderen Themen deren Bodenfarbe an, sonst wirkt er wie ein brauner Stock */
    if (THM.key !== 'glut' && THM.key !== 'klassik' && THM.bg) h.pal = Object.assign({}, h.pal, { armFill: mixc(h.pal.armFill, mixc(mixc(THM.bg, THM.ui || THM.bg, 0.14), BLACK, 0.15), 0.75) });
  }
  var RO = {
    pal: h.pal, col: col, mir: sd < 0, ow: clamp(kw * 0.12 * (REFH.ow || 1), 0.8, 2.4) / U, rim: Math.max(1.4, kw * 0.17 * dpr), glow: kw * 0.85 * dpr, ga: 0.5, fwm: REFH.fwm, wy: REFH.wy, wt: REFH.wt, kn: REFH.kn, afa: REFH.afa, wsoft: REFH.wsoft, wsa: REFH.wsa, cuff: REFH.cuff,
    arm: clamp((H - yW) / U, 20, 135), fade: [HA[1] + (H - y0s - kw * 0.7) / U, HA[1] + (H - y0s) / U]
  };
  var ox = HBOX.x0 * U, oy = HBOX.y0 * U;
  /* Tastenlicht auf den Fingern: Lage der Lichtflecken im Handbild (Bildpunkte), aus demselben Fingerstand wie das Handbild */
  var fgS = h.fg.map(function (f) { return { th: f.th, ln: f.ln, pr: f.pr }; }), tint = [], kxs = sc / U;
  if (S.set.fx !== false) for (var ki = 0; ki < 5; ki++) {
    var kf = fgS[ki]; if (kf.pr < 0.05) continue;
    var km = HAND.mcp[ki]; tint.push([((km[0] + Math.sin(kf.th) * kf.ln) * kw - ox) * kxs, (-(km[1] + Math.cos(kf.th) * kf.ln) * kw - oy) * kxs, kw * 2.2 * kxs, kf.pr]);
  }
  /* Paket C (12.12.): Hand auf der Grafikkarte (kthandgl.js): aus ihren Teilen im Grafikchip zusammengesetzt, mit echtem Licht, in einem Durchgang.
     Ohne WebGL2 oder mit ?gl=0 bleibt die gezeichnete Hand (Seite oder Rechenstrang) wie bisher */
  var useGL = S.set.handGL !== false && !/[?&]gl=0/.test(location.search) && window.KTHandGL && KTHandGL.ok();
  var im, glq = null;
  if (useGL) {
    var org = [HA[0] + HBOX.x0, HA[1] + HBOX.y0], tintP = tint.map(function (q) { return [q[0] / sc + org[0], q[1] / sc + org[1], q[2] / sc, q[3]]; });
    glq = { pose: pose, O: Object.assign({}, RO, { wt: Math.max(RO.wt || 0, 0.36), wty: 290 }), W0: h.cA.width, H0: h.cA.height, sc: sc, org: org, tint: tintP, ppt: 1 / U, wt0: RO.wt || 0 };
    var pkg = hk + '|' + h.palK + '|' + S.set.skin; if (h.glPalK !== pkg) { h.glPalK = pkg; h.glPal = KTHand.palRef(RO.pal, col, true, SKINS[S.set.skin] || SKINS.warm); } glq.pal = h.glPal;
    glq.geo = KTHand.geomRef(pose, glq.O);
    im = { a: h.cA, b: h.cB, t: null, sc: sc, fg: fgS, gl: true };
  } else im = handImage(h, hk, sc, pose, RO, tint, col, fgS);
  if (pT0) pT1 = performance.now();
  var cw = im.a.width / im.sc * U, ch = im.a.height / im.sc * U, gs = sc / im.sc, hb = im.b, hfg = im.fg;
  h.imB = hb; h.imSc = im.sc;
  cx.save();
  if (vis.split) { var x0 = hk === 'L' ? 0 : vis.a.w * kw + (vis.g || 0), x1 = hk === 'L' ? vis.a.w * kw : W; cx.beginPath(); cx.rect(x0, 0, x1 - x0, H); cx.clip(); }
  if (pT0) pT2 = performance.now();
  cx.globalAlpha = alpha;
  cx.translate(HXU(h.X, hk), y0s); cx.scale(sd, 1); cx.rotate(-(h.a + HAND.a0));
  /* Kontaktschatten und Leuchten unter gedrückten Kuppen */
  for (var ci = 0; ci < 5; ci++) {
    var cf = hfg[ci]; if (cf.pr < 0.05) continue;
    var cm = HAND.mcp[ci], ex = (cm[0] + Math.sin(cf.th) * cf.ln) * kw, ey = -(cm[1] + Math.cos(cf.th) * cf.ln) * kw, r = kw * 1.1;
    var csg = cx.createRadialGradient(ex, ey + kw * 0.12, 0, ex, ey + kw * 0.12, kw * 0.42); csg.addColorStop(0, 'rgba(12,8,30,' + (0.3 * cf.pr) + ')'); csg.addColorStop(1, 'rgba(12,8,30,0)');
    if (!(im.gl && KTHandGL.sty && KTHandGL.sty()[15])) { cx.fillStyle = csg; cx.fillRect(ex - r, ey - r, r * 2, r * 2); }   /* 13.12. Hände 2: die Grafikkarten-Hand verkürzt den gedrückten Finger und setzt ihr Kontaktlicht selbst, der dunkle Hof läge sonst als Fleck über der Kuppe */
    cx.globalCompositeOperation = 'lighter';
    var rg2 = cx.createRadialGradient(ex, ey, 0, ex, ey, r); rg2.addColorStop(0, rgba(col, 0.5 * cf.pr)); rg2.addColorStop(1, rgba(col, 0));
    cx.fillStyle = rg2; cx.fillRect(ex - r, ey - r, r * 2, r * 2);
    cx.globalCompositeOperation = 'source-over';
  }
  if (im.gl) {
    var gt0 = PERF.test ? performance.now() : 0, rg = KTHandGL.render(glq), gk = U / sc;
    if (rg) { cx.globalAlpha = alpha * HTHRU(); cx.drawImage(rg.cv, rg.sx, rg.sy, rg.sw, rg.sh, ox + rg.bx * gk, oy + rg.by * gk, rg.sw * gk, rg.sh * gk); cx.globalAlpha = alpha; }
    if (gt0) PERF.test.gl = (PERF.test.gl || 0) + performance.now() - gt0;
  } else { cx.globalAlpha = alpha * HTHRU(); cx.drawImage(im.a, ox, oy, cw, ch); cx.globalAlpha = alpha; }
  /* Runde 45 (Prüfer r51: Tastenlicht auf den Händen nicht nachweisbar, Daumen über klingender blauer Taste #DCB19B wie vorher; es war nur in der 3D-Hand eingebaut, Standard ist diese gezeichnete Hand; Referenz Thema 4 und 6, Vorbildvideo): Finger auf einer klingenden Taste nehmen deren Farbe an, zur Handfläche auslaufend */
  /* 6.5.1: die Lichtflecken entstehen zusammen mit dem Handbild (KTHand.tint), hier werden sie nur noch eingesetzt */
  if (im.t) {
    cx.globalAlpha = alpha * 0.75; cx.drawImage(im.t, ox, oy, cw, ch);
    cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = alpha * 0.4; cx.drawImage(im.t, ox, oy, cw, ch); cx.globalCompositeOperation = 'source-over';
  }
  cx.restore();
  if (pT0 && PERF.test) { var pt = PERF.test.pt; pt[0] += pT1 - pT0; pt[1] += pT2 - pT1; pt[2] += performance.now() - pT2; }
}
function drawHands(t, dt, W, H, kw, hu0, keyTop, keyH, keyBot, up, nextN, CX, dpr, HXU) {
  HW.frame++;
  HKL = keyH / kw;
  var crystal = S.set.handStyle === 'crystal';
  ['L', 'R'].forEach(function (hk) {
    if (S.focus !== 'B' && S.focus !== hk) return;
    var h = hands[hk], sd = hk === 'R' ? 1 : -1, col = COLS[hk].rgb;
    var PL = handPlans()[hk], ps = planAt(PL, t);
    if (!ps) return;
    HDRAW = nowS;
    var reset = h.X == null || Math.abs(t - (h.lastT || 0)) > 0.5; h.lastT = t;
    var quick = function (q) { return q.mv && (q.d < 2.5 || q.from.arr - q.from.dep < 0.25); };
    var jump = ps.mv && ps.d > 2.5 && ps.f < 0.55 && ps.from.arr - ps.from.dep >= 0.25;     /* echtes Umsetzen mit Zeit: die Hand hebt ab */
    var psN = planAt(PL, t + 0.04) || ps, fastM = quick(psN) || quick(ps);
    var psL = fastM ? psN : (planAt(PL, t + 0.1) || ps);
    var seg = vis.split ? (hk === 'L' ? vis.a : vis.b) : null;
    /* ---- Ziele: was klingt, drückt; was gleich kommt, schwebt darüber ---- */
    var tg = [null, null, null, null, null], anyNear = false;
    up[hk].forEach(function (n) {
      if (!n.hf) return;
      var i = n.hf - 1, on = n.s <= t + 0.01 && n.e > t, soon = n.s - t, age = t - n.s, ku = keyU(n.p);
      if (seg && (ku < seg.s - 0.3 || ku > seg.s + seg.w + 0.3)) return;   /* Taste liegt nicht in der eigenen Hälfte */
      if (on || (soon > 0 && soon < 1.2)) anyNear = true;
      var w;
      if (on) {
        var fresh = age < Math.min(0.32, (n.e - n.s) * 0.85);
        if (fresh) w = 3;                                   /* gerade angeschlagen: der Finger bleibt drauf, auch wenn die Hand schon weiter will */
        else if (n.hb === ps.b && !jump) w = 1.2;           /* klingt in derselben Lage weiter: halten */
        else if (!jump) w = 0.35;                           /* klingt aus der vorigen Lage nach: halten, wenn es ohne Verrenken geht */
        else return;                                        /* große Umsetzbewegung: klingt nur noch über das Pedal */
      } else {
        if (soon <= 0 || soon > 0.36 || jump) return;
        if (n.hb !== ps.b && !(ps.mv && n.hb === ps.to)) return;
        w = soon < 0.16 ? 1 : 0.5;                          /* kommt gleich: Finger schwebt darüber, kurz vorher zählt er voll (Anschlag genau mit dem Ton) */
      }
      var yr = keyYR(n.p, i), g = { i: i, n: n, on: on, w: w, x: ku, xb: keyXb(n.p), ya: yr[0], yb: yr[1] }, c0 = tg[i];
      if (!c0 || w > c0.w || (w === c0.w && (on ? n.s > c0.n.s : n.s < c0.n.s))) tg[i] = g;
    });
    var list = tg.filter(function (g) { return g; });
    /* ---- Handlage: einmal je neuer Zielgruppe suchen, dann weich hinfahren ---- */
    var Xp = psL.P, key = list.map(function (g) { return g.i + ':' + g.n.p + ':' + g.w; }).join(',') + '|' + Math.round(Xp * 5);
    if (key !== h.optKey || reset) {
      h.optKey = key;
      var L2 = list.slice(), sol = null;
      for (var tries = 0; tries < 3; tries++) {
        sol = L2.length ? poseFor(L2, Xp, sd, jump ? 0 : ps.mv ? 0.35 : 1.6, true, reset ? null : (h.aT != null ? h.aT : h.a)) : { X: Xp, Y: Y0s(sd), a: 0, mx: 0 };
        if (sol.mx <= 0.4 || L2.length < 2) break;
        /* nicht alles erreichbar: den Ton loslassen, der am wenigsten zählt (ältester), wie ein Pianist mit Pedal */
        var worst = null; L2.forEach(function (g) { if (!worst || g.w < worst.w || (g.w === worst.w && g.n.s < worst.n.s)) worst = g; });
        L2.splice(L2.indexOf(worst), 1);
      }
      h.sol = sol;
    }
    var so = h.sol || { X: Xp, Y: Y0s(sd), a: 0 };
    /* Seitlich folgt die Hand dem Plan genau (der gleitet schon weich), dazu kommt die kleine Feinlage, die weich nachfedert */
    var offT = jump ? 0 : so.X - Xp;
    if (reset) { h.off = offT; h.offv = 0; h.Y = so.Y; h.a = so.a; h.Yv = h.av = 0; h.idle = anyNear ? 0 : 1; h.idlev = 0; h.fg = null; }
    /* ein frisch angeschlagener Ton wird noch nicht erreicht: schneller hin (sonst drückt die Taste ohne Finger) */
    var late = false, Yn = h.Y - 0.9 * HAND.s * (h.idle || 0); list.forEach(function (g) { if (g.w >= 1 && fingerTo(g.i, g.x, g.ya, g.yb, h.X, Yn, h.a, sd, null, g.xb).r > 0.25) late = true; });
    spring(h, 'off', offT, fastM || late ? 40 : 20, dt); h.X = ps.P + h.off;
    spring(h, 'Y', so.Y + (jump ? -0.35 : 0), late ? 40 : 24, dt);
    /* Neigung im Handgelenk: zwei Federn hintereinander, so fährt sie weich an und bremst weich ab (kein Ruck beim Start) */
    if (h.aT == null || reset) { h.aT = h.a; h.aTv = 0; }
    spring(h, 'aT', so.a, late ? WA2 : WA, dt); spring(h, 'a', h.aT, late ? WA2 : WA, dt);
    spring(h, 'idle', anyNear ? 0 : 1, 3.5, dt);   /* ruhende Hand tritt zurück */
    var Yd = h.Y - 0.9 * HAND.s * h.idle;
    /* ---- Finger: Richtung und sichtbare Länge federn zum Ziel ---- */
    if (!h.fg) h.fg = [0, 1, 2, 3, 4].map(function (i) { return { th: HAND.th0[i], ln: HAND.c0[i] * HAND.L[i], pr: 0 }; });
    var tips = [], dbg = [];
    for (var i = 0; i < 5; i++) {
      var fg = h.fg[i], g = tg[i], thT = HAND.th0[i] + (h.idle * 0.04 * (i - 2)), lnT = HAND.c0[i] * HAND.L[i] * (1 - 0.05 * h.idle), prT = 0, r = 0;
      /* Oktavfolge: Daumen und kleiner Finger bleiben zwischen den Oktaven gespreizt, die ganze Hand gleitet weiter */
      if (!g && (i === 0 || i === 4) && octNear(hk, t) && h.oct && h.oct[i]) { thT = h.oct[i][0]; lnT = h.oct[i][1]; }
      if (g && !g.on && (i === 0 || i === 4) && g.n.oct && h.oct && h.oct[i]) {
        /* nächste Oktave kommt: Daumen und kleiner Finger bleiben in der Spreizung, die ganze Hand fährt hin */
        thT = h.oct[i][0]; lnT = h.oct[i][1];
        var fo = fingerTo(i, g.x, g.ya, g.yb, h.X, Yd, h.a, sd, fg.y, g.xb); r = fo.r;
      } else if (g) {
        var f = fingerTo(i, g.x, g.ya, g.yb, h.X, Yd, h.a, sd, fg.y, g.xb);
        r = f.r; thT = f.th; lnT = f.ln; fg.y = f.y;
        if ((i === 0 || i === 4) && g.on && octNow(hk, g.n)) { h.oct = h.oct || []; h.oct[i] = [f.th, f.ln]; }
        fg.bk = isBlack[g.n.p] ? 1 : 0;
        if (g.on && r < 0.45) prT = 1;
        else if (g.on) { lnT *= 0.97; }                         /* kommt nicht hin: Finger hebt ab statt daneben zu drücken */
        else lnT = Math.max(HAND.cA[i] * HAND.L[i], lnT - 0.12);   /* schwebt: etwas angehoben */
        if (prT && fg.pr > 0.5) FKEY[g.n.p] = nowS;
      }
      fg.kx = g && isFinite(g.x) && (prT || !g.on) ? g.x : null;   /* Gegenprüfung 20.12.: nur Töne, die der Finger wirklich spielt oder anfliegt, vorne an weißen Tasten die breite Mitte */   /* FA20: Mitte der Zieltaste (Welt), damit die gezeichnete Kuppe genau dorthin zielt */
      var fw = g && g.on && g.w >= 3 ? 62 : 36;   /* zum frisch angeschlagenen Ton flink hin */
      spring(fg, 'th', thT, fw, dt); spring(fg, 'ln', lnT, fw, dt);
      var m = HAND.mcp[i], tp = h2w(m[0] + Math.sin(fg.th) * fg.ln, m[1] + Math.cos(fg.th) * fg.ln, h.X, Yd, h.a, sd);
      /* erst drücken, wenn die Spitze wirklich über der Taste ist, nie daneben */
      if (prT && g && Math.abs(tp[0] - keyXat(g, tp[1])) > 0.42) prT = 0;
      spring(fg, 'pr', prT, prT ? 45 : 22, dt);
      if (RSTW.lift) { if (!(fg.up >= 0)) { fg.up = 0; fg.upv = 0; } spring(fg, 'up', g && !g.on && g.n && g.n.s != null ? clamp(1 - (g.n.s - t - 0.06) / 0.22, 0, 1) : 0, 30, dt); } else fg.up = 0;   /* 17.12. Paket H: Anflug, der Finger hebt sich in den 0,28 s vor seinem Ton, nur mit lift (Hand H) und weich (Prüfer: sonst Sprung beim Tonbeginn) */
      tips.push(tp);
      if (window.__hd && g) { var rX = fingerTo(i, g.x, g.ya, g.yb, ps.P + offT, Yd, h.a, sd, null, g.xb).r, rY = fingerTo(i, g.x, g.ya, g.yb, h.X, so.Y, h.a, sd, null, g.xb).r, rA = fingerTo(i, g.x, g.ya, g.yb, h.X, Yd, so.a, sd, null, g.xb).r, rS = fingerTo(i, g.x, g.ya, g.yb, so.X, so.Y, so.a, sd, null, g.xb).r; }
      if (window.__hd) dbg.push([+fg.th.toFixed(3), +(fg.ln / HAND.L[i]).toFixed(3), g ? g.n.p : 0, g && g.on ? 1 : 0, HXU(tp[0], hk), keyBot - tp[1] * kw, g ? HXU(keyXat(g, tp[1]), hk) : 0, +r.toFixed(2), g && g.on && r >= 0.45 ? 1 : 0, +fg.th.toFixed(3), HAND.thB[i], g && window.__hd ? [+rX.toFixed(2), +rY.toFixed(2), +rA.toFixed(2), +rS.toFixed(2), +(Xp - ps.P).toFixed(2)] : 0]);
    }
    /* Finger können nicht übereinander liegen: Zeige- bis kleiner Finger halten zum Nachbarn Abstand, der freie Finger weicht aus */
    for (var it2 = 0; it2 < 2; it2++) for (var j = 1; j < 4; j++) {
      var FA = h.fg[j], FB = h.fg[j + 1], ma = HAND.mcp[j], mb = HAND.mcp[j + 1];
      var yc = Math.min(ma[1] + Math.cos(FA.th) * FA.ln, mb[1] + Math.cos(FB.th) * FB.ln);
      var xa = ma[0] + Math.tan(FA.th) * (yc - ma[1]), xb2 = mb[0] + Math.tan(FB.th) * (yc - mb[1]);
      var lack = (HAND.w[j] + HAND.w[j + 1]) * 0.5 * HAND.s * NOX - (xb2 - xa);
      if (lack <= 0) continue;
      var fa = tg[j] && tg[j].on ? 0 : 1, fb = tg[j + 1] && tg[j + 1].on ? 0 : 1;
      if (!fa && !fb) continue;
      var wa = fa / (fa + fb), wb2 = fb / (fa + fb);
      FA.th -= Math.atan(lack * wa / Math.max(0.4, yc - ma[1])); FB.th += Math.atan(lack * wb2 / Math.max(0.4, yc - mb[1]));
      FA.th = Math.max(HAND.thA[j], FA.th); FB.th = Math.min(HAND.thB[j + 1], FB.th);
      [j, j + 1].forEach(function (q) { var mq = HAND.mcp[q], fq = h.fg[q]; tips[q] = h2w(mq[0] + Math.sin(fq.th) * fq.ln, mq[1] + Math.cos(fq.th) * fq.ln, h.X, Yd, h.a, sd); });
    }
    if (window.__hd) window.__hd.push({ t: +t.toFixed(3), hk: hk, P: +ps.P.toFixed(2), px: +h.X.toFixed(2), x: HXU(h.X, hk), y: +Yd.toFixed(2), kw: kw, vs: +vis.s.toFixed(2), vw: +vis.w.toFixed(2), rot: +h.a.toFixed(3), mx: h.sol ? +(h.sol.mx || 0).toFixed(2) : 0, fx: 0, up: 0, spr: 0, fan: [0, 0, 0, 0, 0], f: dbg });
    /* ---- Zeichnen ---- */
    var S2 = function (px, py) { var w = h2w(px, py, h.X, Yd, h.a, sd); return [HXU(w[0], hk), keyBot - w[1] * kw]; };
    var alpha = 1 - 0.5 * h.idle;   /* Runde 4: ruhende Hand nicht geisterhaft (Prüfer: 20 % Deckkraft nach dem Import), Referenz "Ruhe (Schweben)" zeigt sie deutlich */
    /* ruhende Hand außerhalb des Bildes: gar nicht zeichnen (kein halber Handrand am Bildschirmrand) */
    var hsx = HXU(h.X, hk); if (h.idle > 0.6 && (hsx < -kw * 1.5 || hsx > W + kw * 1.5)) return;
    if (!crystal) { if (window.KTHand || HOK) drawPhotoHand(h, hk, sd, col, kw, keyBot, W, H, dpr, HXU, Yd, alpha); return; }
    cx.save();
    if (vis.split) { var x0 = hk === 'L' ? 0 : vis.a.w * kw + (vis.g || 0), x1 = hk === 'L' ? vis.a.w * kw : W; cx.beginPath(); cx.rect(x0, 0, x1 - x0, H); cx.clip(); }
    cx.globalAlpha = alpha;
    var hs = HAND.s, palm = PALM.map(function (p) { return S2(p[0] * hs, p[1] * hs); });
    var fingers = [0, 1, 2, 3, 4].map(function (i) {
      var m = HAND.mcp[i], fg = h.fg[i], ux = Math.sin(fg.th), uy = Math.cos(fg.th), back = (i === 0 ? 0.25 : 0.35) * hs;
      return { i: i, b: S2(m[0] - ux * back, m[1] - uy * back), e: S2(m[0] + ux * fg.ln, m[1] + uy * fg.ln), j1: S2(m[0] + ux * fg.ln * 0.45, m[1] + uy * fg.ln * 0.45), j2: S2(m[0] + ux * fg.ln * 0.74, m[1] + uy * fg.ln * 0.74), wb: HAND.w[i] * kw * hs, wt: HAND.w[i] * kw * hs * (i === 0 ? 0.84 : 0.8), pr: fg.pr };
    });
    var lw = Math.max(1.3, kw * 0.05);
    /* Schatten auf Tasten und Boden: gibt Tiefe */
    /* (ohne Weichzeichner: zwei versetzte, durchsichtige Flächen sind auf dem Handy viel schneller) */
    cx.save(); cx.fillStyle = 'rgba(4,2,16,.16)';
    [0.16, 0.3].forEach(function (o) { cx.save(); cx.translate(kw * o * 0.3, kw * o); cx.beginPath(); smoothPath(cx, palm); fingers.forEach(function (f) { fingerPath(cx, f.b, f.e, f.wb * (1 + o * 0.4), f.wt * (1 + o * 0.4)); }); cx.fill(); cx.restore(); });
    cx.restore();
    /* Leuchten unter drückenden Fingerspitzen */
    cx.globalCompositeOperation = 'lighter';
    fingers.forEach(function (f) {
      if (f.pr < 0.05) return; var rr = kw * 0.9, gr = cx.createRadialGradient(f.e[0], f.e[1], 0, f.e[0], f.e[1], rr);
      gr.addColorStop(0, rgba(col, 0.55 * f.pr)); gr.addColorStop(1, rgba(col, 0)); cx.fillStyle = gr; cx.fillRect(f.e[0] - rr, f.e[1] - rr, rr * 2, rr * 2);
    });
    cx.globalCompositeOperation = 'source-over';
    var bright = [Math.min(255, col[0] + 70), Math.min(255, col[1] + 70), Math.min(255, col[2] + 70)];
    function body(pathFn, gy0, gy1, isPalm) {
      cx.beginPath(); pathFn();
      if (crystal) {
        var gd = cx.createLinearGradient(0, gy0, 0, gy1);
        gd.addColorStop(0, 'rgba(58,48,110,.93)'); gd.addColorStop(1, 'rgba(30,24,64,.93)');
        cx.fillStyle = gd; cx.fill();
        var tint = cx.createLinearGradient(0, gy0, 0, gy1); tint.addColorStop(0, rgba(col, isPalm ? 0.22 : 0.3)); tint.addColorStop(1, rgba(col, 0.06));
        cx.fillStyle = tint; cx.fill();
        cx.strokeStyle = rgba(col, 0.22); cx.lineWidth = lw * 4; cx.stroke();   /* Glühen: breite, schwache Linie unter der scharfen */
        cx.strokeStyle = rgba(bright, 0.95); cx.lineWidth = lw; cx.stroke();
      } else {
        var sk = cx.createLinearGradient(0, gy0, 0, gy1); sk.addColorStop(0, '#F6D2B2'); sk.addColorStop(1, '#DFA47E');
        cx.fillStyle = sk; cx.fill(); cx.strokeStyle = rgba(col, 1); cx.lineWidth = lw; cx.stroke();
      }
    }
    /* Reihenfolge wie von oben gesehen: Daumen unter dem Ballen, Handfläche, dann die Finger über die Knöchel */
    var th0 = fingers[0];
    body(function () { fingerPath(cx, th0.b, th0.e, th0.wb, th0.wt); }, th0.e[1], th0.b[1], false);
    body(function () { smoothPath(cx, palm); }, palm[6][1], palm[0][1], true);
    if (crystal) {
      /* Facetten: die Handfläche bricht das Licht wie geschliffenes Glas */
      var ctr = S2(0.3 * hs, -1.9 * hs), fac = [[3, 4, 5], [5, 6, 7], [7, 8, 9], [9, 10, 11], [2, 3, 1], [11, 12, 1]];
      cx.save(); cx.beginPath(); smoothPath(cx, palm); cx.clip();
      for (var q = 1; q < palm.length - 1; q++) {
        cx.beginPath(); cx.moveTo(ctr[0], ctr[1]); cx.lineTo(palm[q][0], palm[q][1]); cx.lineTo(palm[q + 1][0], palm[q + 1][1]); cx.closePath();
        cx.fillStyle = 'rgba(255,255,255,' + (q % 2 ? 0.07 : 0.025) + ')'; cx.fill();
      }
      cx.restore();
    }
    for (var k = 4; k >= 1; k--) { var fk = fingers[k]; body(function () { fingerPath(cx, fk.b, fk.e, fk.wb, fk.wt); }, fk.e[1], fk.b[1], false); }
    if (crystal) {
      /* Glanz: ein heller Streifen auf jedem Finger und den Knöcheln, wie Licht auf Glas */
      cx.save(); cx.globalCompositeOperation = 'lighter'; cx.lineCap = 'round';
      fingers.forEach(function (f) {
        var dx = f.e[0] - f.b[0], dy = f.e[1] - f.b[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, o = f.wb * 0.22 * (hk === 'R' ? 1 : -1);
        var gs = cx.createLinearGradient(f.b[0], f.b[1], f.e[0], f.e[1]); gs.addColorStop(0, 'rgba(255,255,255,0)'); gs.addColorStop(0.55, 'rgba(255,255,255,.16)'); gs.addColorStop(1, 'rgba(255,255,255,.04)');
        cx.strokeStyle = gs; cx.lineWidth = Math.max(1.2, f.wb * 0.16);
        cx.beginPath(); cx.moveTo(f.b[0] + dx * 0.3 + nx * o, f.b[1] + dy * 0.3 + ny * o); cx.lineTo(f.b[0] + dx * 0.88 + nx * o * 0.8, f.b[1] + dy * 0.88 + ny * o * 0.8); cx.stroke();
      });
      cx.restore();
    }
    if (crystal) {
      /* leuchtende Adern: vom Handgelenk über die Knöchel bis in die Fingerspitzen */
      var v0 = S2(VEIN0[0], VEIN0[1]);
      cx.save(); cx.globalCompositeOperation = 'lighter'; cx.lineCap = 'round'; cx.lineJoin = 'round';
      fingers.forEach(function (f) {
        var m = HAND.mcp[f.i], mp = S2(m[0], m[1]), vl = Math.max(1, kw * 0.035);
        var tx = f.e[0] + (f.b[0] - f.e[0]) * 0.06, ty = f.e[1] + (f.b[1] - f.e[1]) * 0.06;
        cx.beginPath(); cx.moveTo(v0[0], v0[1]); cx.quadraticCurveTo((v0[0] + mp[0]) / 2, (v0[1] + mp[1]) / 2 - kw * 0.1, mp[0], mp[1]); cx.lineTo(f.j1[0], f.j1[1]); cx.lineTo(f.j2[0], f.j2[1]); cx.lineTo(tx, ty);
        cx.strokeStyle = rgba(col, 0.25 + 0.25 * f.pr); cx.lineWidth = vl * 4; cx.stroke();
        cx.strokeStyle = rgba(bright, 0.55 + 0.4 * f.pr); cx.lineWidth = vl; cx.stroke();
        cx.fillStyle = rgba(bright, 0.9);
        [mp, f.j1, f.j2].forEach(function (p) { cx.beginPath(); cx.arc(p[0], p[1], Math.max(1.4, kw * 0.055), 0, 6.3); cx.fill(); });
        cx.fillStyle = rgba([255, 255, 255], 0.55 + 0.45 * f.pr); cx.beginPath(); cx.arc(tx, ty, Math.max(1.6, kw * (0.07 + 0.04 * f.pr)), 0, 6.3); cx.fill();
      });
      cx.restore();
    } else {
      /* Nägel und Gelenkfalten */
      fingers.forEach(function (f) {
        var dx = f.e[0] - f.b[0], dy = f.e[1] - f.b[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nw = f.wt * 0.62, nl = Math.min(l * 0.22, f.wt * 0.9);
        var cxn = f.e[0] - ux * (nl * 0.55 + f.wt * 0.08), cyn = f.e[1] - uy * (nl * 0.55 + f.wt * 0.08);
        cx.save(); cx.translate(cxn, cyn); cx.rotate(Math.atan2(uy, ux));
        cx.fillStyle = 'rgba(255,236,224,.85)'; cx.strokeStyle = 'rgba(160,100,80,.35)'; cx.lineWidth = 1;
        cx.beginPath(); cx.ellipse(0, 0, nl / 2, nw / 2, 0, 0, 6.3); cx.fill(); cx.stroke(); cx.restore();
        cx.strokeStyle = 'rgba(150,90,60,.3)'; cx.lineWidth = Math.max(1, kw * 0.025);
        [f.j1, f.j2].forEach(function (p) { var nx = -uy * f.wb * 0.28, ny = ux * f.wb * 0.28; cx.beginPath(); cx.moveTo(p[0] - nx, p[1] - ny); cx.lineTo(p[0] + nx, p[1] + ny); cx.stroke(); });
      });
    }
    /* Unterarm verläuft nach unten ins Dunkel */
    var fy0 = S2(0.1, -2.9)[1], fy1 = S2(0.1, -4.9)[1];
    if (fy1 > fy0) { var fd = cx.createLinearGradient(0, fy0, 0, fy1); fd.addColorStop(0, 'rgba(20,17,39,0)'); fd.addColorStop(1, 'rgba(20,17,39,.95)'); cx.globalAlpha = 1; cx.fillStyle = fd; cx.beginPath(); smoothPath(cx, palm); cx.fill(); }
    cx.restore();
  });
}

/* ============ Hauptschleife ============ */
/* ============ Neue Bühne (Phase 2): Grafikchip-Ebene unter der 2D-Zeichenfläche ============ */
var ST3 = { relax: { thumb: 0, d: [0, 0, 0, 0, 0], k: [0.97, 0.9, 0.9, 0.9, 0.92], pr: [0, 0, 0, 0, 0] }, hm: { L: [1, 0, 0, 1, 0, 0], R: [1, 0, 0, 1, 0, 0] }, cv: null, ok: false, fail: false, on: false, lvl: 3, held: {}, slow: 0, P: { act: Array.from({ length: 16 }, function () { return [0, 0, 0, [0, 0, 0], 0, 0]; }), actN: 0,
  white: [[247, 243, 255], [236, 230, 250], [207, 195, 240], [182, 166, 234]], black: [[58, 48, 96], [21, 15, 46], [10, 7, 24]] } };
/* Programm der Bühne holen. Beim Vorladen auf der Startseite (still) bleibt ein Netzaussetzer ohne Folgen; braucht ein Stück die Bühne, gibt es drei Versuche. */
function st3Load() {
  if (ST3.loading || performance.now() < (ST3.again || 0)) return;
  ST3.loading = true;
  var sc = document.createElement('script'); sc.src = 'ktstage3d.js';
  sc.onload = function () { if (window.KTStage3D) dirty(); else sc.onerror(); };
  sc.onerror = function () {
    ST3.loading = false; sc.remove(); if (!ST3.want) return;
    ST3.tries = (ST3.tries || 0) + 1;
    if (ST3.tries < 3) { ST3.again = performance.now() + 2000 * ST3.tries; setTimeout(dirty, 2000 * ST3.tries + 50); return; }
    ST3.fail = true; toast('Die Effekt-Bühne konnte nicht geladen werden, die einfache Ansicht übernimmt');
  };
  document.head.appendChild(sc);
}
/* Meldung nach Grafikverlust: erst nach 3 sichtbaren Sekunden ohne Rückkehr */
function st3GoneMsg() { clearTimeout(ST3.goneT); ST3.goneT = setTimeout(function () { if (!ST3.gone) return; if (document.hidden) return st3GoneMsg(); toast('Grafik kurz gestört, die einfache Ansicht übernimmt'); }, 3000); }
function st3Ready() {
  if (ST3.fail) { if (ST3.stumm && !WARM.on && !stageCov) { ST3.stumm = false; toast('Dieses Gerät kann die Effekt-Bühne nicht zeichnen, die einfache Ansicht bleibt'); } return false; }
  if (!window.KTStage3D) { ST3.want = true; st3Load(); return false; }
  if (!ST3.cv) {
    ST3.cv = document.createElement('canvas'); ST3.cv.id = 'stage3d';
    ST3.cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
    cv.parentNode.insertBefore(ST3.cv, cv);
    ST3.cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); ST3.fail = ST3.gone = true; ST3.cv.style.display = 'none'; var T = performance.now(); ST3.lost = (ST3.lost || []).filter(function (x) { return T - x < 60000; }).concat(T); st3GoneMsg(); dirty(); });
    /* 22.12.: Android nimmt der App im Hintergrund den Grafikspeicher weg. Vorher blieb danach bis zum Neustart die flache Bühne. Der Browser meldet die Rückgabe,
       three.js lädt Bilder und Programme selbst neu, die Bühne macht einfach weiter. Meldung nur, wenn nach 3 s nichts zurückkam.
       Drei Verluste in einer Minute heißt: das Handy schafft die Bühne gerade nicht, dann bleibt die einfache Ansicht. */
    ST3.cv.addEventListener('webglcontextrestored', function () { if (ST3.lost && ST3.lost.length > 2) return; ST3.gone = false; clearTimeout(ST3.goneT); ST3.fail = false; dirty(); setTimeout(dirty, 120); });
    ST3.ok = KTStage3D.init(ST3.cv);
    try { if (ST3.ok && !/[?&]dbg=1\b/.test(location.search)) KTStage3D.dbgP().R.debug.checkShaderErrors = false; } catch (e) {}   /* 22.12.: die Fehlerabfrage je Grafikprogramm zwingt zum Warten auf den Übersetzer, nur beim Entwickeln nützlich */
    if (!ST3.ok) { ST3.fail = true; ST3.cv.style.display = 'none'; if (WARM.on) ST3.stumm = true; else toast('Dieses Gerät kann die Effekt-Bühne nicht zeichnen, die einfache Ansicht bleibt'); return false; }
  }
  if (KTStage3D.lost()) { ST3.fail = ST3.gone = true; ST3.cv.style.display = 'none'; return false; }   /* verlorener Grafikchip-Zugang: alte Bühne */
  ST3.cv.style.display = 'block';
  return true;
}
/* Effektstufe 3 hoch, 2 mittel, 1 sparsam: sinkt von selbst, wenn das Handy länger als 2 s unter 50 Bildern pro Sekunde bleibt */
function st3Level(dt) {
  if (S.set.fxq) { ST3.lvl = S.set.fxq; return; }
  if (!(dt > 0) || dt > 0.25) return;
  if (v.paused || S.demo || document.body.classList.contains('home-on') || document.hidden || (PERF.test && PERF.test.gp)) { ST3.slow = 0; return; }   /* Paket B: die Grafikprobe darf die Effektstufe nicht absenken */   /* Runde 10 (Prüfer r15): nur beim echten Spielen messen; im Hintergrund der Startseite sprang die Absenkung an und der Hinweis lag über den Kacheln */
  ST3.slow = dt > 1 / 50 ? ST3.slow + dt : Math.max(0, ST3.slow - dt * 0.5);
  if (ST3.slow > 2 && ST3.lvl > 1) { ST3.lvl--; ST3.slow = 0; }   /* 26.12. (Fund N34): still umschalten, die Meldung stand mitten im Stück über den Noten */
}
function st3Hide() { if (ST3.cv) ST3.cv.style.display = 'none'; }

/* ============ Leistung messen (Phase 0): Anzeige oben links und 30-Sekunden-Test ============ */
var PERF = { hud: false, test: null, lastTs: 0, win: { n: 0, f: 0, s: 0, h: 0, mx: 0, iv: 0, ivn: 0 }, hudT: 0 };
function perfIv(ts) {
  if (PERF.lastTs) {
    var d = ts - PERF.lastTs;
    if (d > 0 && d < 500) { PERF.win.iv += d; PERF.win.ivn++; if (PERF.test) { var G = PERF.test.gp; if (G) { if (ts - G.t > 600) G.cur.push(d); } else { PERF.test.iv.push(d); PERF.test.ivm.push(HW.mode); } } }   /* Paket B: in der Grafikprobe zählt jeder Abschnitt für sich, die erste gut halbe Sekunde nach dem Umschalten nicht */
  }
  PERF.lastTs = ts;
}
function perfRec(p0, p1, p2) {
  if (!PERF.hud && !PERF.test) return;
  var f = p2 - p0, w = PERF.win; w.n++; w.f += f; w.s += p1 - p0; w.h += p2 - p1; if (f > w.mx) w.mx = f;
  if (PERF.test) { if (PERF.test.gp) PERF.test.gp.curF.push(f); else { PERF.test.fr.push(f); PERF.test.st.push(p1 - p0); PERF.test.hd.push(p2 - p1); } }
  if (PERF.hud && p2 - PERF.hudT > 500) {
    var fps = w.ivn ? 1000 / (w.iv / w.ivn) : 0;
    $('perfhud').textContent = (fps ? fps.toFixed(0) + ' Bilder/s' : 'Ruhe') + '\nBild ' + (w.f / w.n).toFixed(1) + ' ms (max ' + w.mx.toFixed(1) + ')\nBühne ' + (w.s / w.n).toFixed(1) + '  Hände ' + (w.h / w.n).toFixed(1);
    PERF.hudT = p2; PERF.win = { n: 0, f: 0, s: 0, h: 0, mx: 0, iv: 0, ivn: 0 };
  }
}
function pct(a, q) { if (!a.length) return 0; var b = a.slice().sort(function (x, y) { return x - y; }); return b[Math.min(b.length - 1, Math.floor(q * b.length))]; }
function mean(a) { return a.length ? a.reduce(function (s, x) { return s + x; }, 0) / a.length : 0; }
/* 6.5.1: Zeichenprobe. Sechs weichgezeichnete Kopien einer Fläche, danach weiterverwendet; nur die Zeit für die Aufrufe.
   Zeichnet der Grafikchip, kostet das fast nichts; zeichnet der Prozessor, dauert es spürbar (am Rechner etwa 10 ms) */
function perfProbe() {
  try {
    var mk = function () { var c = document.createElement('canvas'); c.width = c.height = 448; return c.getContext('2d'); }, a = mk(), b = mk(), d = mk();
    a.fillStyle = '#c87'; a.beginPath(); a.arc(224, 224, 150, 0, 7); a.fill(); d.drawImage(a.canvas, 0, 0);
    var t0 = performance.now();
    for (var i = 0; i < 6; i++) { b.shadowColor = 'rgba(0,0,0,.5)'; b.shadowBlur = 6 + i * 4; b.shadowOffsetX = 1300; b.drawImage(a.canvas, -1300, 0); }
    d.drawImage(b.canvas, 0, 0);
    return performance.now() - t0;
  } catch (e) { return -1; }
}
function perfTestStart() {
  if (PERF.test) return;
  /* 26.12.: von der Startseite gestartet lief der Test unsichtbar an und erst im nächsten Stück weiter. Er misst die Spielansicht, also dort starten */
  if (S.demo || $('empty').style.display !== 'none') { toast('Öffne zuerst ein Stück und starte den Leistungstest dann von dort.'); return; }
  $('sheet').style.display = 'none';
  var started = false;
  if (!S.demo && v.paused && S.notes.length) { v.play().catch(function () {}); started = true; }
  PERF.test = { t0: performance.now(), iv: [], ivm: [], fr: [], st: [], hd: [], hw: [], pt: [0, 0, 0], tl: [], pa: [], started: started, probe: perfProbe(), gt: window.KTStage3D && KTStage3D.gpu ? KTStage3D.gpu(true) : false };
  try { navigator.getBattery && navigator.getBattery().then(function (b) { if (PERF.test) PERF.test.bat = Math.round(b.level * 100) + ' %' + (b.charging ? ', lädt' : ''); }); } catch (e) {}
  try {   /* Paket B Teil 2: lange Bilder (über 50 ms) samt verursachendem Skript, auch rückwirkend seit dem Start der App */
    var LF = PERF.test.loaf = [], lfAdd = PERF.test.lfAdd = function (es) { es.forEach(function (e) { if (LF.length < 600) LF.push({ t: e.startTime, d: e.duration, s: (e.scripts || []).map(function (x) { return [(x.sourceURL || '').split('/').pop().split('?')[0] + (x.sourceFunctionName ? ' ' + x.sourceFunctionName : '') + (x.invoker ? ' (' + String(x.invoker).slice(0, 40) + ')' : ''), x.duration]; }) }); }); }, po = new PerformanceObserver(function (l) { lfAdd(l.getEntries()); });
    po.observe({ type: 'long-animation-frame', buffered: true }); PERF.test.po = po;
  } catch (e) { PERF.test.loaf = null; }
  PERF.lastTs = 0; toast('Leistungstest läuft, knapp zwei Minuten. Bitte nichts antippen. In der zweiten Hälfte wechselt und steht das Bild kurz, das gehört zum Test.');
}
/* Paket B 12.12.: Grafikprobe nach den 30 Sekunden. Je 4 Sekunden wird ein Teil abgeschaltet, damit man auf dem Handy sieht, was die Zeit kostet:
   Grafikchip (Leuchten, Auflösung, Hintergrund, ganze Bühne) oder das Zusammensetzen der Seite (Hand-Ebene, Glasknöpfe). Danach ist alles wie vorher. */
var GP_SEG = [
  ['Normal', function () {}, function () {}],
  /* Paket B Teil 2 (Marvins Test 6.5.9: auch ohne Bühne nur 36 bis 46 Bilder/s): Grundlinie, was das Handy ohne jede Zeichenarbeit schafft */
  ['Leere Seite (nichts gezeichnet, Video läuft)', function (G) { G.fl.skip = true; }, function (G) { G.fl.skip = false; }],
  ['Leere Seite, Video angehalten', function (G) { gpVid(G, true); G.fl.skip = true; }, function (G) { G.fl.skip = false; gpVid(G, false); }],
  ['Video angehalten, alles gezeichnet', function (G) { gpVid(G, true); }, function (G) { gpVid(G, false); }],
  ['ohne Hände (nicht gerechnet)', function (G) { G.fl.noH = true; cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); }, function (G) { G.fl.noH = false; }],
  /* 13.12. Leistung 6.6.3: was die Hände-3-Teile im Grafikchip kosten (Shader-Stufen, gleiche Hand ohne diese Teile) */
  ['Hände-Shader ohne Sehnen und Außensaum (Stufe 1)', function () { if (window.KTHandGL && KTHandGL.lv) KTHandGL.lv(1); }, function () { if (window.KTHandGL && KTHandGL.lv) KTHandGL.lv(0); }],
  ['Hände-Shader wie 6.6.2 (Stufe 2)', function () { if (window.KTHandGL && KTHandGL.lv) KTHandGL.lv(2); }, function () { if (window.KTHandGL && KTHandGL.lv) KTHandGL.lv(0); }],
  ['fest 60 Bilder/s (jeden zweiten Takt auslassen, wenn der Bildschirm schneller taktet)', function (G) { G.fl.c60 = true; G.ld = 0; }, function (G) { G.fl.c60 = false; }],
  /* Paket B Teil 3 (Marvins Test ohne Energiesparen: Startseite 120 Bilder/s, Spiel 31 bis 40, Rechenzeit 5 ms): das Zusammensetzen der Seite.
     Im Spiel liegen 9 Glasknöpfe mit Unschärfe und eine weiche Maske über der ganzen Bühne; jede braucht pro Bild einen eigenen Zwischenschritt im Grafikchip. */
  ['Glasknöpfe ohne Unschärfe', function () { gpCls('kt-noglass', true); }, function () { gpCls('kt-noglass', false); }],
  ['Bühnenrand ohne weiche Maske', function () { gpCls('kt-nomask', true); }, function () { gpCls('kt-nomask', false); }],
  ['Glas und Maske beide aus', function () { gpCls('kt-noglass', true); gpCls('kt-nomask', true); }, function () { gpCls('kt-noglass', false); gpCls('kt-nomask', false); }],
  ['Bühne mit 1,5 Pixeln je Punkt (statt 2)', function () { KTStage3D.probe({ pr: 0.75 }); }, function () { KTStage3D.probe({ pr: 1 }); }],
  ['Hand-Ebene mit 2 Pixeln je Punkt (statt ' + Math.min(window.devicePixelRatio || 1, 3).toFixed(1).replace('.', ',') + ')', function () { gpHL(2, true); }, function () { gpHL(null, true); }],
  ['Hand-Ebene groß über die ganze Bühne (wie bis 6.6.1)', function () { gpHL(null, false); }, function () { gpHL(null, true); }],
  ['ohne Bühnenbild-Hintergrund', function () { KTStage3D.probe({ bg: false }); }, function () { KTStage3D.probe({ bg: true }); }],
  ['alles Sparsame zusammen (Glas, Maske, Bühne 1,5, Hand-Ebene 2 und nur unten)', function () { gpCls('kt-noglass', true); gpCls('kt-nomask', true); KTStage3D.probe({ pr: 0.75 }); gpHL(2, true); },
    function () { gpCls('kt-noglass', false); gpCls('kt-nomask', false); KTStage3D.probe({ pr: 1 }); gpHL(null, true); }],
  ['Bühne zeichnet gar nicht', function () { KTStage3D.probe({ skip: true }); }, function () { KTStage3D.probe({ skip: false }); }],
  ['Normal (nochmal am Ende, zeigt ob das Handy warm wird)', function () {}, function () {}]
];
function gpCls(c, on) { document.documentElement.classList.toggle(c, on); }
/* Hand-Ebene umstellen: weniger Pixel je Punkt und/oder nur der Streifen bei den Händen (seit 6.6.2 Standard, false = große Ebene) */
function gpHL(pr, band) {
  HL.pr = pr; HL.auto = band !== false && !/[?&]hl=0/.test(location.search);   /* 6.6.2: band = Hand-Ebene nur bei den Händen (Standard), false = große Ebene wie bis 6.6.1 */
  HL.force = true;   /* beim nächsten Bild neu anlegen */
  dirty();
}
/* Video für einen Abschnitt anhalten, die Zeit läuft dann von der App weiter (wie in der Demo); danach an derselben Stelle weiter */
function gpVid(G, on) {
  if (on) { G.vt0 = T(); G.vts = performance.now(); G.fl.vid = true; if (!v.paused) { v.pause(); G.vp = true; } return; }
  G.fl.vid = false; TOV = null;
  if (G.vp) { G.vp = false; try { v.currentTime = Math.max(0, G.vt0 + (performance.now() - G.vts) / 1000 - S.set.sync / 1000); } catch (e) {} v.play().catch(function () {}); }
}
/* Bildabstände in Klassen: Bildschirmtakt 120 Hz (8,3 ms), 60 Hz (16,7), ein Takt zu spät bei 120 Hz (25), ein Bild ausgelassen bei 60 Hz (33), mehr */
function ivHist(iv) {
  if (!iv.length) return '-';
  var B = [0, 0, 0, 0, 0, 0], L = [12, 18.5, 21, 29, 38];
  iv.forEach(function (d) { var k = 0; while (k < L.length && d >= L[k]) k++; B[k]++; });
  return ['8', '17', '20', '25', '33', 'länger'].map(function (n, i) { return n + ':' + Math.round(100 * B[i] / iv.length); }).join(' ') + ' %';
}
function gpStep(ts, T0) {
  var G = T0.gp;
  if (!G) {
    if (!window.KTStage3D || !KTStage3D.probe || !ST3.on) return false;   /* ohne neue Bühne keine Grafikprobe */
    G = T0.gp = { i: 0, t: ts, cur: [], curF: [], res: [], fl: {}, g0: KTStage3D.gpuRead() };
    GP_SEG[0][1](G); return true;
  }
  if (ts - G.t < 4000) return true;
  var gr = KTStage3D.gpuRead();
  G.res.push({ n: GP_SEG[G.i][0], iv: G.cur, f: G.curF, gb: gr.b, gm: gr.m });
  GP_SEG[G.i][2](G);
  G.i++; G.cur = []; G.curF = []; G.t = ts;
  if (G.i >= GP_SEG.length) return false;
  GP_SEG[G.i][1](G); dirty(); return true;
}
function perfTestTick(ts) {
  var T0 = PERF.test;
  if (ts - T0.t0 < 30000) return;
  if (!T0.g30) T0.g30 = window.KTStage3D && KTStage3D.gpuRead ? KTStage3D.gpuRead() : { b: [], m: [] };
  if (gpStep(ts, T0)) return;
  if (window.KTStage3D && KTStage3D.gpu) KTStage3D.gpu(false);
  try { if (T0.po) { T0.lfAdd(T0.po.takeRecords()); T0.po.disconnect(); } } catch (e) {}
  PERF.test = null; if (T0.started) v.pause();
  var iv = T0.iv, mi = mean(iv), drop = iv.filter(function (d) { return d > 20; }).length;
  var lines = [
    'Klavando ' + VERSION + (/fidg0\.github\.io$/i.test(location.hostname) ? '' : ' (Testfassung, ' + location.hostname + ')') + ', Leistungstest ' + Math.round((performance.now() - T0.t0) / 1000) + ' s (30 s Spiel, danach Proben)',
    'Gerät: ' + navigator.userAgent.replace(/\s+/g, ' ').slice(0, 160),
    'Bildschirm: ' + innerWidth + ' x ' + innerHeight + ' bei Pixeldichte ' + (devicePixelRatio || 1).toFixed(2),
    'Thema: ' + THM.key + ', Effekte ' + (S.set.fx ? 'an' : 'aus') + ', Hände ' + (S.set.hands ? 'an' : 'aus') + ', ' + (S.demo ? 'Demo' : S.notes.length + ' Töne'),
    'Bilder pro Sekunde: Mittel ' + (mi ? (1000 / mi).toFixed(1) : '-') + ', schlechteste 5 %: ' + (iv.length ? (1000 / pct(iv, 0.95)).toFixed(1) : '-'),
    'Ruckler (Abstand über 20 ms): ' + drop + ' von ' + iv.length + ' Bildern (' + (iv.length ? (100 * drop / iv.length).toFixed(1) : '0') + ' %)',
    'Rechenzeit pro Bild: Mittel ' + mean(T0.fr).toFixed(2) + ' ms, 95 % unter ' + pct(T0.fr, 0.95).toFixed(2) + ' ms, max ' + pct(T0.fr, 1).toFixed(2) + ' ms',
    'davon Bühne ' + mean(T0.st).toFixed(2) + ' ms, Hände ' + mean(T0.hd).toFixed(2) + ' ms (Budget 16,67 ms)',
    'Zeichenprobe: ' + T0.probe.toFixed(2) + ' ms (über 4 ms: die Hände zeichnet der Prozessor, darunter der Grafikchip)',
    'Hände: ' + ({ main: 'die Seite zeichnet selbst', trial: 'Rechenstrang wird ausprobiert', worker: 'Rechenstrang nebenher' })[HW.mode] + ', Seite je Hand ' + HW.em.toFixed(1) + ' ms' + (HW.why ? ' (' + HW.why + ')' : ''),
    'Handzeichnung: ' + (LR.pick === null ? 'Wahl läuft noch (' + (KTHand.lores() ? 'klein' : 'fein') + ')' : (LR.pick ? 'klein gerechnet' : 'fein gerechnet') + ', ' + LR.why) + (LR.slow ? ', Hände abwechselnd' : '') + (function () { var f = KTHand.fsp ? KTHand.fsp() : null; return f && f.hit + f.neu > 0 ? ', Finger-Bausteine ' + Math.round(100 * f.hit / (f.hit + f.neu)) + ' % wiederverwendet (' + f.len + ' gespeichert, ' + f.mb + ' MB)' : ''; })(),
    (function () {   /* 13.12. Leistung 6.6.3: ob die Grafikchip-Hand läuft, auf welcher Stufe, und warum nicht */
      if (!window.KTHandGL || !KTHandGL.diag) return 'Grafikchip-Hand: nicht geladen';
      var d = KTHandGL.diag(), nf = Math.max(1, T0.fr.length);
      return 'Grafikchip-Hand: ' + (d.ok ? 'an, Stufe ' + d.lv + ['', ' (ohne Sehnen und Außensaum)', ' (wie 6.6.2)'][d.lv] : 'aus (' + d.why.slice(0, 160) + ')') + ', im Test ' + ((T0.gl || 0) / nf).toFixed(2) + ' ms je Bild'
        + ', übersetzt in ' + d.cms.toFixed(0) + ' ms, Kontext verloren ' + d.lost + ' mal, Aufbau ' + d.tries + ' mal' + (d.errs.length ? ', Meldungen: ' + d.errs.join(' | ') : '') + '; Chip ' + (d.ren || '-') + ', ' + d.mfu + ' Uniform-Zeilen';
    })(),
    'Hände auf der Seite je Bild: Handbilder ' + (T0.pt[0] / Math.max(1, T0.fr.length)).toFixed(2) + ' ms, Vorbereitung ' + (T0.pt[1] / Math.max(1, T0.fr.length)).toFixed(2) + ' ms, Einsetzen ' + (T0.pt[2] / Math.max(1, T0.fr.length)).toFixed(2) + ' ms',
    (function () {   /* 6.5.4: hat die App während des Tests umgeschaltet, zählen die Werte danach getrennt */
      var m = T0.ivm, last = 0; for (var q = 1; q < m.length; q++) if (m[q] !== m[q - 1]) last = q;
      if (!last) return 'Umstellung während des Tests: keine';
      var iv2 = iv.slice(last), at = iv.slice(0, last).reduce(function (s2, x) { return s2 + x; }, 0) / 1000, mi2 = mean(iv2), dr2 = iv2.filter(function (d) { return d > 20; }).length;
      return 'Umstellung während des Tests nach ' + at.toFixed(1) + ' s (' + ({ main: 'Seite', trial: 'Probe', worker: 'nebenher' })[m[last - 1]] + ' auf ' + ({ main: 'Seite', trial: 'Probe', worker: 'nebenher' })[m[last]] + '). Danach: ' + (mi2 ? (1000 / mi2).toFixed(1) : '-') + ' Bilder pro Sekunde, schlechteste 5 %: ' + (iv2.length ? (1000 / pct(iv2, 0.95)).toFixed(1) : '-') + ', Ruckler ' + (iv2.length ? (100 * dr2 / iv2.length).toFixed(1) : '0') + ' %';
    })(),
    (function () {   /* Paket A 12.12.: Ladebildschirm und Menüs, gemessen beim normalen Benutzen vor dem Test */
      var f = function (a) { if (!a || a.length < 10) return null; var m = mean(a), dr = a.filter(function (d) { return d > 20; }).length; return (1000 / m).toFixed(1) + ' Bilder/s, Ruckler ' + (100 * dr / a.length).toFixed(1) + ' %, längste Pause ' + Math.round(pct(a, 1)) + ' ms'; };
      var si = window.KTStartIv, ws = si && si.wst, o = ['Ladebildschirm: ' + ((si && f(si.iv.slice(1))) || 'nicht gemessen') + (si && si.fx ? ', Lichteffekte ' + si.fx : '') + (ws && ws.n > 10 ? ' (dort selbst ' + (1000 * ws.n / ws.s).toFixed(1) + ' Bilder/s, Ruckler ' + (100 * ws.j / ws.n).toFixed(1) + ' %, längste Pause ' + Math.round(ws.mx) + ' ms)' : '') + (si && si.end ? ', Dauer ' + (si.end / 1000).toFixed(1) + ' s' : '')];   /* Paket B Teil 2: dazu die Bildrate der Lichteffekte auf ihrem eigenen Rechenstrang und wie lange der Ladebildschirm stand */
      ['Startseite', 'Lieder', 'Fortschritt', 'Einstellungen', 'Einführung'].forEach(function (k) { var r = f(UIP.d[k]); if (r) o.push(k + ': ' + r); });
      return o.join('\n');
    })(),
    'Abstände im Test (ms:Anteil): ' + ivHist(iv),
    'Video: ' + (v.videoWidth ? v.videoWidth + ' x ' + v.videoHeight : 'keins') + (function () { try { var q = v.getVideoPlaybackQuality(); return q ? ', ' + q.totalVideoFrames + ' Bilder dekodiert, ' + q.droppedVideoFrames + ' verworfen' : ''; } catch (e) { return ''; } })() + '; Prozessorkerne ' + (navigator.hardwareConcurrency || '?') + (navigator.deviceMemory ? ', Speicher ' + navigator.deviceMemory + ' GB' : '') + (T0.bat ? '; Akku ' + T0.bat : '') + ' (Energiesparmodus kann die Seite nicht auslesen)',
    (function () {   /* lange Bilder der Seite (über 50 ms) mit dem Skript, das sie verursacht hat */
      var L = T0.loaf; if (!L) return 'Lange Bilder: vom Gerät nicht gemeldet';
      var f = function (a) { if (!a.length) return 'keine'; var by = {}; a.forEach(function (e) { (e.s.length ? e.s : [['(Seite: Stil, Layout, Malen)', e.d]]).forEach(function (x) { by[x[0]] = (by[x[0]] || 0) + x[1]; }); });
        return a.length + ', längstes ' + Math.round(Math.max.apply(null, a.map(function (e) { return e.d; }))) + ' ms; meiste Zeit: ' + Object.keys(by).sort(function (x, y) { return by[y] - by[x]; }).slice(0, 3).map(function (k) { return k + ' ' + Math.round(by[k]) + ' ms'; }).join(', '); };
      var sp = window.KTStartIv && KTStartIv.end ? KTStartIv.end : 0;
      return 'Lange Bilder über 50 ms im Ladebildschirm: ' + f(L.filter(function (e) { return sp && e.t < sp; })) + '\nLange Bilder über 50 ms im Test: ' + f(L.filter(function (e) { return e.t >= T0.t0; }));
    })(),
    'Zeitleiste je Bild: ' + mean(T0.tl).toFixed(2) + ' ms, Seitenaufbau nach dem Zeichnen (Stil, Malen, Übergabe): Mittel ' + mean(T0.pa).toFixed(2) + ' ms, 95 % unter ' + pct(T0.pa, 0.95).toFixed(2) + ' ms',
    (function () {   /* Paket B: Grafikchip-Zeit je Bild, gemessen vom Grafikchip selbst */
      var g = T0.g30 || { b: [], m: [] };
      if (!T0.gt) return 'Grafikchip-Zeit: vom Gerät nicht angeboten (dafür zählt die Grafikprobe unten)';
      if (!g.m.length) return 'Grafikchip-Zeit: keine Werte erhalten';
      return 'Grafikchip je Bild: Leuchten ' + (g.b.length ? mean(g.b).toFixed(2) + ' ms (95 % unter ' + pct(g.b, 0.95).toFixed(2) + ')' : 'aus') + ', Bühne, Hände-Tasten und Namen ' + mean(g.m).toFixed(2) + ' ms (95 % unter ' + pct(g.m, 0.95).toFixed(2) + '), ' + g.m.length + ' Bilder';
    })(),
    (function () {
      var G = T0.gp; if (!G || !G.res.length) return 'Grafikprobe: nicht gelaufen (nur mit der neuen Bühne)';
      return 'Grafikprobe (je 4 s, ein Teil anders):\n' + G.res.map(function (r) {
        var iv = r.iv, m = mean(iv), dr = iv.filter(function (d) { return d > 20; }).length;
        return '  ' + r.n + ': ' + (m ? (1000 / m).toFixed(1) : '-') + ' Bilder/s, schlechteste 5 % ' + (iv.length ? (1000 / pct(iv, 0.95)).toFixed(1) : '-') + ', Ruckler ' + (iv.length ? (100 * dr / iv.length).toFixed(1) : '0') + ' %, Rechenzeit ' + mean(r.f).toFixed(1) + ' ms' + (r.gm.length ? ', Grafikchip ' + (mean(r.gb) + mean(r.gm)).toFixed(1) + ' ms' : '') + '\n      Abstände (ms:Anteil) ' + ivHist(iv);
      }).join('\n') + (function () {   /* Takt des Bildschirms aus der leeren Seite: kürzeste übliche Abstände */
        var e = G.res[1] && G.res[1].iv.length > 20 ? G.res[1].iv : null; if (!e) return '';
        var q = pct(e, 0.1); return '\nBildschirmtakt gemessen (leere Seite, kurze Abstände): ' + q.toFixed(1) + ' ms, also etwa ' + Math.round(1000 / q) + ' Hz';
      })();
    })(),
    'Handbilder nebenher: ' + (T0.hw.length ? (T0.hw.length / 30).toFixed(1) + ' je Sekunde, je Handbild ' + mean(T0.hw).toFixed(1) + ' ms, 95 % unter ' + pct(T0.hw, 0.95).toFixed(1) + ' ms' : 'keine')
  ];
  $('perftxt').textContent = lines.join('\n'); $('perfres').style.display = 'block';
}
/* 26.12. (F6): Test vorzeitig beenden (Zurück-Taste, Heimgehen). Die laufende Probe räumt auf wie an ihrem regulären Ende, danach ist alles wie vorher. */
function perfTestStop() {
  var T0 = PERF.test; if (!T0) return false;
  try { var G = T0.gp; if (G && GP_SEG[G.i]) GP_SEG[G.i][2](G); } catch (e) {}
  try { if (window.KTStage3D && KTStage3D.gpu) KTStage3D.gpu(false); } catch (e) {}
  try { if (T0.po) T0.po.disconnect(); } catch (e) {}
  PERF.test = null; if (T0.started && !v.paused) v.pause(); dirty();
  return true;
}
$('perftest').onclick = perfTestStart;
$('perfclose').onclick = function () { $('perfres').style.display = 'none'; };
/* 26.12. (Paket Technik): Fehlerbericht aus index.html (KTFehler) zum Kopieren. Die Ansicht kommt von hier. */
try { if (window.KTFehler) KTFehler.wo = function () { var b = document.body.classList, o = $('onb'), sh = $('sheet'); return (o && !o.hidden ? 'Einführung' : b.contains('home-on') ? 'Start ' + HV : P.active ? 'Üben' : S.demo ? 'Demo' : 'Spiel') + (sh && sh.style.display === 'block' ? ', Einstellungen' : ''); }; } catch (e) {}
if ($('fbcopy')) $('fbcopy').onclick = function () {
  var t = window.KTFehler ? KTFehler.text() : 'Keine Fehler gespeichert.', n = window.KTFehler ? KTFehler.liste().length : 0, fertig = function () { toast(n ? 'Fehlerbericht kopiert' : 'Kopiert. Es sind keine Fehler gespeichert.'); };
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(fertig).catch(function () {
    try { var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:0;top:0;opacity:0'; document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); ta.remove(); if (ok) fertig(); else toast('Kopieren geht hier nicht.'); } catch (e) { toast('Kopieren geht hier nicht.'); }
  });
};
$('perfcopy').onclick = function () {
  var t = $('perftxt').textContent;
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('Ergebnis kopiert'); }).catch(function () {
    var r = document.createRange(); r.selectNodeContents($('perftxt')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); toast('Text markiert: lange drücken und kopieren');
  });
};
var secSeen = -1;
var stageCov = false, ONB_EL = null;
function stageCovered() {
  var b = document.body; if (b.classList.contains('home-on') || document.getElementById('splash')) return true;
  if (!ONB_EL) ONB_EL = $('onb'); return !!ONB_EL && !ONB_EL.hidden;
}
/* Paket A: Bildabstände in den Menüs messen (Startseite, Lieder, Fortschritt, Einführung), für den Leistungstest auf dem Handy */
var UIP = { last: 0, k: '', d: {} };
function uiIv(ts) {
  var k = document.getElementById('splash') ? '' : (ONB_EL && !ONB_EL.hidden) ? 'Einführung' : $('sheet').style.display === 'block' ? 'Einstellungen' : HV === 'lib' ? 'Lieder' : HV === 'prog' ? 'Fortschritt' : 'Startseite';
  if (!k || k !== UIP.k) { UIP.k = k; UIP.last = 0; if (!k) return; }
  if (UIP.last) { var d = ts - UIP.last; if (d > 0 && d < 1000) { var a = UIP.d[k] || (UIP.d[k] = []); a.push(d); if (a.length > 3000) a.splice(0, 1000); } }
  UIP.last = ts;
}
/* 22.12. (Marvin: „extrem flüssig und smooth“): Uhr für das Bild. Die Zeit des Videos kommt in ungleichen Stufen (sie hängt am Ton und wird irgendwo im Bild abgelesen),
   im Test lag jeder Schritt im Mittel 7,6 ms neben dem Bildtakt, bei 120 Bildern fast ein ganzes Bild. Noten, Kamera und Hände zitterten so mit.
   Jetzt läuft die Anzeige im Takt des Bildschirms und wird nur sanft an die Videozeit gezogen. Spielen, Bewerten und Anhalten rechnen weiter mit der echten Zeit. ?uhr=0 schaltet ab. */
var UHR = { t: null, ts: 0, neu: 0, an: 0, raw: -1, run: false, off: /[?&]uhr=0\b/.test(location.search) };
function uhrStep(ts) {
  var raw = v.currentTime, dt = (ts - UHR.ts) / 1000, sp = v.playbackRate || 1; UHR.ts = ts;
  if (v.paused && UHR.sanft > performance.now() && Math.abs(raw - UHR.t) < 0.4 && Math.abs(raw - UHR.t) > 0.002) { UHR.t += (raw - UHR.t) * (1 - Math.exp(-dt * 12)); UHR.raw = raw; UHR.run = false; dirty(); return; }
  if (v.paused || v.seeking || v.ended) { UHR.t = raw; UHR.raw = raw; UHR.run = false; return; }
  if (!UHR.run) { UHR.t = raw; UHR.run = UHR.raw >= 0 && raw > UHR.raw && raw - UHR.raw < 0.2; UHR.raw = raw; UHR.an = ts; return; }   /* nach Play steht das Video kurz, bis der Ton da ist */
  if (raw !== UHR.raw) UHR.neu = ts; else if (ts - UHR.neu > 60) return;   /* Video stockt: Bild steht mit */
  UHR.raw = raw;
  var soll = raw - clamp((performance.now() - ts) / 1000, 0, 0.05) * sp, neu = UHR.t + dt * sp, d = (soll - neu) / sp;   /* soll: Videozeit zum Beginn dieses Bildes, d: Abstand in echten Sekunden */
  if (!(dt > 0) || dt > 0.25 || Math.abs(d) > 0.15) { UHR.t = soll; return; }   /* Sprung, Schleife oder langer Hänger: sofort mitgehen */
  /* 25.12.: dem Ton nur mit wenig mehr oder weniger Tempo nachgehen. Vorher holte die Anzeige kleine Sprünge der Tonuhr in wenigen Bildern auf, die Noten ruckten dabei
     bis zum Doppelten ihres Tempos oder blieben fast stehen. Unter 50 ms Abstand höchstens 6 % schneller oder langsamer, darüber höchstens rund 46 %. So läuft sie auch nie rückwärts */
  UHR.t = neu + dt * sp * (ts - UHR.an < 400 ? clamp(d * 8, -0.6, 0.6) : clamp(d * 2, -0.06, 0.06) + 4 * (d - clamp(d, -0.05, 0.05)));   /* gleich nach dem Losspielen zügiger, da setzt sich die Tonuhr erst */
}
/* 22.12.: gleichmäßiger Bildtakt. Schafft das Handy seine 120 Bilder nur manchmal, wechseln 8 und 17 ms ab, und das sieht unruhiger aus als feste 60.
   Fehlt beim Spielen zweimal hintereinander (je 180 Bilder) mehr als jedes fünfte Bild, wird jedes zweite gezeichnet. Nach 12 s darf es wieder 120 versuchen, klappt es nicht, wird die Pause doppelt so lang.
   Die erste Sekunde nach Play zählt nicht. Bei 60 und 90 Hz passiert nichts. ?takt=0 schaltet ab. */
var TAKT = { iv: [], halb: false, base: 0, last: 0, prev: 0, von: 0, bad: 0, ab: 0, warte: 30000, probe: false, off: /[?&]takt=0\b/.test(location.search) };
function taktSkip(ts, laeuft) {
  var d = ts - TAKT.prev, K = TAKT; K.prev = ts;
  if (K.off) return false;
  if (!laeuft) { K.iv.length = 0; K.von = K.last = ts; return false; }   /* 25.12.: das Ergebnis gilt über Pausen hinweg. Vorher begann nach jedem Anhalten das Ruckeln von vorn, beim Üben also dauernd */
  if (K.halb) {
    if (ts - K.ab > K.warte) { K.halb = false; K.probe = true; K.warte = Math.min(K.warte * 2, 300000); K.iv.length = 0; }
    else { if (ts - K.last < K.base * 1.5) return true; K.last = ts; return false; }
  }
  K.last = ts;
  if (d > 0 && d < 100 && ts - K.von > 1000) K.iv.push(d);
  if (K.iv.length >= (K.probe ? 60 : 90)) {   /* neuer Versuch mit vollem Takt: nach rund einer halben Sekunde entschieden */
    var a = K.iv.slice().sort(function (x, y) { return x - y; }), b = a[a.length / 10 | 0], n = a.filter(function (x) { return x > b * 1.5; }).length / a.length, schlecht = b < 9.5 && n > 0.2;
    K.iv.length = 0; K.bad = schlecht ? K.bad + 1 : 0;
    if (K.bad > 1 || schlecht && K.probe) { K.halb = true; K.bad = 0; K.base = b; K.ab = ts; } else if (!schlecht && K.probe) K.warte = 30000;
    K.probe = false;
  }
  return false;
}
/* 26.12. (Paket Technik): Ein einziger Fehler in einem Bild beendete die Bildschleife für immer (Spielbild und Zeit standen, keine Meldung, nur Neuladen half).
   Jetzt wird das nächste Bild immer angefordert. Drei Fehler in Folge: die einfache Ansicht übernimmt für diese Sitzung, mit Meldung. Jeder Fehler steht im Fehlerbericht. */
var TICKF = 0, TICKM = 0;
function tick(ts) {
  try { if (tickBild(ts) !== false) TICKF = 0; }   /* ein ausgelassenes Bild (Takt) zählt nicht als heiles: sonst kämen bei gedrosseltem Takt nie drei Fehler in Folge zusammen */
  catch (e) {
    TICKF++; if (TICKM < 6) { TICKM++; try { KTFehler.merke(e, 'Bild'); } catch (x) {} }
    if (TICKF === 3) { try { TOV = null; if (!ST3.fail) { ST3.fail = true; if (ST3.cv) ST3.cv.style.display = 'none'; toast('Die Bühne hatte einen Fehler. Die einfache Ansicht übernimmt.'); } else toast('Die Ansicht hat einen Fehler. Lade die App bitte neu.', 'Neu laden', function () { location.reload(); }); wake = 120; } catch (x) {} }
  }
  requestAnimationFrame(tick);
}
function tickBild(ts) {
  if (taktSkip(ts, !S.demo && !v.paused && !PERF.test && !stageCov)) return false;
  var dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016); lastTs = ts; nowS = ts / 1000;
  uhrStep(ts);
  if (S.demo) { demoT = (ts / 1000) % DEMO_LEN; wake = 10; }
  else if (!v.paused) {
    var tt = T();
    if (S.stepOn && S.stopAt != null && tt >= S.stopAt - 0.012) { v.pause(); seekDisp(S.stopAt + 0.015); S.stopAt = null; updateUI(); }
    else if (S.loopOn && S.A != null && S.B != null && S.B > S.A && v.currentTime >= S.B) { v.currentTime = S.A; armStop(); }
    var tc1 = fmt(v.currentTime), nc1 = String(Math.max(0, evIdx(T()) + 1));   /* 13.12.: nur bei Änderung schreiben, sonst jedes Bild neues Layout */
    if (tc1 !== TXT.tc) { TXT.tc = tc1; $('tcur').textContent = tc1; } if (nc1 !== TXT.nc) { TXT.nc = nc1; $('ncur').textContent = nc1; }
    if (SEC.length && !P.active) { var si = curSecIdx(); if (si >= 0 && si !== secSeen) { secSeen = si; updateSub(); } }   /* Runde 13 (Prüfer r18): "Teil x von y" und die Teilleiste laufen beim Spielen mit, nicht nur beim Anhalten */
    wake = 120;
  }
  pracTick(); metroTick(); practiceClock(dt);
  if (parts.length) wake = Math.max(wake, 2);
  if (PERF.test) { wake = Math.max(wake, 2); perfTestTick(ts); }
  /* Paket A 12.12.: Bühne und Hände nicht zeichnen, solange Startseite, Einführung oder Ladebildschirm sie ganz verdecken.
     Vorher lief die Demo-Bühne samt Händen hinter jedem Menü weiter (am Rechner 5 Bilder pro Sekunde in allen Menüs). */
  if (!ONB_EL) ONB_EL = $('onb');
  var spl = document.getElementById('splash'), hc = (!!spl && !spl.classList.contains('sp-out')) || (!!ONB_EL && !ONB_EL.hidden);
  var bc = document.body.classList; if (bc.contains('ui-cover') !== hc) bc.toggle('ui-cover', hc);
  var cov = !PERF.test && stageCovered();
  if (bc.contains('stage-off') !== cov) bc.toggle('stage-off', cov);   /* Klassen jedes Bild prüfen: an anderer Stelle wird body.className neu gesetzt */
  if (cov && HERO.o) heroPack();
  if (cov) { uiIv(ts); if (!stageCov) { stageCov = true; PERF.lastTs = 0; } }
  else { if (stageCov) { stageCov = false; wake = Math.max(wake, 120); UIP.last = 0; } if (wake > 0) { wake--; var GF = PERF.test && PERF.test.gp ? PERF.test.gp.fl : null;
    if (GF && (GF.skip || (GF.c60 && ts - (PERF.test.gp.ld || 0) < 13))) { if (GF.skip) perfIv(ts); }   /* Paket B Teil 2: Grafikprobe, leere Seite oder nur jeden zweiten Takt zeichnen */
    else { if (GF) { PERF.test.gp.ld = ts; if (GF.vid) TOV = PERF.test.gp.vt0 + (performance.now() - PERF.test.gp.vts) / 1000; }
    var uh = TOV == null && !S.demo && (!v.paused || UHR.sanft > performance.now()) && !UHR.off && UHR.t != null; if (uh) TOV = UHR.t + S.set.sync / 1000;
    frame(dt); if (uh) TOV = null; if (!S.demo && v.paused && WARM.sid !== S.songId) { WARM.sid = S.songId; WARM.sn = 0; } if (!S.demo && v.paused && WARM.sn < 12 && ++WARM.sn === 12) stueckWarm();   /* 26.12.: zwölf Bilder nach dem Öffnen den ersten Anschlag vorwärmen */ if (POSTF) { try { POSTF(); } catch (e) { POSTF = null; } } if (GF && GF.vid) TOV = null; if (PERF.test && !PERF.test.gp) { var _q = performance.now(); drawTimeline(); PERF.test.tl.push(performance.now() - _q); perfPaint(); } else drawTimeline(); perfIv(ts); } } else PERF.lastTs = 0; }
}
/* Paket B: was nach dem Zeichnen auf der Seite noch Zeit kostet (Stil, Layout, Malen, Übergabe an den Bildschirm). Eine Nachricht an sich selbst kommt erst danach an */
var PAINT_MC = null, PAINT_T = 0;
function perfPaint() {
  if (!window.MessageChannel) return;
  if (!PAINT_MC) { PAINT_MC = new MessageChannel(); PAINT_MC.port1.onmessage = function () { if (PERF.test && !PERF.test.gp && PAINT_T) PERF.test.pa.push(performance.now() - PAINT_T); PAINT_T = 0; }; }
  if (PAINT_T) return;
  PAINT_T = performance.now(); PAINT_MC.port2.postMessage(0);
}
window.addEventListener('resize', function () { renderTimelineLayer(); dirty(); });
window.addEventListener('orientationchange', function () { setTimeout(function () { renderTimelineLayer(); dirty(); }, 250); });


/* ============ Mithören: ich höre dir zu, sage was falsch war und springe weiter ============ */
var M = { on: false, ctx: null, stream: null, proc: null, ring: new Float32Array(65536), wpos: 0, total: 0, sr: 44100, an: null, od: null, ses: null, timer: null, i: 0, ok: 0, bad: 0, E: [], hide: 0 };
function evPitches(k) {
  var ev = S.vevents[k]; if (!ev) return [];
  var ps = []; ev.idx.forEach(function (i) { var p = S.vnotes[i].p; if (ps.indexOf(p) < 0) ps.push(p); });
  ps.sort(function (a, b) { return a - b; });
  if (ps.length > 6) ps = ps.slice(0, 3).concat(ps.slice(-3));
  return ps;
}
function nmo(p) { return window.KTNames ? window.KTNames(p).replace('B', 'B').replace(/(\d)/, '$1') : String(p); }
function micShow(E, okf, cls, hear, title) {
  var bar = $('micbar'); bar.style.display = 'flex'; bar.className = (cls || '') + (MR.on ? ' rec' : '');
  $('mtitle').textContent = title || 'Spiel jetzt';
  $('mstat').textContent = 'Ton ' + (P.active ? (M.i - P.k0 + 1) + ' von ' + (P.k1 - P.k0 + 1) : (M.i + 1) + ' von ' + S.vevents.length) + (M.ok || M.bad ? ', ' + M.ok + ' richtig' + (M.bad ? ', ' + M.bad + ' daneben' : '') : '');
  var kurz = !!lekt(), zu = !!window.KTKoennen && KTKoennen.geheim(M.i); $('mnotes').innerHTML = E.map(function (p, k) { return '<i' + (okf && okf[k] ? ' class="ok"' : '') + '>' + (zu && !(okf && okf[k]) ? '?' : kurz ? nmKurz(p) : nmo(p)) + '</i>'; }).join('');   /* 26.12. (N17): in Lektionen „C“ statt „C4“ */
  $('mhear').textContent = hear === 'Spiele die leuchtenden Tasten' ? '' : (hear || '');
}
function micTarget(k, prevK) {
  if (k < 0) k = 0; if (k >= S.vevents.length) return P.start ? null : P.active ? pracFinish() : micDone();
  if (P.active && !P.start && P.mode === 'wait' && k > P.k1) return pracFinish();
  if (prevK == null) flussAus(); M.fails = 0; M.adv = false; M.i = k; M.E = evPitches(k); M.prevE = prevK != null ? evPitches(prevK) : null; M.ses.setTarget(M.E, M.total / M.sr, M.prevE);
  recLog('target', { k: k, E: M.E, vt: +S.vevents[k].t.toFixed(3) });
  if (!v.paused) v.pause();
  seekDisp(S.vevents[k].t + 0.015); armStopOff(); updateUI();
  micShow(M.E, null, '', 'Spiele die leuchtenden Tasten');
}
function armStopOff() { S.stopAt = null; }
function micDone() { micShow([], null, 'good', 'Alle Töne geschafft', 'Geschafft!'); toast('Geschafft! ' + M.ok + ' Töne richtig, ' + M.bad + ' Fehlversuche'); M.i = S.vevents.length; }
function micResync() {
  if (!M.on || P.active && P.fin) return;
  if (P.active && (P.mode === 'play' || P.flowTo != null)) return;
  var i = evIdx(T()), E = S.vevents, k = (i >= 0 && Math.abs(E[i].t - T()) < 0.06) ? i : i + 1;
  k = Math.min(k, E.length - 1);
  if (k === M.i && M.E.length && !M.adv && v.paused) return;
  M.ses.used = -9; M.ses.ons = []; micTarget(k, null);
}
function micTick() {
  if (!M.on || !M.an) return;
  if (MIT23 && P.active && P.mode === 'play') { if (!FLUSS || P.aus || P.halt) followNeu(M.total / M.sr); return; }   /* Mitspielen: eigene, genauere Auswertung je Anschlag, spart hier auch das große Spektrum 16 Mal je Sekunde */
  /* diese Prüfung ist auf Schritte zu 4096 Werten eingestellt (Stimme, Geräusche): kommen kleinere Pakete, bleibt sie in ihrem Raster und rechnet nur bei Neuem */
  var N = 16384, win = new Float32Array(N), rl = M.ring.length, zu = FLUSS ? M.total % 4096 : 0, st = (M.wpos - zu - N + rl * 2) % rl;
  if (FLUSS) { if (M.ts === M.total - zu) return; M.ts = M.total - zu; }
  for (var j = 0; j < N; j++) win[j] = M.ring[(st + j) % rl];
  var t = (M.total - zu) / M.sr, L = M.an.run(win).L, Ls = Float32Array.from(M.an2.run(win.subarray(N - 4096)).L);
  if (L.rms != null) { var mb = $('micbar'); if (mb) mb.style.setProperty('--lv', clamp((L.rms + 62) / 40, 0.12, 1).toFixed(2)); M.lv = clamp((L.rms + 62) / 40, 0, 1); if (M.lv > HH.max) HH.max = M.lv; }
  /* Verlauf immer mitschreiben: so erkennt die App, ob ein Ton neu angeschlagen wurde */
  if (M.live < 0 || t < M.live + 0.7) { M.ses.observe(L, t, Ls); return; }   /* Mikro fährt hoch: das Einschalten ist kein Anschlag */
  if (P.active && P.mode === 'play') { if (!v.paused && !MET.cnt) followTick(L, Ls, t); else M.ses.observe(L, t, Ls); return; }
  /* Gleich nach dem Anhalten des Videos klingt der Handylautsprecher noch nach (und hängt etwas hinterher).
     Das Mikro würde diesen Ton als deinen nehmen und endlos weiterschalten. Darum kurz nur zuhören und danach
     nur Töne zählen, die neu angeschlagen werden. */
  if (M.deaf) {
    if (performance.now() < M.deaf || !v.paused) { M.ses.observe(L, t, Ls); return; }
    M.deaf = 0; if (M.E && M.E.length) M.ses.setTarget(M.E, t, M.prevE || null);
  }
  if (!v.paused || !M.E.length || M.i >= S.vevents.length) { M.ses.observe(L, t, Ls); return; }
  if (M.an.track(M.E)) L = M.an.run(win).L;
  micUrteil(M.ses.push(L, t, Ls), t);
}
/* Rückmeldung und nächster Ton, gleich für Mikrofon und E-Piano */
function micUrteil(r, t) {
  var now = performance.now();
  if (M.adv) return;
  if (r.status === 'ok' && flussStimme(t)) { M.ses.setTarget(M.E, t, M.prevE || null); return; }
  if (r.status === 'ok') {
    recLog('ok', { k: M.i }); hhWeg(); HH.hat = M.midi ? 2 : 1;
    M.ok++; M.adv = true; micShow(M.E, M.E.map(function () { return true; }), 'good', 'Richtig', 'Super'); flashKeys(M.E, true);
    P.combo = (M.fails ? 0 : (P.combo || 0) + 1); hitFx(P.combo >= 5 ? 'Stark' : 'Richtig', 'good');
    var k = M.i; M.hide = now + 400;
    if (flussStart(k, t, r.t)) return;
    if (pracOnOk(k)) return;
    setTimeout(function () { if (M.on && M.i === k) micTarget(k + 1, k); }, 260);
    M.i = k;
  } else if (r.status === 'wrong') {
    recLog('wrong', { k: M.i, heard: r.wrong || [], missing: r.missing || [] });
    M.bad++; M.fails = (M.fails || 0) + 1; HH.fa++; HH.hat = M.midi ? 2 : 1; HH.ruh = now; P.combo = 0; pracOnWrong(M.i, r.wrong && r.wrong.length ? 0 : 1); flashKeys((r.wrong && r.wrong.length) ? r.wrong : M.E, false);
    var heard = (r.wrong || []).map(nmo).join(', '), miss = (r.missing || []).map(nmo).join(' + ');
    var msg = heard ? (M.midi ? 'Gedrückt: ' : 'Gehört: ') + heard + '. Gesucht: ' + M.E.map(nmo).join(' + ') : (M.midi ? 'Es fehlt: ' : 'Nicht alles gehört. Es fehlt: ') + (miss || M.E.map(nmo).join(' + '));
    if (lekt()) micShow(M.E, r.ok, 'nah', lektFalsch(r.wrong || [], M.E, r.missing || []), 'Fast');   /* 26.12. (N17): kein rotes „Falsch“, sondern wohin es geht */
    else micShow(M.E, r.ok, 'bad', msg + (M.fails >= 3 ? '. Zu schwer? Tippe ⏭ zum Überspringen' : '. Nochmal!'), 'Falsch');
    M.hide = now + 2600;
  } else if (r.voice && !M.hide) { M.vT = now; micShow(M.E, r.ok, '', 'Stimme gehört. Ich warte auf die Tasten');
  } else if (now > M.hide && M.hide) { M.hide = 0; micShow(M.E, r.ok, '', 'Spiele die leuchtenden Tasten'); }
  else if (!M.hide) {
    var okc = r.ok.filter(Boolean).length;
    if (okc) micShow(M.E, r.ok, '', okc + ' von ' + M.E.length + ' erkannt');
    else if (M.vT && now - M.vT > 1500) { M.vT = 0; micShow(M.E, r.ok, '', 'Spiele die leuchtenden Tasten'); }   /* Hinweis nicht stehen lassen, wenn längst keiner mehr redet */
  }
}
/* ---- 26.12. (Fund N1, Paket Erste Minuten): Hörtest und Hilfekarte „Ich höre nichts“ ----
   Kommt beim Warten 8 Sekunden lang kein passender Ton an, erscheint einmal je Stelle eine Karte: Pegel des Mikrofons groß und laufend, ein ehrlicher Satz
   (Mikrofon hört nichts, oder es hört etwas anderes als gesucht) und die Wege weiter. Sie schließt sich von selbst, sobald der Ton kommt.
   Dieselbe Karte ist der Hörtest vor dem allerersten Ton von Lektion 1 („Spiel irgendeine Taste“). Mit E-Piano per Kabel gilt dieselbe Frist, ohne Pegel.
   Unter Automatik (navigator.webdriver) bleiben Hörtest, Hilfekarte und der Schritt vor der Mikrofon-Frage aus, außer mit kt:test:erste = 1. */
var HH = { T: 8000, KN: 3000, TR: 15000, ab: 0, ruh: 0, hat: 0, LAUT: 0.32, k: -1, seit: 0, gez: {}, max: 0, fa: 0, iv: 0, el: null, art: '', zu: '', t0: 0, taste: 0, n: 0, basis: 1, test: null, zeig: 0 };
var HHT = {
  test: ['Spiel irgendeine Taste', 'So prüfen wir kurz, ob die App dein Klavier hört.'],
  testKabel: ['Spiel irgendeine Taste', 'So prüfen wir kurz, ob dein E-Piano bei der App ankommt.'],
  ok: ['Ich höre dich', 'Alles bereit. Jetzt geht es los.'],
  still: ['Ich höre nichts', 'Bei der App kommt kein Ton an. Spiel etwas lauter und leg das Handy näher ans Klavier. Am E-Piano: Lautsprecher an statt Kopfhörer.'],
  anders: ['Ich höre dich, aber nicht den gesuchten Ton', 'Das Mikrofon hört etwas, nur nicht die Taste, die gerade dran ist. Sie ist hier markiert und leuchtet auch im Bild.'],
  kabelStill: ['Es kommt keine Taste an', 'Dein E-Piano ist per Kabel verbunden, aber die App bekommt keinen Tastendruck. Ist es eingeschaltet und steckt das Kabel fest?'],
  kabelAnders: ['Das war eine andere Taste', 'Dein E-Piano kommt an, nur war es nicht die Taste, die gerade dran ist. Sie ist hier markiert und leuchtet auch im Bild.'],
  frage: 'Ton kommt nicht an?',
  zeit1: 'Lass dir Zeit. Gesucht ist das {t}.', zeitN: 'Lass dir Zeit. Gesucht sind die Tasten {t}.',
  pegel: 'So laut kommt dein Klavier beim Handy an', nochmal: 'Nochmal versuchen', kabel: 'Per Kabel verbinden', weiter: 'Diesen Ton überspringen', ansehen: 'Nur ansehen', ohne: 'Ich habe gerade kein Klavier'
};
function testFalle(k) { try { return !!navigator.webdriver && localStorage.getItem('kt:test:erste') !== '1'; } catch (e) { return false; } }
function merk(k, w) { try { if (w === undefined) return localStorage.getItem(k); if (w === null) localStorage.removeItem(k); else localStorage.setItem(k, w); } catch (e) {} return null; }
/* 26.12. (Fund N17): Rückmeldung in Lektionen. Sagt, welche Taste es war und wo die gesuchte liegt. Zwischen zwei weißen Tasten zählen die weißen
   (so zählt ein Anfänger), ist eine schwarze beteiligt, zählen alle Tasten. Die Sätze stehen hier an einer Stelle, {a} gespielt, {b} gesucht. */
var LFT = { n: ['', 'eine Taste', 'zwei Tasten', 'drei Tasten', 'vier Tasten', 'fünf Tasten', 'sechs Tasten', 'sieben Tasten'],
  links: 'Das war das {a}. Das {b} liegt {n} weiter links.', rechts: 'Das war das {a}. Das {b} liegt {n} weiter rechts.',
  nebenL: 'Das war das {a}. Das {b} liegt direkt links daneben.', nebenR: 'Das war das {a}. Das {b} liegt direkt rechts daneben.',
  alleL: 'Das war das {a}. Das {b} liegt {n} weiter links, die schwarzen mitgezählt.', alleR: 'Das war das {a}. Das {b} liegt {n} weiter rechts, die schwarzen mitgezählt.',
  weitL: 'Das war das {a}. Das {b} liegt ein gutes Stück weiter links.', weitR: 'Das war das {a}. Das {b} liegt ein gutes Stück weiter rechts.',
  gleichL: 'Das war ein anderes {b}. Das gesuchte {b} liegt weiter links.', gleichR: 'Das war ein anderes {b}. Das gesuchte {b} liegt weiter rechts.',
  fehlt: 'Noch nicht ganz. Gesucht: {b}.' };
function lektFalsch(falsch, E, fehlt) {
  var schwarz = function (p) { return [1, 3, 6, 8, 10].indexOf(((p % 12) + 12) % 12) >= 0; }, weiss = function (p) { var o = Math.floor(p / 12), k = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6][((p % 12) + 12) % 12]; return o * 7 + k; };
  if (falsch.length !== 1 || E.length !== 1) return LFT.fehlt.replace('{b}', (fehlt.length ? fehlt : E).map(nmKurz).join(' + '));
  var a = falsch[0], b = E[0], li = b < a, d = Math.abs(b - a), n, art;
  if (d % 12 === 0) art = li ? 'gleichL' : 'gleichR';
  else if (!schwarz(a) && !schwarz(b)) { n = Math.abs(weiss(b) - weiss(a)); art = n > 7 ? (li ? 'weitL' : 'weitR') : li ? 'links' : 'rechts'; }
  else if (d === 1) art = li ? 'nebenL' : 'nebenR';
  else { n = d; art = n > 7 ? (li ? 'weitL' : 'weitR') : li ? 'alleL' : 'alleR'; }
  return LFT[art].replace('{a}', nmKurz(a)).replace(/\{b\}/g, nmKurz(b)).replace('{n}', LFT.n[n] || '');
}
/* Namen ohne Oktavzahl: in den ersten Minuten kennt man nur „C“, nicht „C4“ */
function nmKurz(p) { return nmo(p).replace(/\d+/g, ''); }
/* kleine Tastatur mit der gesuchten Taste: ganze Oktaven, damit die Gruppen aus zwei und drei schwarzen Tasten zu sehen sind */
function hhKlav(E) {
  if (!E || !E.length) return '';
  var lo = Math.floor(Math.min.apply(null, E) / 12) * 12, hi = Math.floor(Math.max.apply(null, E) / 12) * 12 + 11, okt = (hi - lo + 1) / 12, W = [0, 2, 4, 5, 7, 9, 11], B = [1, 3, -1, 6, 8, 10, -1], n = okt * 7, w = 100 / n, o = '', i, p;
  for (i = 0; i < n; i++) { p = lo + Math.floor(i / 7) * 12 + W[i % 7]; o += '<rect x="' + (i * w + 0.25).toFixed(2) + '" y="0" width="' + (w - 0.5).toFixed(2) + '" height="30" rx="1.2" class="' + (E.indexOf(p) >= 0 ? 'z' : 'w') + '"/>'; }
  for (i = 0; i < n; i++) { if (B[i % 7] < 0) continue; p = lo + Math.floor(i / 7) * 12 + B[i % 7]; o += '<rect x="' + ((i + 1) * w - w * 0.3).toFixed(2) + '" y="0" width="' + (w * 0.6).toFixed(2) + '" height="18.5" rx="1" class="' + (E.indexOf(p) >= 0 ? 'z s' : 's') + '"/>'; }
  return '<svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">' + o + '</svg><b>' + E.map(nmKurz).join(' + ') + '</b>';
}
function hhKabel() {
  S.set.midi = true; saveSettings();
  KTMidi.verbinden().then(function (N) { midiZeile(); if (!N.length) toast('Noch kein E-Piano gefunden. Schalte es ein und verbinde seine USB-Buchse mit dem Handy.', 'OK'); },
    function () { toast('Dein Handy lässt den Zugriff auf das Kabel gerade nicht zu.', 'OK'); });
}
function hhKabelGeht() { return !!window.KTMidi && KTMidi.da() && !M.midi; }
function hhWeg() { if (!HH.el) return; clearInterval(HH.iv); clearTimeout(HH.okT); var e = HH.el; HH.el = null; HH.test = null; if (e.parentNode) e.parentNode.removeChild(e); }
/* Zurück und Tippen neben die Karte: an einer Stelle wie „Nochmal versuchen“, im Hörtest zurück zur Lektionskarte */
function hhZu() { if (!HH.el) return false; if (HH.art === 'test') { hhWeg(); pracStop(); if (lekt()) KTLektion.ueben(); } else hhWeg(); return true; }
function hhAnsehen() {
  var sec = P.sec, hand = P.hand, spot = P.spot, art = PS.mode, test = HH.art === 'test'; hhWeg(); if (P.active) pracStop();
  /* 26.12. (Prüfung 2, W2): Beide Wege führten in eine Sackgasse (zusehen, danach wieder nur „Jetzt spielen“, nichts gemerkt). Jetzt derselbe saubere Weg wie
     „Ohne Mikrofon weiter“: zusehen, danach „Nächste Lektion“. „Ich habe gerade kein Klavier“ gilt für die ganze Sitzung (KTLektion.zusehen), der Hörtest ist damit bewusst übersprungen. */
  if (lekt()) { if (test) merk('kt:hoertest', '1'); if (test && KTLektion.zusehen) KTLektion.zusehen(); else KTLektion.ohne(); return; }
  pracStart(sec, hand, 'watch', spot); PS.mode = art; savePS();
}
function hhZeigen(art) {
  hhWeg(); var el = document.createElement('div'); el.className = 'bsheet hoerk'; el.id = 'hoerk'; HH.el = el; HH.art = art; HH.zu = ''; HH.t0 = performance.now(); HH.n = 0; HH.basis = 1; HH.zeig = 0;
  el.innerHTML = '<div class="p" role="dialog" aria-modal="true" aria-labelledby="hhT"><div class="grab"></div><h3 id="hhT"></h3><div class="hh-pg"><i></i></div><small class="hh-pt"></small><div class="hh-kl"></div><p id="hhP" aria-live="polite"></p><div class="hh-b"></div></div>';
  document.body.appendChild(el); el.onclick = function (e) { if (e.target === el) hhZu(); };
  HH.ki = M.i; if (art === 'test') hhStand(M.midi ? 'testKabel' : 'test'); else hhStand(hhFall());
  HH.iv = setInterval(hhLauf, 100);
}
/* welcher Fall: kommt gar nichts an, oder etwas anderes als gesucht */
function hhFall() { var hoert = HH.fa > 0 || (!M.midi && HH.max >= HH.LAUT); return M.midi ? (hoert ? 'kabelAnders' : 'kabelStill') : hoert ? 'anders' : 'still'; }
function hhStand(z) {
  var el = HH.el; if (!el || HH.zu === z) return; HH.zu = z;
  if (/nders$/.test(z)) HH.hat = M.midi ? 2 : 1;   /* die Karte sagt gerade „Ich höre dich“: Danach darf sie nie mehr von selbst „kein Ton“ behaupten (W1) */
  var T = HHT[z], wartet = z === 'test' || z === 'testKabel', gut = z === 'ok', kn = '';
  el.querySelector('h3').textContent = T[0]; el.querySelector('#hhP').textContent = T[1]; el.classList.toggle('gut', gut);
  el.querySelector('.hh-pg').style.display = el.querySelector('.hh-pt').style.display = M.midi ? 'none' : ''; el.querySelector('.hh-pt').textContent = HHT.pegel;
  var zeigT = HH.art === 'stelle' && /nders$/.test(z); el.querySelector('.hh-kl').innerHTML = zeigT ? hhKlav(M.E) : ''; el.querySelector('.hh-kl').style.display = zeigT ? '' : 'none';
  if (!gut && !wartet) kn += '<button type="button" class="key" data-w="nochmal">' + HHT.nochmal + '</button>' + (hhKabelGeht() ? '<button type="button" class="ghost" data-w="kabel">' + HHT.kabel + '</button>' : '');
  if (!gut && HH.art === 'stelle') kn += '<div class="hh-2"><button type="button" class="ghost" data-w="weiter">' + HHT.weiter + '</button><button type="button" class="ghost" data-w="ansehen">' + HHT.ansehen + '</button></div>';
  if (!gut && HH.art === 'test') kn += '<button type="button" class="ghost" data-w="ansehen">' + HHT.ohne + '</button>';
  el.querySelector('.hh-b').innerHTML = kn;
  Array.prototype.forEach.call(el.querySelectorAll('[data-w]'), function (b) { b.onclick = function () {
    var w = this.dataset.w;
    if (w === 'nochmal') { if (HH.art === 'test') { HH.t0 = performance.now(); HH.n = 0; HH.taste = 0; hhStand(M.midi ? 'testKabel' : 'test'); } else hhWeg(); }
    else if (w === 'kabel') { if (HH.art === 'stelle') hhWeg(); else { HH.t0 = performance.now(); HH.n = 0; HH.taste = 0; hhStand('test'); } hhKabel(); }
    else if (w === 'weiter') { hhWeg(); $('next').onclick(); }
    else hhAnsehen();
  }; });
  if (!wartet && !gut) { try { el.querySelector('.key').focus({ preventScroll: true, focusVisible: false }); } catch (e) {} }
}
function hhLauf() {
  var el = HH.el; if (!el) return; var now = performance.now();
  if (!M.on || !P.active || P.fin || P.mode !== 'wait') { hhWeg(); return; }   /* Übung beendet oder Art gewechselt: Karte hat nichts mehr zu sagen */
  var lv = M.midi ? 0 : (M.lv || 0); HH.zeig = Math.max(lv, HH.zeig * 0.8); el.querySelector('.hh-pg i').style.transform = 'scaleX(' + Math.max(0.02, HH.zeig).toFixed(3) + ')'; el.querySelector('.hh-pg').classList.toggle('an', lv >= HH.LAUT);
  if (HH.art === 'stelle') { if (M.i !== HH.ki || M.adv) { hhWeg(); return; } hhStand(hhFall()); return; }   /* der Ton ist gekommen oder übersprungen: Karte zu */
  if (HH.zu === 'ok') return;
  if (/^test/.test(HH.zu) && HH.zu !== (M.midi ? 'testKabel' : 'test')) { HH.t0 = now; HH.taste = 0; hhStand(M.midi ? 'testKabel' : 'test'); }   /* mitten im Test das Kabel eingesteckt */
  /* Hörtest: die ersten 0,6 s misst die App nur, wie laut der Raum ist. Danach zählt, was deutlich darüber liegt, zweimal hintereinander */
  var da = false;
  if (M.midi) da = HH.taste > HH.t0;
  else if (now - HH.t0 < 600) { HH.basis = Math.min(HH.basis, lv); HH.n = 0; }
  else { HH.n = lv >= Math.max(HH.LAUT + 0.08, Math.min(HH.basis, 0.6) + 0.15) ? HH.n + 1 : 0; da = HH.n >= 2; }
  if (da) { hhStand('ok'); HH.hat = M.midi ? 2 : 1; merk('kt:hoertest', '1'); var T = HH.test; HH.okT = setTimeout(function () { hhWeg(); if (T && P.active) T(); }, 1300); return; }
  if (now - HH.t0 > HH.T && /^test/.test(HH.zu)) hhStand(M.midi ? 'kabelStill' : 'still');
}
/* Wächter: läuft immer, rechnet fast nichts. Die Frist beginnt, wenn ein neuer Ton verlangt wird, ein falscher Ton verlängert sie nicht */
/* 26.12. (Runde 2): fester kleiner Weg zur Hilfekarte. Die Karte kommt je Stelle nur einmal von selbst. Wer sie weggetippt hat und weiter nicht gehört wird,
   fand sie nicht wieder. Jetzt steht in der Hörleiste, sobald die App an einer Stelle HH.KN ms auf den Ton wartet, eine kleine Zeile, die dieselbe Karte öffnet.
   Sie entsteht hier (eine ältere Seite kennt sie nicht) und ist nur zu sehen, solange gewartet wird. Die Karte selbst steht in BLAETTER (.hoerk). */
function hhKnopf(an) {
  var b = $('mhilf');
  if (!an) { if (b && b.style.display !== 'none') b.style.display = 'none'; return; }
  if (!b) {
    var mb = $('micbar'); if (!mb) return;
    b = document.createElement('button'); b.type = 'button'; b.id = 'mhilf'; b.textContent = HHT.frage;
    b.onclick = function (e) { e.stopPropagation(); if (HH.el || !M.on || !P.active || P.fin || P.mode !== 'wait') return; HH.gez[M.i] = 1; hhZeigen('stelle'); };
    mb.appendChild(b);
  }
  if (b.style.display !== '') b.style.display = '';
}
/* 26.12. (Prüfung 2, W1): Die Karte „Ich höre nichts“ legte sich übers Spiel, obwohl die App den Nutzer eben gehört hatte: HH.max und HH.fa beginnen bei jedem Ton
   bei null, dass das Mikrofon schon funktioniert hat, zählte nicht. Ein Anfänger sucht aber oft länger als 8 Sekunden. Jetzt gilt: Hat die App in dieser Sitzung
   schon einen Ton erkannt (richtig oder falsch) oder den Hörtest bestanden (HH.hat, getrennt für Mikrofon und Kabel), kommt die Karte nie von selbst. Stattdessen steht
   nach HH.TR ms Ruhe einmal je Stelle ein kleiner Satz in der Hörleiste, der beim Suchen hilft. Kein Blatt, keine Sperre, kein Anhalten. Die Zeile „Ton kommt nicht an?“
   öffnet die Karte weiter von Hand, und wer in dieser Sitzung noch nie gehört wurde, bekommt sie wie bisher nach HH.T. */
function hhHat() { return HH.hat === (M.midi ? 2 : 1); }
function hhZeit() {
  var N = M.E.map(lekt() ? nmKurz : nmo), t = N.length > 1 ? N.slice(0, -1).join(', ') + ' und ' + N[N.length - 1] : N[0];
  M.vT = 0; micShow(M.E, null, 'nah zeit', (N.length > 1 ? HHT.zeitN : HHT.zeit1).replace('{t}', t));
}
function hhWacht() {
  if (HH.el || testFalle()) { hhKnopf(false); return; }   /* unter Automatik nur mit kt:test:erste = 1: ältere Prüfabläufe warten unter Last auch mal länger als 8 s auf ihren nächsten Schritt */
  var ziel = M.on && P.active && !P.fin && !P.start && P.mode === 'wait' && v.paused && M.E.length && !M.adv && M.i <= P.k1 && !document.hidden;
  if (!ziel) { HH.k = -1; hhKnopf(false); return; }
  var now = performance.now();
  if (HH.k !== M.i) { HH.k = M.i; HH.seit = HH.ab = HH.ruh = now; HH.max = 0; HH.fa = 0; hhKnopf(false); return; }
  hhKnopf(now - HH.ab >= HH.KN);
  if (HH.gez[M.i]) return;
  if ($('lkarte') || $('resc').style.display === 'flex' || document.querySelector('.micdeny,.stfblatt,.smenu,.mikvor') || $('psheet').style.display === 'block' || $('sheet').style.display === 'block') { HH.seit = HH.ruh = now; return; }   /* liegt etwas darüber, zählt die Zeit nicht */
  if (hhHat()) { if (now - HH.ruh >= HH.TR && !HH.gez['z' + M.i]) { HH.gez['z' + M.i] = 1; hhZeit(); } return; }
  if (now - HH.seit < HH.T) return;
  HH.gez[M.i] = 1; hhZeigen('stelle');
}
setInterval(hhWacht, 400);
/* 26.12. (Fund T21): die zwölf Stilschalter „Für Tüftler“ sind nichts für Käufer. Sie stehen nur noch mit ?dbg=1 in den Einstellungen, ihre gespeicherten Werte gelten weiter */
(function () { if (/[?&]dbg=1\b/.test(location.search)) return; var t = document.querySelector('details.stuef'); if (t) { t.hidden = true; t.style.display = 'none'; } })();
(function () { var st = document.createElement('style'); st.textContent = '#mhilf{flex:0 0 100%;width:0;min-width:100%;pointer-events:auto;background:none;border:0;margin:0;padding:6px 8px 4px;min-height:30px;font:500 12px/1.2 var(--ui);color:var(--mut);text-decoration:underline;text-underline-offset:3px;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}#mhilf:active{color:var(--elf)}.hoerk .p{gap:10px}.hoerk h3{margin:6px 0 0;font:600 24px/1.15 var(--serif);color:#F5F1FF}.hoerk.gut h3{color:#7BE7B0}.hoerk p{margin:0;font-size:15px;line-height:1.5;color:#D3CFDB}.hh-pg{flex:none;height:24px;border-radius:12px;background:#140E2A;border:1px solid #2E2453;overflow:hidden;position:relative}.hh-pg i{position:absolute;inset:0;transform-origin:0 50%;transform:scaleX(.02);border-radius:12px;background:linear-gradient(90deg,#5A21BE,#C49AFF);transition:transform .1s linear}.hh-pg.an i{background:linear-gradient(90deg,#1E9E6A,#7BE7B0)}.hh-pt{display:block;margin-top:-4px;font-size:13px;color:#B9AECB}.hh-kl{display:flex;flex-direction:column;align-items:center;gap:6px}.hh-kl svg{width:100%;max-width:340px;height:60px;display:block}.hh-kl .w{fill:#F3EEFA;stroke:#2E2453;stroke-width:.3}.hh-kl .s{fill:#1A1529}.hh-kl .z{fill:#FFC857;stroke:#2E2453;stroke-width:.3}.hh-kl b{font:600 18px var(--ui);color:#FFC857}.hh-b{display:flex;flex-direction:column;gap:8px}.hh-b .key,.hh-b .ghost{min-height:48px;margin:0;width:100%}.hh-2{display:flex;gap:8px}.hh-2 .ghost{flex:1;min-width:0;padding:6px 8px;font-size:14.5px;line-height:1.2;white-space:normal}#hhead .hs-ring.mw{gap:0}#hhead .hs-ring.mw svg{width:20px;height:20px}#hhead .hs-ring.mw small{margin-top:2px;font:600 9.5px/1 var(--ui);color:#F0CFA6;letter-spacing:.02em}@media(max-width:350px){#bnav{padding-left:4px!important;padding-right:4px!important;gap:0!important}#bnav button,#bnav button b{font-size:9.800px!important;letter-spacing:-.1px}}' +
  /* 26.12. (Runde 2): im Querformat (782 x 384) lagen die Wege der Hilfekarte unter dem Rand, die Karte ließ sich nur schieben. Dort ist sie jetzt flacher: kleinere Schrift,
     Taste und Name nebeneinander, Knöpfe nebeneinander. Alles steht ohne Schieben im Bild. */
  '@media(orientation:landscape) and (max-height:480px){.hoerk .p{gap:6px;padding-top:2px;padding-bottom:calc(10px + env(safe-area-inset-bottom))}.hoerk .grab{margin:4px auto 4px}.hoerk h3{margin:0;font-size:19px}.hoerk p{font-size:13.5px;line-height:1.35}.hh-pg{height:14px;border-radius:7px}.hh-pg i{border-radius:7px}.hh-pt{margin-top:-2px;font-size:12px}.hh-kl{flex-direction:row;justify-content:center;gap:14px}.hh-kl svg{height:36px;max-width:260px}.hh-b{flex-direction:row;flex-wrap:wrap;gap:6px}.hh-b .key,.hh-b .ghost{min-height:40px;width:auto;flex:1 1 30%}.hh-b .hh-2{flex:1 1 100%;gap:6px}.hh-2 .ghost{min-height:40px}}'; document.head.appendChild(st); })();
/* Hörtest: nur beim allerersten Start von Lektion 1, danach nie wieder (kt:hoertest).
   26.12. (Prüfung 2, K8): gemerkt wird er erst, wenn er bestanden ist (hhLauf) oder bewusst übersprungen wurde („Ich habe gerade kein Klavier“, hhAnsehen).
   Vorher galt er schon beim Öffnen als erledigt: Wer mit Zurück abbrach, sah ihn nie wieder. */
function hoerTestFaellig() { return lekt() === 1 && !merk('kt:hoertest') && !testFalle(); }
function hoerTest(dann) { M.E = []; $('micbar').style.display = 'none'; hhZeigen('test'); HH.test = dann; }
/* 26.12. (Fund N10): eigener Schritt vor der Mikrofon-Frage des Handys. Einmal, und nur wenn das Handy gleich wirklich fragt */
function mikVorherNoetig() { return !midiAn() && MICP.st !== 'granted' && MICP.st !== 'denied' && !merk('kt:mikerkl') && !testFalle(); }
function mikVorher(ja, nein, zurueck) {
  var old = document.querySelector('.mikvor'); if (old) old.remove();
  var el = document.createElement('div'); el.className = 'bsheet micdeny mikvor';
  el.innerHTML = '<div class="p" role="dialog" aria-modal="true" aria-label="Mikrofon"><div class="grab"></div><h3>Darf die App zuhören?</h3>' +
    '<p>Die App hört nur zu, um deine Töne zu erkennen. Nichts wird gespeichert oder verschickt.</p><p>Gleich fragt dein Handy nach dem Mikrofon. Tippe dort auf „Zulassen“.</p>' +
    '<button class="key mdgo" type="button">Mikrofon erlauben</button><button class="ghost mdno" type="button">Ohne Mikrofon weiter</button></div>';
  document.body.appendChild(el);
  var close = function () { if (el.parentNode) el.parentNode.removeChild(el); };
  el.ktZu = function () { close(); zurueck(); };
  el.querySelector('.mdno').onclick = function () { close(); nein(); }; el.onclick = function (e) { if (e.target === el) el.ktZu(); };
  el.querySelector('.mdgo').onclick = function () { merk('kt:mikerkl', '1'); close(); ja(); };
}
/* 26.12. (Fund N11): „ohne Mikrofon“ ist eine Entscheidung, die gilt, bis man das Mikrofon doch erlaubt */
function ohneMik() { return merk('kt:ohnemik') === '1' && !midiAn() && MICP.st !== 'granted'; }
/* ---- Mikro-Test: nimmt genau das auf, was die App hört (ohne Handy-Filter), plus was sie daraus gemacht hat ---- */
var MR = { on: false, chunks: [], n: 0, log: [], t0: 0 };
function recLog(ev, d) { if (!MR.on || !M.sr) return; var o = { t: +((M.total / M.sr) - MR.t0).toFixed(3), ev: ev }; for (var k in d) o[k] = d[k]; MR.log.push(o); }
function recStart() {
  var go = function () { MR.on = true; MR.chunks = []; MR.n = 0; MR.log = []; MR.t0 = M.total / M.sr; recLog('start', { song: S.fname || S.songId || '', i: M.i, E: M.E }); $('mrec').textContent = 'Stopp'; $('mrec').classList.add('rec'); $('micbar').classList.add('rec'); toast('Aufnahme läuft. Spiel 30 bis 60 Sekunden wie immer, dann Stopp.'); };
  if (M.midi) micStop(); if (M.on) go(); else { MR.will = true; micStart(function () { MR.will = false; go(); micResync(); }, function (t) { MR.will = false; toast(t); }); MR.will = false; }
}
function recStop() {
  if (!MR.on) return; MR.on = false; $('mrec').textContent = 'Aufnehmen'; $('mrec').classList.remove('rec'); $('micbar').classList.remove('rec');
  var n = MR.n, sr = M.sr || 48000, pcm = new Int16Array(n), o = 0;
  MR.chunks.forEach(function (c) { for (var i = 0; i < c.length && o < n; i++) pcm[o++] = Math.max(-32767, Math.min(32767, Math.round(c[i] * 32767))); });
  var set = {}; try { set = M.stream.getAudioTracks()[0].getSettings(); } catch (e) {}
  var info = JSON.stringify({ app: VERSION, ua: navigator.userAgent, sr: sr, track: set, focus: S.focus, speed: S.speed, log: MR.log });
  var ib = new TextEncoder().encode(info), il = ib.length + (ib.length & 1);
  var buf = new ArrayBuffer(44 + pcm.length * 2 + 8 + il), dv = new DataView(buf), w = function (p, s) { for (var i = 0; i < s.length; i++) dv.setUint8(p + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); dv.setUint32(4, buf.byteLength - 8, true); w(8, 'WAVE'); w(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, pcm.length * 2, true);
  new Int16Array(buf, 44, pcm.length).set(pcm);
  var q = 44 + pcm.length * 2; w(q, 'ktlg'); dv.setUint32(q + 4, ib.length, true); new Uint8Array(buf, q + 8, ib.length).set(ib);
  MR.chunks = [];
  var d = new Date(), name = 'Mikrotest-' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2) + '-' + ('0' + d.getHours()).slice(-2) + ('0' + d.getMinutes()).slice(-2) + '.wav';
  var blob = new Blob([buf], { type: 'audio/wav' }), file = null; try { file = new File([blob], name, { type: 'audio/wav' }); } catch (e) {}
  /* nichts automatisch speichern: erst fragen, dann teilen */
  var tE = $('toast'); clearTimeout(toastT); tE.innerHTML = 'Aufnahme fertig (' + Math.round(n / sr) + ' s). <button id="rsend">Teilen</button><button id="rdrop">Verwerfen</button>'; tE.style.display = 'block';
  $('rdrop').onclick = function () { tE.style.display = 'none'; blob = null; };
  $('rsend').onclick = function () {
    tE.style.display = 'none';
    if (window.KTNative && KTNative.shareFile) {   /* Android-App: Teilen über das System (WhatsApp, Drive, Claude ...) */
      var fr = new FileReader(); fr.onload = function () { try { KTNative.shareFile(String(fr.result).split(',')[1], name, 'audio/wav'); } catch (e) { dl(); } }; fr.readAsDataURL(blob);
    } else if (file && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: 'Mikro-Test Klavando' }).catch(function () {});
    else dl();
  };
  function dl() { var u = URL.createObjectURL(blob), el = document.createElement('a'); el.href = u; el.download = name; document.body.appendChild(el); el.click(); setTimeout(function () { URL.revokeObjectURL(u); el.remove(); }, 4000); toast('Gespeichert: ' + name); }
}
/* 24.12.2026: Hör-KI (kthoer.js) entscheidet, welche Tasten wirklich gedrückt wurden. Rückfall auf die festen Regeln: ?hoer=0 */
var HOER = !/[?&]hoer=0/.test(location.search);
/* 26.12.2026: Vorgriff-Regel beim Mitspielen (followNeu), Rückfall ?vorgriff=0 */
var VORGRIFF = !/[?&]vorgriff=0/.test(location.search);
/* 24.12.2026 (Marvin: „schneller, also quasi richtige Geschwindigkeit“): ein neues Paket vom Mikrofon. Ausgewertet wird sofort, nicht erst beim nächsten Durchgang */
function micPaket(x) {
  /* 24.12.2026: Mikrofone mit 96000 Werten je Sekunde (viele PCs) auf 48000 bringen. Die Auswertung sah dort sonst nur halb so lange hin: 91 statt 95 von 100 richtig gewertet. Gilt auch mit ?hoer=0 */
  if (M.teil > 1) { var tl = M.teil, hx = new Float32Array(x.length / tl | 0); for (var h = 0; h < hx.length; h++) { var hs = 0; for (var h2 = 0; h2 < tl; h2++) hs += x[h * tl + h2]; hx[h] = hs / tl; } x = hx; }
  var rl = M.ring.length;
  if (MR.on) { MR.chunks.push(Float32Array.from(x)); MR.n += x.length; if (MR.n > M.sr * 90) setTimeout(recStop, 0); }
  /* viele Handys liefern anfangs Stille: erst ab echtem Signal zählt die Zeit zum Einschwingen */
  if (M.live < 0) { var ss = 0; for (var j0 = 0; j0 < x.length; j0 += 4) ss += x[j0] * x[j0]; if (ss / (x.length / 4) > 1e-11) M.live = M.total / M.sr; }
  for (var j = 0; j < x.length; j++) M.ring[(M.wpos + j) % rl] = x[j];
  M.wpos = (M.wpos + x.length) % rl; M.total += x.length;
  if (M.ctx) M.lag.push(M.ctx.currentTime - M.total / M.sr); while (M.lag.length > 2 * M.sr / x.length) M.lag.shift();
  var spielt = MIT23 && P.active && P.mode === 'play';
  if (spielt || FLUSS) { if (!M.fo) M.fo = new window.KTFollow(M.sr, M.total - x.length, HOER && VORGRIFF ? null : { ohneKi: !HOER, vorgriff: VORGRIFF ? 1 : 0 }); M.fo.feed(x); } else M.fo = null;
  if (spielt) { M.odAus = true; followNeu(M.total / M.sr); return; }
  if (M.odAus) { M.odAus = false; M.od = new window.KTOnset(M.sr); M.od.pos = M.total - x.length; }   /* beim Mitspielen stand seine Uhr still */
  M.od.feed(x).forEach(function (o) { M.ses.addOnset(o); });
  if (FLUSS) flussTick(M.total / M.sr);
}
/* Pakete zu 1024 Werten (21 ms statt 85) aus einem eigenen Ton-Strang: hakt das Bild, geht dort kein Ton verloren. Kann das Gerät das nicht, wie bisher */
function micQuelle(ctx, src, g) {
  var weg = 0, node = null;   /* 1: Ton-Strang liefert, 2: alter Weg läuft */
  function alt() {
    if (weg || M.ctx !== ctx) return; weg = 2; if (node) { node.port.onmessage = null; try { src.disconnect(node); node.disconnect(); } catch (e) {} }
    var proc = ctx.createScriptProcessor(FLUSS ? 2048 : 4096, 1, 1); proc.onaudioprocess = function (e) { if (M.ctx === ctx) micPaket(e.inputBuffer.getChannelData(0)); };
    src.connect(proc); proc.connect(g); M.proc = proc;
  }
  if (!FLUSS || !ctx.audioWorklet || !window.AudioWorkletNode) { alt(); return; }
  var url = URL.createObjectURL(new Blob(["registerProcessor('kt-mikro',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(1024);this.n=0}process(i){const c=i[0]&&i[0][0];if(c)for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===1024){this.port.postMessage(this.b,[this.b.buffer]);this.b=new Float32Array(1024);this.n=0}}return true}})"], { type: 'text/javascript' }));
  setTimeout(alt, 1500);   /* kommt bis dahin kein Paket, nimmt die App den alten Weg */
  ctx.audioWorklet.addModule(url).then(function () {
    URL.revokeObjectURL(url); if (weg || M.ctx !== ctx) return;
    node = new window.AudioWorkletNode(ctx, 'kt-mikro', { numberOfInputs: 1, numberOfOutputs: 1 });
    node.port.onmessage = function (e) { if (weg === 2 || M.ctx !== ctx) return; weg = 1; micPaket(e.data); };
    src.connect(node); node.connect(g); M.proc = node;
  }).catch(alt);
}
/* 13.12.: onFail(Text) wird bei jedem Scheitern gerufen (auch ohne Mikrofon auf dem Gerät), damit eine Übung nie halb gestartet hängen bleibt */
function micStart(cb, onFail) {
  var fail = function (t) { if (onFail) onFail(t); else if (/nicht erlaubt/.test(t)) toast(t, 'OK'); else toast(t); };   /* die Anleitung bleibt stehen, bis man sie gelesen hat */
  if (S.demo || !S.vevents.length) { toast('Erst ein Video wählen'); return; }
  if (midiAn() && !M.on && !MR.will) { midiStart(cb); return; }
  if (!window.KTListen || !window.KTSession) { fail('Mithören nicht geladen.'); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { fail('Dieses Gerät erlaubt hier kein Mikrofon.'); return; }
  /* 13.12. (Prüfer): doppeltes Tippen öffnete zwei Mikrofone, das erste blieb für immer an */
  var fuerUeb = P.active && P.byMic;
  if (M.on) return; if (M.pend && Date.now() - M.pend < 15000) { toast('Mikrofon wird noch freigegeben …'); return; } M.pend = Date.now();
  navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } }).then(function (stream) {
    M.pend = false;
    /* App ist inzwischen im Hintergrund: Mikrofon sofort wieder zu, nicht heimlich mithören */
    if (document.hidden) { stream.getTracks().forEach(function (t) { t.stop(); }); if (P.active && P.byMic) pracStop(); return; }
    /* 22.12.: Zurück getippt, während das Handy noch nach dem Mikrofon fragte: die Übung ist weg, also auch das Mikrofon wieder zu (blieb vorher an) */
    if (fuerUeb && !(P.active && P.byMic)) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
    var AC = window.AudioContext || window.webkitAudioContext; M.ctx = new AC(); M.teil = Math.max(1, Math.floor(M.ctx.sampleRate / 44000)); M.sr = M.ctx.sampleRate / M.teil; M.stream = stream;
    micWacht(stream);
    var src = M.ctx.createMediaStreamSource(stream), g = M.ctx.createGain(); g.gain.value = 0;
    M.an = new window.KTListen.Analyzer(M.sr, 16384); M.an2 = new window.KTListen.Analyzer(M.sr, 4096); M.od = new window.KTOnset(M.sr); M.ses = new window.KTSession();
    M.wpos = 0; M.total = 0; M.live = -1; M.lag = []; M.fo = null; M.ts = -1; M.fl = flussNeu();
    g.connect(M.ctx.destination); micQuelle(M.ctx, src, g);
    if (M.ctx.state === 'suspended') M.ctx.resume();
    M.on = true; M.ok = 0; M.bad = 0; if (typeof MICP !== 'undefined') MICP.st = 'granted'; S.stepOn = false; S.stopAt = null; M.timer = setInterval(micTick, 60); setTimeout(awakeSync, 0);
    $('micbtn').classList.add('on'); $('chip').style.display = 'none'; updateUI();
    if (cb) cb(); else { micResync(); toast('Mithören an. Spiel die gezeigten Töne'); }
  }).catch(function (err) {
    M.pend = false;
    if (fuerUeb && !(P.active && P.byMic)) return;   /* Übung schon verlassen: nicht hinterher noch „Ansehen“ starten */
    if (P.active && P.byMic) { P.byMic = false; pracStop(); }   /* sonst blieb die Übung „an“, obwohl nichts lief */
    var m = (err && err.name) || ''; 
    fail(m === 'NotAllowedError' || m === 'SecurityError' ? 'Mikrofon nicht erlaubt. ' + micHowTo() : 'Mikrofon nicht verfügbar.');   /* 26.12. (F32): derselbe Weg wie auf der Karte (vorher hier „Einstellungen deines Handys“, dort „Schloss neben der Adresse“) */
  });
}
/* ---- E-Piano per Kabel (26.12.2026, ktmidi.js) ---- Statt des Mikrofons liefern die Tasten selbst. Alles danach (Warten, Fluss, Mitspielen, Sterne) bleibt gleich:
   die Uhr zählt in Millisekunden ab 10 s, Follow und Session aus ktmidi.js antworten wie ihre Vorbilder in ktlisten.js. */
/* hängt ein E-Piano dran und ist es gewollt? Auch ein Mischpult oder Audiogerät kann sich als MIDI melden, dann schaltet man auf das Mikrofon um */
function midiAn() { return !!window.KTMidi && KTMidi.bereit() && S.set.midi !== false; }
function midiStart(cb) {
  var t0 = performance.now(); M.midi = true; M.t0 = t0 / 1000 - 10; M.sr = 1000; M.teil = 1; M.an = null; M.stream = null; M.proc = null;
  M.ctx = { state: 'running', close: function () {}, get currentTime() { return performance.now() / 1000 - M.t0; } };
  M.wpos = 0; M.total = 10000; M.live = 0; M.lag = []; M.ts = -1; M.deaf = 0; M.ses = new KTMidi.Session(); M.fo = new KTMidi.Follow(); M.fl = flussNeu();
  M.on = true; M.ok = 0; M.bad = 0; S.stepOn = false; S.stopAt = null; clearInterval(M.timer); M.timer = setInterval(midiTick, 16); setTimeout(awakeSync, 0);
  $('micbtn').classList.add('on'); $('chip').style.display = 'none'; updateUI();
  if (cb) cb(); else { micResync(); toast('E-Piano hört mit. Spiel die gezeigten Töne'); }
}
function midiTick() {
  if (!M.on || !M.midi) return; M.total = M.ctx.currentTime * 1000; var t = M.total / 1000;
  if (P.active && P.mode === 'play') { followNeu(t); return; }
  if (P.active && P.mode !== 'wait') return;
  M.ses.mit = M.i < S.vevents.length ? andereHand(S.vevents[M.i].t) : null; flussTick(t);
  if (!v.paused || !M.E.length || M.i >= S.vevents.length) return;
  micUrteil(M.ses.push(null, t), t);
}
function midiTaste(p, an, t) {
  if (an) HH.taste = performance.now();
  if (M.on && M.midi) {
    /* Im Fluss läuft das Video weiter, da fragt niemand nach falschen Tasten: jede, die weder dran ist noch zur anderen Hand gehört, zählt darum sofort als Fehler */
    if (an && P.active && P.mode === 'wait' && !P.fin && !v.paused && M.i <= P.k1 && [M.i - 1, M.i, M.i + 1].every(function (k) { return evPitches(k).indexOf(p) < 0; }) && (andereHand(S.vevents[M.i].t) || []).indexOf(p) < 0) { pracOnWrong(M.i, 0); M.bad++; P.combo = 0; flashKeys([p], false, 0.6); }
    if (an) M.fo.taste(p, t - M.t0); M.ses.taste(p, t - M.t0, an); midiTick();
  }
  else if (an && !M.on && !S.demo && v.paused && !P.active) flashKeys([p], true, 0.35);   /* ohne Übung leuchtet die Taste kurz: man sieht sofort, dass das Kabel geht */
  if (an) midiZeile(p);
}
/* Zeile in den Einstellungen und im Übungsblatt */
function midiZeile(p) {
  var N = window.KTMidi ? KTMidi.namen() : [], da = N.length > 0, on = midiAn(), geht = !!window.KTMidi && KTMidi.da();
  [['rowmidi', 'midiinfo', 'midigo'], ['rowmidi2', 'midiinfo2', 'midigo2']].forEach(function (q, i) {
    var row = $(q[0]); if (!row) return; row.style.display = geht || !i ? '' : 'none'; $(q[2]).style.display = geht ? '' : 'none'; $(q[2]).textContent = da ? 'Umschalten' : 'Verbinden'; $(q[2]).classList.toggle('ja', on);
    $(q[1]).textContent = !geht ? 'Geht in der Android-App und in Chrome oder Edge, nicht auf iPhone und iPad.' : da && !on ? N.join(', ') + ' ist verbunden, aber gerade hört das Mikrofon zu.' : on ? (p ? 'Taste ' + nmo(p) + ' kommt an.' : N.join(', ') + ' ist verbunden, das Mikrofon bleibt aus.') : 'Genauer als das Mikrofon: die App sieht jede Taste.';
  });
  Array.prototype.forEach.call(document.querySelectorAll('#pmodes .mtag.mic'), function (e) { e.textContent = on ? 'mit E-Piano' : 'mit Mikrofon'; });
  var m = document.querySelector('#rowmusic small'); if (m) m.textContent = on ? 'Das Stück läuft leise mit' : 'Nur mit Kopfhörern, sonst hört das Mikrofon die Musik mit';
  /* 26.12. (Fund F31): beim Ansehen hört niemand zu, die Zeile zum E-Piano gehört dort nicht hin. Und der Tipp darüber („Stell das Handy nah ans Klavier“) blieb nach dem Verbinden stehen */
  var r2 = $('rowmidi2'), ps = $('psheet'); if (r2 && typeof PS === 'object' && PS && PS.mode === 'watch') r2.style.display = 'none';
  if (ps && ps.style.display === 'block' && typeof PS === 'object' && PS) pmHelp();
}
function midiTipp() {
  if (KTMidi.bereit()) { S.set.midi = S.set.midi === false; saveSettings(); if (M.on && !P.active) micStop(); midiZeile(); toast(midiAn() ? 'Jetzt zählt, was du auf dem E-Piano drückst' : 'Jetzt hört das Mikrofon zu'); return; }
  S.set.midi = true; saveSettings();
  KTMidi.verbinden().then(function (N) {
    midiZeile(); if (N.length) { toast(N[0] + ' ist verbunden. Drück eine Taste zum Testen'); return; }
    ['midiinfo', 'midiinfo2'].forEach(function (q) { $(q).textContent = 'Noch kein E-Piano gefunden. Schalte es ein und verbinde seine USB-Buchse („USB to Host“) mit dem Handy. Sobald es da ist, steht es hier.'; });
  }, function () { ['midiinfo', 'midiinfo2'].forEach(function (q) { $(q).textContent = window.KTNative ? 'Dein Handy lässt den Zugriff gerade nicht zu. Schließ die App einmal ganz und öffne sie neu.' : 'Der Browser hat den Zugriff gesperrt. Tippe oben neben der Adresse auf das Schloss und erlaube MIDI-Geräte.'; }); });
}
if (window.KTMidi) {
  KTMidi.setzen(midiTaste, function (N, vor) {
    midiZeile();
    if (N.length > vor.length) { var W = P.active && P.mode === 'wait' && !P.fin, um = midiAn() && M.on && !M.midi && !MR.on && (W || !P.active);
      if (um) { var k = M.i; ohrWechsel(function () { micTarget(k, null); }); }   /* mitten in der Übung eingesteckt: an derselben Stelle weiter, ab jetzt per Kabel */
      toast(N[N.length - 1] + (midiAn() && P.active && !P.fin && !um ? ' verbunden. Gilt ab der nächsten Übung' : ' verbunden. Die App sieht jetzt jede Taste')); }
    else if (!N.length) {
      if (M.midi && P.active && P.fin) ohrWechsel(null);   /* Ergebnis bleibt stehen */
      else if (M.midi && P.active) { micStop(); v.pause(); openPractice(); toast('E-Piano getrennt. Starte die Übung neu, dann hört das Mikrofon zu'); return; }
      else if (M.midi) micStop();
      toast('E-Piano getrennt');
    }
  });
  ['midigo', 'midigo2'].forEach(function (q) { if ($(q)) $(q).onclick = midiTipp; }); midiZeile(); setTimeout(KTMidi.still, 1500);
}
/* Ohr der App austauschen, ohne die Übung zu beenden */
function ohrWechsel(weiter) { var by = P.byMic, ak = P.active; P.active = false; micStop(); P.active = ak; P.byMic = by; P.flowTo = null; if (weiter && ak) midiStart(weiter); else if (weiter) midiStart(); }
/* 26.12. (Paket Technik, Fund 26): Endet die Mikrofon-Spur von außen (Anruf, Kopfhörer verbindet sich, ein anderes Programm nimmt das Mikrofon), merkte die App es nicht.
   „Warten auf jeden Ton“ wartete dann ohne Ende. Jetzt: Übung und Mithören aus, Video angehalten, und die App sagt, warum. Stumm zählt erst nach 2 s (kurze Systemtöne nicht). */
function micWacht(stream) {
  var weg = function () {
    if (M.stream !== stream || !M.on) return;
    var ueb = P.active;
    try { v.pause(); } catch (e) {}
    micStop();
    toast(ueb ? 'Das Mikrofon ist weg, zum Beispiel durch einen Anruf oder einen Kopfhörer. Die Übung ist angehalten. Starte sie nochmal, wenn es wieder frei ist.' : 'Das Mikrofon ist weg, zum Beispiel durch einen Anruf oder einen Kopfhörer. Mithören ist aus.', 'OK');
  };
  try {
    stream.getAudioTracks().forEach(function (tr) {
      tr.addEventListener('ended', weg);
      tr.addEventListener('mute', function () { setTimeout(function () { if (tr.readyState === 'ended' || tr.muted) weg(); }, 2000); });
    });
  } catch (e) {}
}
function micStop() {
  if (MR.on) recStop();
  if (P.active) { P.byMic = false; pracStop(); }
  if (M.fl && M.fl.bis != null) v.pause(); flussAus(); M.on = false; clearInterval(M.timer);
  try { if (M.proc) M.proc.disconnect(); if (M.stream) M.stream.getTracks().forEach(function (t) { t.stop(); }); if (M.ctx) M.ctx.close(); } catch (e) {}
  M.proc = null; M.stream = null; M.ctx = null; M.an = null; M.midi = false;
  $('micbar').style.display = 'none'; $('micbtn').classList.remove('on'); applyFocusUI(); updateUI(); setTimeout(awakeSync, 0);
}
$('micbtn').onclick = function () { if (P.active) { pracStop(); if (M.on) micStop(); return; } if (M.on) micStop(); else micStart(); };

/* ============ Einstellungen ============ */
function applySettingsUI() {
  $('sHandStyle').value = S.set.handStyle === 'crystal' ? 'crystal' : S.set.handStyle === 'ref' ? 'ref' : 'photo'; $('sSkin').value = S.set.skin || 'warm'; $('sLook').value = S.set.look === 'classic' ? 'classic' : 'neon'; $('rowskin').style.display = S.set.handStyle === 'crystal' ? 'none' : '';
  $('sens').value = S.set.sens; $('sWidth').value = String(S.set.width); $('sFall').value = String(S.set.fall); if ($('sFall').selectedIndex < 0) { var fo = Array.prototype.map.call($('sFall').options, function (o) { return +o.value; }); $('sFall').value = String(fo.reduce(function (b, x) { return Math.abs(x - S.set.fall) < Math.abs(b - S.set.fall) ? x : b; })); } $('sSync').value = S.set.sync; syncText();
  [['tHands', 'hands'], ['tNames', 'names'], ['tFzahl', 'fzahl'], ['tFx', 'fx'], ['tGhost', 'ghost'], ['tVideo', 'video']].forEach(function (p) { $(p[0]).classList.toggle('on', !!S.set[p[1]]); });
  if ($('rowakk')) { $('rowakk').style.display = window.KTAkkord && KTAkkord.an(S.set) ? '' : 'none'; $('tAkk').classList.toggle('on', S.set.akkn !== false); }   /* eine alte Seite aus dem Zwischenspeicher hat die Zeile noch nicht */
  $('vwrap').classList.toggle('hide', !S.set.video || !v.videoWidth);
  $('vidbtn').classList.toggle('on', !!S.set.video); setTimeout(function () { renderTimelineLayer(); dirty(); }, 60);
  $('ver').textContent = 'v' + VERSION; $('tPerf').classList.toggle('on', PERF.hud); $('t3d').classList.toggle('on', !!S.set.stage3d); $('t3dh').classList.toggle('on', S.set.hand3d !== false); $('tcb').classList.toggle('on', !!S.set.cb); $('sFxq').value = String(S.set.fxq || 0); syncThemeUI();
  $('bkinfo').textContent = S.diag && S.diag.weg ? diagKurz(S.diag) : S.notes.length && !S.demo ? 'Erkannt mit einer alten Fassung, ohne Bericht. Neu analysieren holt die beste Erkennung.' : S.backend ? 'Letzter Rechenweg: ' + (BACKEND_TXT[S.backend] || S.backend) : 'Rechnet die KI-Erkennung nochmal durch';
}
function bindToggle(id, key) { $(id).onclick = function () { S.set[key] = !S.set[key]; saveSettings(); applySettingsUI(); dirty(); }; }
if ($('tAkk')) $('tAkk').onclick = function () { S.set.akkn = S.set.akkn === false; saveSettings(); applySettingsUI(); dirty(); };
bindToggle('tHands', 'hands'); bindToggle('tNames', 'names'); bindToggle('tFzahl', 'fzahl'); bindToggle('tFx', 'fx'); bindToggle('tGhost', 'ghost'); bindToggle('tVideo', 'video');
$('sWidth').onchange = function () { S.set.width = this.value; saveSettings(); dirty(); };
$('sHandStyle').onchange = function () { S.set.handStyle = this.value; $('rowskin').style.display = this.value === 'crystal' ? 'none' : ''; saveSettings(); dirty(); };
$('sLook').onchange = function () { S.set.look = this.value; saveSettings(); applyLook(); };
function syncThemeUI() {
  $('sTheme').value = S.set.theme && KTT.THEMES[S.set.theme] ? S.set.theme : 'auto';
  var song = !S.demo && !!S.songId, fixed = $('sTheme').value !== 'auto';
  $('rowthsong').style.display = song && !fixed ? '' : 'none';
  if (song) {
    var own = ''; try { own = localStorage.getItem('kt:theme:' + S.songId) || ''; } catch (e) {}
    var au = ''; try { au = localStorage.getItem('kt:themeauto:' + S.songId) || ''; } catch (e) {}
    $('sThemeSong').options[0].textContent = 'Automatisch' + (au && KTT.THEMES[au] ? ' (' + KTT.THEMES[au].name + ')' : '');
    $('sThemeSong').value = KTT.THEMES[own] ? own : '';
  }
}
$('sTheme').onchange = function () { S.set.theme = this.value; saveSettings(); syncThemeUI(); applyTheme(false); };
$('sThemeSong').onchange = function () {
  if (!S.songId) return;
  try { if (this.value) localStorage.setItem('kt:theme:' + S.songId, this.value); else localStorage.removeItem('kt:theme:' + S.songId); } catch (e) {}
  applyTheme(false);
};
$('t3d').onclick = function () { S.set.stage3d = !S.set.stage3d; this.classList.toggle('on', S.set.stage3d); saveSettings(); if (S.set.stage3d) { ST3.fail = !!ST3.gone; ST3.tries = 0; ST3.again = 0; } dirty(); };
$('t3dh').onclick = function () { S.set.hand3d = S.set.hand3d === false; this.classList.toggle('on', S.set.hand3d !== false); saveSettings(); dirty(); };
$('tcb').onclick = function () { S.set.cb = !S.set.cb; this.classList.toggle('on', S.set.cb); saveSettings(); dirty(); };
$('sFxq').onchange = function () { S.set.fxq = +this.value || 0; if (!S.set.fxq) ST3.lvl = 3; saveSettings(); dirty(); };
$('tPerf').onclick = function () { PERF.hud = !PERF.hud; this.classList.toggle('on', PERF.hud); $('perfhud').style.display = PERF.hud ? 'block' : 'none'; PERF.hudT = 0; dirty(); };
$('sSkin').onchange = function () { S.set.skin = this.value; saveSettings(); dirty(); };
$('sFall').onchange = function () { S.set.fall = parseFloat(this.value); saveSettings(); dirty(); };
$('sSync').oninput = function () { S.set.sync = parseInt(this.value, 10); saveSettings(); dirty(); syncText(); };
/* 26.12. (F37): der Regler zeigte keinen Wert und ließ sich nicht zurücksetzen */
function syncText() {
  var x = parseInt(S.set.sync, 10) || 0;
  if (!$('sSyncT')) return;   /* Seite einer älteren Fassung (kurz nach einem Update möglich): das Feld fehlt dort noch */
  $('sSyncT').textContent = x > 0 ? 'Die Tasten leuchten jetzt ' + x + ' ms früher.' : x < 0 ? 'Die Tasten leuchten jetzt ' + (-x) + ' ms später.' : 'Schieb den Regler, wenn die Tasten zu früh oder zu spät leuchten. Jetzt steht er auf 0.';
  $('sSync0').hidden = x === 0;
}
if ($('sSync0')) $('sSync0').onclick = function () { S.set.sync = 0; $('sSync').value = 0; $('sSync').dispatchEvent(new Event('input', { bubbles: true })); };
$('sens').onchange = function () {
  S.set.sens = parseInt(this.value, 10); saveSettings();
  if (S.raw && !S.demo) { buildFromRaw(); toast(S.notes.length + ' Töne'); } else toast('Dafür einmal „Starten“ bei „Neu analysieren“ tippen');
};
$('erkcopy').onclick = function () { $('sheet').style.display = 'none'; $('perftxt').textContent = diagText(S.diag && S.diag.weg ? S.diag : null); $('perfres').style.display = 'block'; };
if ($('pruefen')) $('pruefen').onclick = function () { $('sheet').style.display = 'none'; pruefOeffnen(); };
$('reanalyze').onclick = function () { $('sheet').style.display = 'none'; reanalyzeNow(); };
if ($('vornoten')) $('vornoten').onclick = function () { $('sheet').style.display = 'none'; vorTausch(); };
$('setbtn').onclick = function () { if (!S.demo && !v.paused && !(window.KTExport && KTExport.state.busy)) v.pause();   /* 26.12. (Fund F52): das Stück lief hinter den Einstellungen weiter */ applySettingsUI(); $('sheet').style.display = 'block'; };
$('sheet').onclick = function (e) { if (e.target === this) this.style.display = 'none'; };
$('file').onchange = function (e) { openFile(e.target.files[0]); e.target.value = ''; };
$('file2').onchange = function (e) { var f = e.target.files[0]; e.target.value = ''; openFile(f); neuWahl(f); };

/* ============ Updates (Service Worker) ============ */
/* 26.12. (Paket Technik): Die App startet jetzt immer aus dem geprüften Speicher ihrer Fassung (sw.js). Eine neue Fassung richtet sich im Hintergrund ein und wartet.
   Sie übernimmt beim nächsten Start der App oder über „Neu laden“ (swJetzt). Eine offene Seite bekommt nie Dateien einer anderen Fassung.
   Angemeldet wird erst, wenn die Startseite steht: beim allerersten Start lud der Service Worker sonst alles ein zweites Mal, während die Seite noch lud. */
var swReg = null, swHatte = false, swSelbst = false, swFragt = false, swStill = false, swAnders = false, swLeise = false, swWahl = 0;
/* 26.12. (Endprüfung 2): Wer von der Startseite die Dateiauswahl öffnete, während ein Update wartete, verlor beim Zurückkommen die gewählte Datei:
   Die Startseite galt als ruhig und lud neu. Jetzt sperrt eine offene Dateiauswahl die stille Übernahme (swWahl: gesperrt bis zu diesem Zeitpunkt),
   bis die Datei da ist oder die Auswahl abgebrochen wurde. Als Netz läuft die Sperre von selbst ab: 10 Minuten nach dem Öffnen, 5 s nach dem Zurückkommen.
   Und die stille Übernahme (swJetzt(true)) sieht direkt vor dem Neuladen noch einmal nach, ob die Startseite immer noch ruhig ist. */
function swWahlAn(e) { var t = e && e.target; return !!t && t.tagName === 'INPUT' && t.type === 'file'; }
document.addEventListener('click', function (e) { if (swWahlAn(e)) swWahl = Date.now() + 600000; }, true);
document.addEventListener('change', function (e) { if (swWahlAn(e)) swWahl = Date.now() + 3000; }, true);   /* die Datei ist da: kurz weiter sperren, bis ihr Fenster offen ist */
document.addEventListener('cancel', function (e) { if (swWahlAn(e)) swWahl = 0; }, true);
function swJetzt(leise) {
  var w = swReg && swReg.waiting, fertig = false;
  var laden = function () {
    if (fertig) return; fertig = true;
    if (swLeise && !swRuhig()) { swLeise = false; swSelbst = false; toast('Neue Version ist da', 'Neu laden', function () { location.reload(); }); return; }   /* inzwischen tut der Nutzer etwas: nur der Hinweis */
    location.reload();
  };
  swLeise = leise === true;
  if (!w) { laden(); return; }
  swSelbst = true; swLaden = laden; try { sessionStorage.setItem('kt:swneu', String(Date.now())); } catch (e) {}
  try { w.postMessage('kt-jetzt'); } catch (e) { laden(); return; }
  setTimeout(laden, 4000);   /* Übernahme kam nicht: trotzdem neu laden, die alte Fassung läuft dann weiter */
}
var swLaden = null;
/* 26.12. (Runde 2): Übernimmt eine neue Fassung, ohne dass diese Seite es gerade verlangt hat (die Startseite hatte beim Laden darum gebeten und die Übernahme kam erst,
   als die App schon stand, beim Umstieg von 6.6.54 nach 9,7 s, oder ein zweites Fenster), lud die Seite mitten im Tipp neu. Jetzt fragt sie die neue Fassung nach ihrer
   Nummer: dieselbe läuft still weiter. Eine andere lädt nur neu, wenn die Startseite ruhig steht und seit SW_STILL ms nichts angetippt wurde, sonst im nächsten
   ruhigen Moment (swSpaetSchau, alle 2 s und beim Zurückkehren) oder beim nächsten Start. Bis dahin steht der Hinweis da. */
var swTipp = Date.now(), swWill = false, swWillT = 0, SW_STILL = 6000;
['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(function (n) { document.addEventListener(n, function () { swTipp = Date.now(); }, { capture: true, passive: true }); });
function swStillJetzt() { return !document.hidden && swRuhig() && Date.now() - swTipp >= SW_STILL; }
function swSpaetSchau() {
  if (!swWill) { clearInterval(swWillT); swWillT = 0; return; }
  if (swStillJetzt()) { swWill = false; clearInterval(swWillT); swWillT = 0; location.reload(); }
}
function swSpaet(nochmal) {
  var c = navigator.serviceWorker.controller; if (!c || swWill) return;
  swWer(c, function (ver) {
    if (ver === VERSION || swWill) return;   /* dieselbe Fassung: nichts zu tun */
    if (!ver && nochmal !== true) { swSpaet(true); return; }   /* keine Antwort in 3 s: einmal nachfragen, statt auf Verdacht neu zu laden */
    if (document.hidden) { location.reload(); return; }   /* im Hintergrund stört das Neuladen niemanden */
    if (swStillJetzt()) { location.reload(); return; }
    swWill = true; if (!swWillT) swWillT = setInterval(swSpaetSchau, 2000);
    if ($('updinfo')) $('updinfo').textContent = 'Neue Version ist bereit';
    toast('Neue Version ist da', 'Neu laden', function () { location.reload(); });
  });
}
/* Fragt die wartende Fassung nach ihrer Versionsnummer (sw.js liest sie aus ihrer eigenen app.js). Keine Antwort in 3 s: leer. */
function swWer(w, dann) {
  var fertig = false, ende = function (ver) { if (fertig) return; fertig = true; dann(ver); };
  try { var mc = new MessageChannel(); mc.port1.onmessage = function (e) { ende((e.data && e.data.version) || ''); }; w.postMessage('kt-wer', [mc.port2]); } catch (e) { ende(''); return; }
  setTimeout(function () { ende(''); }, 3000);
}
/* Steht die App ruhig auf der Startseite? Nur dann darf sie beim Zurückkehren von selbst neu laden: nicht im Spiel, nicht in einer Übung, nicht im Import,
   nicht in der Aufnahme, nicht in der Einführung, kein Blatt und kein Dialog offen, nichts wird gerade getippt. */
function swRuhig() {
  try {
    var ae = document.activeElement;
    if (!document.body.classList.contains('home-on') || $('empty').style.display === 'none' || P.active || M.on || IMP.f) return false;
    if (swWahl) { if (Date.now() < swWahl) return false; swWahl = 0; }   /* eine Dateiauswahl ist offen oder eben beantwortet */
    if (window.KTExport && KTExport.state && KTExport.state.busy) return false;
    if (BLAETTER.some(blattSicht)) return false;   /* 26.12. (Endprüfung 8): dieselbe Liste wie Zurück-Taste und Hintergrund-Sperre */
    if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return false;
    try { if (localStorage.getItem('kt:importing')) return false; } catch (e) {}
    return true;
  } catch (e) { return false; }
}
function swBereit() {
  if (!navigator.serviceWorker.controller) return;   /* erste Einrichtung, kein Update */
  var w = swReg && swReg.waiting; if (!w) return;
  swWer(w, function (ver) {
    /* Dieselbe Fassung wie diese Seite: passiert beim Umstieg von der sw.js bis 6.6.54, die Seite hat die neuen Dateien dann schon aus dem Netz.
       Kein Hinweis und kein Neuladen, die wartende Fassung übernimmt still (vorher stand hier „Neue Version ist da“, obwohl nichts Neues kam). */
    if (ver === VERSION) { if (!swReg || swReg.waiting !== w) return;   /* sie hat inzwischen schon übernommen: sonst bliebe swStill stehen und schluckte die nächste echte Übernahme */
      swStill = true; try { w.postMessage('kt-jetzt'); } catch (e) { swStill = false; } return; }
    swAnders = true;
    if ($('updinfo')) $('updinfo').textContent = 'Neue Version ist bereit';
    if (document.hidden) return;   /* im Hintergrund kein Hinweis: beim Zurückkehren lädt die Startseite von selbst neu, sonst steht es in den Einstellungen */
    toast('Neue Version ist da', 'Neu laden', swJetzt);
  });
}
function swAn() {
  try {
    swHatte = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!swHatte) { swHatte = true; return; }   /* erste Einrichtung übernimmt die offene Seite, da gibt es nichts zu mischen */
      if (swStill) { swStill = false; return; }   /* dieselbe Fassung hat still übernommen */
      if (swSelbst && swLaden) { swLaden(); return; }   /* eigene Übernahme: neu laden (die stille sieht vorher noch einmal nach, ob die Startseite ruhig ist) */
      if (swSelbst) location.reload();
      else swSpaet();   /* 26.12. (Runde 2): nicht von dieser Seite verlangt (späte Übernahme vom Start, anderes Fenster): erst fragen, welche Fassung es ist, dann nur in Ruhe neu laden */
    });
    if (window.ktSwSpaet) swSpaet();   /* die Übernahme kam zwischen Ladebild und dieser Anmeldung */
    navigator.serviceWorker.addEventListener('message', function (e) {
      var m = e.data; if (!m || m.kt !== 'update-fehler') return;
      var voll = m.grund === 'voll', txt = voll ? 'Der Speicher ist voll. Das Update wartet, bis wieder Platz ist.' : 'Das Update hat gerade nicht geklappt. Die App versucht es später von selbst nochmal.';
      if ($('updinfo') && (swFragt || voll)) $('updinfo').textContent = txt;
      var schon = false; try { schon = !!sessionStorage.getItem('kt:updvoll'); sessionStorage.setItem('kt:updvoll', '1'); } catch (x) {}
      if (voll && !schon) toast(txt);
      swFragt = false;
    });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
      swReg = reg;
      if (reg.waiting) swBereit();
      reg.addEventListener('updatefound', function () {
        var nw = reg.installing; if (!nw) return;
        nw.addEventListener('statechange', function () { if (nw.state === 'installed') swBereit(); });
      });
      if (swHatte) reg.update().catch(function () {});   /* die Seite selbst fragt das Netz nicht mehr: hier einmal je Start nach einer neuen Fassung sehen */
    }).catch(function () {});
    /* Zurück aus dem Hintergrund: wartet eine andere Fassung und steht die App ruhig auf der Startseite, lädt sie von selbst neu.
       Die Android-Hülle hält die Seite sonst tagelang offen und bliebe so lange auf der alten Fassung. Mitten im Spiel, im Import oder mit offenem Blatt passiert nichts. */
    document.addEventListener('visibilitychange', function () {
      if (document.hidden || !swReg) return;
      if (swWahl) swWahl = Math.min(swWahl, Date.now() + 5000);   /* zurück aus der Dateiauswahl: kommt in 5 s keine Datei, war es ein Abbruch */
      if (swWill && swRuhig()) { swWill = false; location.reload(); return; }   /* die neue Fassung hat schon übernommen und wartete nur auf einen ruhigen Moment */
      if (swReg.waiting && swAnders && swRuhig()) { swJetzt(true); return; }
      swReg.update().catch(function () {});
    });
    setInterval(function () { if (!document.hidden && swReg) swReg.update().catch(function () {}); }, 30 * 60 * 1000);   /* 6.5.8: auch wenn die App lange offen bleibt, kommt ein Update an */
  } catch (e) {}
}
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  (function () {
    var n = 0, warte = function () {
      if (document.getElementById('splash') && !(window.KTSplash && KTSplash.failed && KTSplash.failed()) && n++ < 240) { setTimeout(warte, 250); return; }   /* Ladebild noch da: die Seite lädt noch */
      setTimeout(swAn, 1200);
    };
    if (document.readyState === 'complete') warte(); else window.addEventListener('load', warte);
  })();
}
$('upd').onclick = function () {
  var el = $('updinfo'); el.textContent = 'Suche …';
  /* cache: 'no-store' geht am Service Worker vorbei direkt ins Netz. Vorher kam ohne Netz die eigene Kopie zurück und hier stand „Du hast die neueste Version“. */
  KTNetz.hol('app.js', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('Server ' + r.status); return r.text(); }).then(function (txt) {
    var m = /var VERSION = '([^']+)'/.exec(txt);
    if (!m) throw new Error('keine Version');
    if (m[1] === VERSION) { el.textContent = 'Du hast die neueste Version'; return; }
    if (!swReg) { el.textContent = 'Neue Version ' + m[1] + ' gefunden'; toast('Neue Version ' + m[1], 'Neu laden', function () { location.reload(); }); return; }
    if (swReg.waiting) { swBereit(); return; }
    el.textContent = 'Neue Version ' + m[1] + ' wird geladen …'; swFragt = true;
    swReg.update().catch(function () { swFragt = false; el.textContent = 'Keine Verbindung. Versuch es später nochmal.'; });
  }).catch(function () { el.textContent = 'Keine Verbindung. Versuch es später nochmal.'; });
};

/* ============ Üben: Abschnitte, Lernweg, Warten mit Musik, Mitspielen mit Punkten, Metronom ============ */
var P = { active: false, mode: 'wait', sec: -1, hand: 'B', ev: [], k0: 0, k1: 0, bad: {}, hit: {}, offs: [], flowTo: null, flowK: -1, nextK: 0, open: [], byMic: false, endT: 0, auto: null };
var PS = { mode: 'wait', flow: true, auto: true, count: true, metro: false, music: false };
try { var _ps = JSON.parse(localStorage.getItem('kt:pset') || 'null'); if (_ps && typeof _ps === 'object' && !Array.isArray(_ps)) for (var _k in _ps) PS[_k] = _ps[_k]; } catch (e) {}
function savePS() { try { localStorage.setItem('kt:pset', JSON.stringify(PS)); } catch (e) {} }
var SEC = [];
/* Abschnitte: an natürlichen Pausen trennen, etwa 8 bis 16 Sekunden lang */
function buildSections() { SEC = S.demo ? [] : teileVon(S.notes); if (SEC.length > 1 && lekt()) SEC = [{ i: 0, s: SEC[0].s, e: SEC[SEC.length - 1].e }]; }   /* eine Lektion ist ein Stück, keine Teile */
function teileVon(N) {
  var SEC = [];
  if (!N.length) return SEC;
  var on = [];
  N.slice().sort(function (a, b) { return a.s - b.s; }).forEach(function (n) { if (!on.length || n.s - on[on.length - 1] > 0.03) on.push(n.s); });
  var lastEnd = 0; N.forEach(function (n) { lastEnd = Math.max(lastEnd, n.e); });
  var starts = [on[0]], cs = 0;
  for (var i = 1; i < on.length; i++) {
    var dur = on[i] - on[cs], gap = on[i] - on[i - 1];
    if (dur >= 8 && gap >= 0.5) { starts.push(on[i]); cs = i; continue; }
    if (dur >= 16) {
      var bj = -1, bg = -1;
      for (var j = cs + 1; j <= i; j++) { var dj = on[j] - on[cs]; if (dj >= 7 && dj <= 16) { var gj = on[j] - on[j - 1]; if (gj > bg) { bg = gj; bj = j; } } }
      if (bj < 0) bj = i;
      starts.push(on[bj]); cs = bj; i = bj;
    }
  }
  if (starts.length > 1 && lastEnd - starts[starts.length - 1] < 4) starts.pop();
  for (i = 0; i < starts.length; i++) {
    var s0 = Math.max(0, starts[i] - (i === 0 ? 0.6 : 0.25)), e0 = i + 1 < starts.length ? starts[i + 1] - 0.25 : lastEnd + 0.4;
    SEC.push({ i: i, s: s0, e: e0 });
  }
  return SEC;
}
/* Fortschritt je Stück: Sterne je Abschnitt und Hand */
function progKey() { return 'kt:prog:' + (S.orig && !S.nurTon ? 's' + S.stufe + ':' : '') + (S.songId || S.key || 'x'); }   /* jede Stufe sammelt eigene Sterne */
/* 25.12. (Prüfung): Neu analysieren und der Regler Empfindlichkeit teilen ein Stück oft anders ein. Dann galt der Stand als leer, und der nächste Stern
   überschrieb alle alten (nachgestellt: 27 Sterne auf 1). Jetzt stehen die Anfänge der Teile dabei (t): jeder neue Teil übernimmt die Sterne des alten Teils,
   der ihn mindestens zur Hälfte abdeckt, das ganze Stück behält seine. Frühere Einteilungen bleiben im Eintrag (v, höchstens 4) und gelten beim Zurückstellen wieder. */
function progLies(k) { try { var p = JSON.parse(localStorage.getItem(k) || 'null'); return p && p.n > 0 && p.st && typeof p.st === 'object' && !Array.isArray(p.st) ? p : null; } catch (e) { return null; } }
function progT(T) { return (T || SEC).map(function (s) { return +s.s.toFixed(1); }); }
function progTeile(p) { return Array.isArray(p.t) && p.t.length === p.n && p.t.every(function (x) { return typeof x === 'number' && isFinite(x); }) ? p.t : null; }
function progBesser(ziel, st) { Object.keys(st).forEach(function (k) { var w = Math.min(3, +st[k] || 0); if (w > (ziel[k] || 0)) ziel[k] = w; }); }
/* gleich viele Teile heißt nicht gleiche Teile: gilt nur, wenn kein Anfang mehr als 2 s verschoben ist. Ohne Anfänge (vor dem 25.12.) zählt wie früher die Zahl */
function progPasst(p) { if (p.n !== SEC.length) return false; var t = progTeile(p); return !t || SEC.every(function (s, i) { return Math.abs(s.s - t[i]) <= 2; }); }
/* Sterne einer anderen Einteilung auf die jetzige übertragen */
function progUm(p, T) {   /* T: Zieleinteilung [{s, e}], sonst die des offenen Stücks */
  T = T || SEC; var st = {}, t = progTeile(p), aus = {}, ende = T.length ? T[T.length - 1].e : 0;
  ['L', 'R', 'B'].forEach(function (h) { if (p.st['all' + h]) aus['all' + h] = p.st['all' + h]; }); progBesser(st, aus);
  if (t) T.forEach(function (s, i) {
    for (var j = 0; j < t.length; j++) {
      var bis = j + 1 < t.length ? t[j + 1] : Math.max(ende, t[j]), da = Math.min(s.e, bis) - Math.max(s.s, t[j]); if (da < (s.e - s.s) * 0.5) continue;
      ['L', 'R', 'B'].forEach(function (h) { var w = {}; if (p.st[j + h]) { w[i + h] = p.st[j + h]; progBesser(st, w); } }); break;
    }
  });
  return st;
}
var PGM = { r: null, k: '', s: null, st: null };   /* Übertragung merken: starsOf fragt beim Zeichnen der Teilleiste sehr oft */
function getProg() {
  var k = progKey(), p = progLies(k); if (!p) return { n: SEC.length, st: {} };
  if (progPasst(p)) return p;
  var r = JSON.stringify(p);
  if (PGM.r !== r || PGM.k !== k || PGM.s !== SEC) {
    var st = progUm(p); (Array.isArray(p.v) ? p.v : []).forEach(function (q) { if (q && q.st && typeof q.st === 'object' && progPasst(q)) progBesser(st, q.st); });
    PGM = { r: r, k: k, s: SEC, st: st };
  }
  return { n: SEC.length, st: Object.assign({}, PGM.st), alt: p };
}
/* Stände von vor dem 25.12. kennen die Anfänge der Teile nicht. Beim Öffnen, solange die Noten noch die alten sind, werden sie für alle drei Stufen nachgetragen */
function progStempel() {
  if (S.demo || !S.songId) return; var N = S.orig || S.notes;
  [1, 2, 3].forEach(function (st) {
    var k = 'kt:prog:' + (st === S.basis ? '' : 's' + st + ':') + S.songId, p = progLies(k); if (!p || progTeile(p)) return;
    var r = st === S.basis ? { n: N } : stufeNoten(st), T = r ? teileVon(r.n) : []; if (T.length !== p.n) return;
    p.t = progT(T); try { localStorage.setItem(k, JSON.stringify(p)); } catch (e) {}
  });
}
var PROGV = 0;
function setStars(sec, hand, stars) {
  PROGV++;
  var p = getProg(), k = (sec < 0 ? 'all' : sec) + hand;
  if ((p.st[k] || 0) < stars) p.st[k] = stars;
  var a = p.alt; if (a) { delete p.alt; p.v = [{ n: a.n, t: progTeile(a), st: a.st }].concat(Array.isArray(a.v) ? a.v : []).filter(function (q) { return q && !progPasst(q); }).slice(0, 4); }
  if (SEC.length) p.t = progT();
  var js = JSON.stringify(p), pk = progKey();
  try { localStorage.setItem(pk, js); }
  catch (e) { try { if (!isQuota(e) || !heroPurge(S.songId)) throw e; localStorage.setItem(pk, js); } catch (e2) { storeFull(e2); } }   /* 25.12.: Sterne gingen bei vollem Speicher ohne ein Wort verloren, wie bei den Noten jetzt erst Bühnenfotos weg, sonst Meldung */
  libTouch();
}
function starsOf(sec, hand) { return getProg().st[(sec < 0 ? 'all' : sec) + hand] || 0; }
function starStr(n) { var h = '<span class="stars" role="img" aria-label="' + n + ' von 3 Sternen">'; for (var i = 0; i < 3; i++) h += '<i class="' + (i < n ? 'on' : 'off') + '">' + ICO.star + '</i>'; return h + '</span>'; }
var STEPS = ['R', 'L', 'B'], HN = { R: 'Rechte Hand', L: 'Linke Hand', B: 'Beide Hände' }, HS = { R: 'Rechts', L: 'Links', B: 'Beide' };
function nextStep(sec, hand) {
  var i = STEPS.indexOf(hand);
  if (sec < 0) return null;
  if (i < 2) return { sec: sec, hand: STEPS[i + 1] };
  if (sec + 1 < SEC.length) return { sec: sec + 1, hand: 'R' };
  return { sec: -1, hand: 'B' };
}
function firstOpenStep() {
  for (var i = 0; i < SEC.length; i++) for (var j = 0; j < 3; j++) if (starsOf(i, STEPS[j]) < 2) return { sec: i, hand: STEPS[j] };
  return { sec: -1, hand: 'B' };
}
function secName(sec) { return lekt() ? 'Lektion ' + lekt() : sec < 0 ? 'Ganzes Stück' : 'Teil ' + (sec + 1); }

/* ---- Tempo-Raster für Einzähler und Metronom ---- */
function beatGrid() {
  if (S._beat && S._beat.n === S.notes.length) return S._beat;
  var on = []; S.notes.slice().sort(function (a, b) { return a.s - b.s; }).forEach(function (n) { if (!on.length || n.s - on[on.length - 1] > 0.04) on.push(n.s); });
  var res = { n: S.notes.length, p: 0.5, ph: 0 };
  if (on.length >= 8) {
    var T0 = on[on.length - 1] + 1, nb = Math.ceil(T0 / 0.01) + 2, a = new Float32Array(nb);
    on.forEach(function (t) { var i = Math.round(t / 0.01); a[i] += 1; if (i > 0) a[i - 1] += 0.5; if (i + 1 < nb) a[i + 1] += 0.5; });
    var best = 0, bl = 50;
    for (var lag = 25; lag <= 150; lag++) {
      var s = 0; for (var i = 0; i + lag < nb; i++) if (a[i]) s += a[i] * a[i + lag];
      var lp = Math.log(lag * 0.01 / 0.6) / Math.LN2, w = Math.exp(-0.5 * (lp / 0.75) * (lp / 0.75)), sc = s * w;
      if (sc > best) { best = sc; bl = lag; }
    }
    res.p = bl * 0.01;
    var bp = 0, bs = -1;
    for (var ph = 0; ph < res.p; ph += 0.01) {
      var s2 = 0; on.forEach(function (t) { var d = ((t - ph) % res.p + res.p) % res.p; d = Math.min(d, res.p - d); s2 += Math.exp(-d * d / (2 * 0.03 * 0.03)); });
      if (s2 > bs) { bs = s2; bp = ph; }
    }
    res.ph = bp;
  }
  S._beat = res; return res;
}
var MET = { ctx: null, last: -1, buf: null, cnt: false, q: [] };
function metCtx() {
  if (!MET.ctx) { var AC = window.AudioContext || window.webkitAudioContext; MET.ctx = new AC(); }
  if (MET.ctx.state === 'suspended') MET.ctx.resume();
  if (!MET.buf) {
    var sr = MET.ctx.sampleRate, n = Math.round(sr * 0.035), b = MET.ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sr * 0.005));
    MET.buf = b;
  }
  return MET.ctx;
}
/* Klick ohne Tonhöhe (Rauschen), damit das Mithören ihn nicht für eine Note hält */
function clickAt(when, acc) {
  var c = metCtx(), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = MET.buf; f.type = 'bandpass'; f.frequency.value = acc ? 3400 : 2400; f.Q.value = 0.9; g.gain.value = acc ? 1.0 : 0.6;
  s.connect(f); f.connect(g); g.connect(c.destination); s.start(Math.max(c.currentTime, when));
  MET.q.push(s); if (MET.q.length > 24) MET.q.shift();
  return s;
}
/* 13.12. (Prüfer): schon geplante Klicks und den Start nach dem Einzählen wirklich abbrechen.
   Vorher startete das Video bis zu 6 s nach Stopp, Zurück oder Hintergrund trotzdem, mit Ton. */
var CNT = { id: 0, t: [] };
function clicksStop() { MET.q.forEach(function (s) { try { s.stop(); } catch (e) {} }); MET.q = []; MET.last = T() - 0.001; }
function countInStop() { CNT.id++; CNT.t.forEach(clearTimeout); CNT.t = []; if (MET.cnt) clicksStop(); MET.cnt = false; var el = $('cnt'); if (el) el.style.display = 'none'; }
function countIn(cb) {
  countInStop();
  var g = beatGrid(), sp = S.speed || 1, pr = clamp(g.p / sp, 0.35, 1.4), c = metCtx(), t0 = c.currentTime + 0.15, el = $('cnt'), my = CNT.id;
  for (var i = 0; i < 4; i++) clickAt(t0 + i * pr, i === 0);
  MET.cnt = true;
  for (i = 0; i < 4; i++) (function (i) { CNT.t.push(setTimeout(function () { if (my !== CNT.id) return; el.textContent = String(4 - i); el.style.display = 'flex'; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }, (0.15 + i * pr) * 1000)); })(i);
  CNT.t.push(setTimeout(function () { if (my !== CNT.id) return; CNT.t = []; el.style.display = 'none'; MET.cnt = false; if (document.hidden || !P.active) return; cb(); }, (0.15 + 4 * pr) * 1000));
}
function metroTick() {
  var on = (PS.metro && !v.paused && !(FLUSS && M.on && !(P.active && P.mode === 'play'))) || false;   /* beim Warten bestimmt der Spieler das Tempo, und das Mikrofon hielte die Klicks für Anschläge */
  if (!on) { MET.last = T(); return; }
  var g = beatGrid(), sp = S.speed || 1, tv = T(), c = metCtx();
  if (tv < MET.last - 0.05 || tv - MET.last > 1) MET.last = tv;
  var k = Math.ceil((MET.last + 0.001 - g.ph) / g.p);
  for (; ; k++) {
    var tb = g.ph + k * g.p; if (tb > tv + 0.3 * sp) break;
    if (tb > MET.last) { clickAt(c.currentTime + (tb - tv) / sp, k % 4 === 0); MET.last = tb; }
  }
}

/* ---- Rückmeldung auf den Tasten: grün richtig, rot falsch ---- */
var FB = [];
function flashKeys(ps, ok, dur) {
  /* Mitspielen auf der neuen Bühne: goldener Funkenkranz bei richtig */
  if (ok && ST3.on && ST3.cx && window.KTStage3D) ps.forEach(function (p) { var x = ST3.cx(p); KTStage3D.hit(x, ST3.kt, [255, 206, 92], ST3.kw, 3, false, 1, true, false); });
  var t = performance.now() / 1000; ps.forEach(function (p) { FB.push({ p: p, ok: ok, t0: t, t1: t + (dur || (ok ? 0.5 : 0.9)) }); }); dirty(); }
var ZIEL = null;
function drawFeedback(X, Wd, keyTop, keyH) {
  var now = performance.now() / 1000; FB = FB.filter(function (f) { return f.t1 > now; });
  if (ZIEL) ZIEL.forEach(function (p) {   /* 26.12.: Tasten, von denen die Lektion gerade spricht. Steht still, kostet also keine laufenden Bilder */
    var x = X(p), w = Wd(p), h = isBlack[p] ? keyH * 0.62 : keyH, g = cx.createLinearGradient(0, keyTop, 0, keyTop + h); g.addColorStop(0, 'rgba(255,214,120,.35)'); g.addColorStop(1, 'rgba(255,186,64,.95)');
    cx.save();
    if (!isBlack[p]) { cx.beginPath(); cx.rect(x - 40, keyTop, w + 80, keyH + 40); [p - 1, p + 1].forEach(function (q) { if (isBlack[q]) cx.rect(X(q), keyTop, Wd(q), keyH * 0.618); }); cx.clip('evenodd'); }   /* die schwarzen Nachbarn bleiben schwarz */
    cx.shadowColor = 'rgba(255,190,80,1)'; cx.shadowBlur = 20; cx.fillStyle = g; cx.fillRect(x + 1, keyTop + 1, w - 2, h - 2); cx.restore();
  });
  FB.forEach(function (f) {
    var x = X(f.p), w = Wd(f.p); if (x < -w || x > cv.clientWidth + w) return;
    var a = 1 - (now - f.t0) / (f.t1 - f.t0), col = f.ok ? '61,220,151' : '255,92,110', h = isBlack[f.p] ? keyH * 0.62 : keyH;
    cx.save(); cx.globalAlpha = Math.max(0, a) * 0.85; cx.shadowColor = 'rgba(' + col + ',1)'; cx.shadowBlur = 18;
    cx.fillStyle = 'rgba(' + col + ',.75)'; cx.fillRect(x + 1, keyTop + 1, w - 2, h - 2); cx.restore();
  });
  if (FB.length) wake = Math.max(wake, 2);
}

/* ---- Übung starten / beenden ---- */
function pracStart(sec, hand, mode, spot) {
  P.fin = false;
  if (S.demo || !S.notes.length) { toast('Erst ein Video wählen'); return; }
  if (!SEC.length) buildSections();
  hideRes(); $('psheet').style.display = 'none';
  if (!P.active) P.ab = [S.A, S.B, S.songId];   /* 26.12. (Fund F22): die eigene Schleife des Nutzers kommt nach der Übung zurück */
  P.sec = sec; P.hand = hand; P.mode = mode; P.spot = spot || null; if (!lekt()) { PS.mode = mode; savePS(); }
  P.start = true; if (S.focus !== hand) setFocus(hand); P.start = false;   /* P.start: der Handwechsel gehört zum Start. Ohne das konnte micResync mit den Grenzen der vorigen Übung sofort ein Ergebnis auslösen */
  var A = sec >= 0 && SEC[sec] ? SEC[sec].s : 0, B = sec >= 0 && SEC[sec] ? SEC[sec].e : (v.duration || 1e9);
  if (spot) { A = spot.A; B = spot.B; }
  var E = S.vevents, k0 = -1, k1 = -1;
  for (var i = 0; i < E.length; i++) if (E[i].t >= A - 0.01 && E[i].t < B) { if (k0 < 0) k0 = i; k1 = i; }
  if (k0 < 0) { pracStop(); toast(HN[hand] + ' spielt in ' + (spot ? 'dieser Stelle' : secName(sec)) + ' nichts'); return; }
  S.A = A; S.B = B; S.loopOn = mode === 'watch'; renderTimelineLayer();   /* erst jetzt: sonst blieb die Schleife an, obwohl keine Übung lief */
  P.k0 = k0; P.k1 = k1; P.ev = []; for (i = k0; i <= k1; i++) P.ev.push({ k: i, t: E[i].t, ps: evPitches(i) });
  clearTimeout(P.ausT); P.aus = null; P.halt = null;
  P.bad = {}; P.hit = {}; P.offs = []; P.flowTo = null; P.open = []; P.nextK = 0; P.active = true; P.t0 = Date.now();
  if (window.KTKoennen) KTKoennen.start();   /* 30.12.: Können (ktkoennen.js) */
  clearTimeout(P.auto); P.auto = null;
  $('pracbtn').classList.add('on'); pracSperre(); updateUI();
  if (mode === 'watch') {
    tonAus(false); seekDisp(A);
    play();
    toast(secName(sec) + ' · ' + HN[hand] + ': läuft in Schleife');
    return;
  }
  var begin = function () {
    if (mode === 'wait') {
      if (hoerTestFaellig()) { tonAus(false); v.pause(); hoerTest(function () { if (P.active) begin(); }); return; }
      tonAus(false); v.pause();
      if (!(spot && spot.leise)) toast(secName(sec) + ' · ' + HN[hand] + (window.KTKoennen && KTKoennen.geheim(k0) ? ': spiel aus dem Kopf. Zögerst du, hilft die App' : ': spiel die leuchtenden Tasten'));   /* leise: dieselbe Stelle läuft gleich noch einmal */
      micTarget(k0, null); toastOrt($('toast'));   /* die Hörleiste steht erst jetzt: den Hinweis darunter setzen (K3) */
    } else {
      /* Musik nur auf Wunsch (mit Kopfhörern), sonst hört das Mikro die Lautsprecher mit */
      tonAus(!PS.music); v.pause();
      var lead = Math.max(0.6, Math.min(2, beatGrid().p * 2));
      seekDisp(Math.max(0, P.ev[0].t - lead * (S.speed || 1)));
      M.E = []; $('micbar').style.display = 'none';
      var go2 = function () { P.nextK = 0; P.open = []; var p = v.play(); if (p && p.catch) p.catch(function () {}); };
      if (PS.count) countIn(go2); else go2();
    }
  };
  /* 13.12. (Koordinator nach 6.6.3): ohne Mikrofon blieb die Zeit z. B. am Ende von Für Elise stehen, weil erst begin() springt.
     Jetzt sofort an den Anfang des Teils, und scheitert das Mikrofon, läuft der Teil zum Mitlesen (Ansehen) mit Hinweis statt Hänger. */
  if (!M.on) {
    P.byMic = true; v.pause(); seekDisp(Math.max(0, A - 0.05)); updateUI();
    /* über P statt fest gemerkt: wer während der Mikrofon-Frage einen anderen Teil antippt, bekommt danach diesen und nicht den ersten */
    P.begin = begin; HH.gez = {};
    var mikLos = function () { micStart(function () { merk('kt:ohnemik', null); P.begin(); }, function (why) {
      var sec = P.sec, hand = P.hand, spot = P.spot, keepMode = P.mode;
      if (P.active) { P.byMic = false; pracStop(); }
      if (lekt()) { if (/nicht erlaubt/.test(why)) MICP.st = 'denied'; micDenyCard(why, function () { KTLektion.weg(); pracStart(-1, hand, 'wait'); }, function () { merk('kt:ohnemik', '1'); KTLektion.ohne(); }, function () { KTLektion.ueben(); }); return; }   /* ohne Mikrofon ansehen und trotzdem weiterkommen, keine endlose Schleife */
      pracStart(sec, hand, 'watch', spot); PS.mode = keepMode; savePS();
      if (/nicht erlaubt/.test(why)) MICP.st = 'denied';
      micDenyCard(why, function () { if (P.active) pracStop(); pracStart(sec, hand, keepMode, spot); });
    }); };
    if (mikVorherNoetig()) mikVorher(mikLos, function () { var h = P.hand, s = P.sec, sp = P.spot, km = P.mode; if (P.active) { P.byMic = false; pracStop(); } merk('kt:ohnemik', '1'); if (lekt()) { KTLektion.ohne(); return; } pracStart(s, h, 'watch', sp); PS.mode = km; savePS(); }, function () { if (P.active) { P.byMic = false; pracStop(); } if (lekt()) KTLektion.ueben(); else openPractice(); }); else mikLos();
  } else { HH.gez = {}; begin(); }
}
function pracStop() {
  if (!P.active) return;
  countInStop(); flussAus();
  P.active = false; if (window.KTKoennen) KTKoennen.stopp(); P.flowTo = null; P.open = []; clearTimeout(P.auto); P.auto = null; clearTimeout(P.ausT); P.aus = null;
  tonAus(false); S.loopOn = false; hideRes(); $('pracbtn').classList.remove('on');
  if (P.ab) { if (P.ab[2] === S.songId) { S.A = P.ab[0]; S.B = P.ab[1]; } P.ab = null; }   /* Anfang und Ende der Übung gehören nicht zum Stück (vorher standen sie beim nächsten Öffnen als „A 0:00 B 0:09“ da) */
  if (P.byMic && M.on) micStop(); P.byMic = false;
  pracSperre(); updateUI(); renderTimelineLayer();
}
/* Warte-Modus mit Musik: nach dem richtigen Ton läuft das Video bis kurz vor den nächsten Ton */
function pracFlow(k) {
  var E = S.vevents; if (!E[k]) return;
  var to = E[k].t - 0.2;   /* früher anhalten: der Handylautsprecher hängt etwas hinterher, sonst klingt der nächste Ton noch an */
  if (to - T() < 0.12) { micTarget(k, k - 1); return; }
  P.flowTo = to; P.flowK = k; M.E = []; M.adv = false;
  $('micbar').style.display = 'flex'; micShow([], null, 'good', 'Richtig. Hör zu …', 'Super');
  var p = v.play(); if (p && p.catch) p.catch(function () {});
}
function pracOnOk(k) {
  if (!P.active || P.mode !== 'wait') return false;
  if (!P.bad[k]) P.hit[k] = true;
  if (k >= P.k1) { setTimeout(pracFinish, 380); return true; }
  if (PS.flow) { setTimeout(function () { if (P.active) pracFlow(k + 1); }, 160); return true; }
  return false;
}
function pracOnWrong(k, art) { if (P.active && P.mode === 'wait') { P.bad[k] = true; if (window.KTKoennen) window.KTKoennen.fehler(k, art); } }   /* art: 0 falscher Ton, 1 verpasst */
/* ---- „Warten“ im echten Tempo (24.12.2026) ----
   Vorher: Ton erkannt, 0,16 s Pause, Video läuft, hält 0,2 s vor dem nächsten Ton, danach hört die App 0,55 s nicht hin. Wer flüssig spielte, wurde überhört.
   Jetzt: Sitzt ein Ton, gilt sofort der nächste, und das Video läuft einfach weiter. Es hält nur an, wenn der nächste Ton ausbleibt.
   Den ersten Ton (und jeden nach einer Denkpause) prüft weiter KTSession mit allen Sperren gegen Stimmen und Geräusche, danach zählt jeder Anschlag wie beim Mitspielen (KTFollow).
   leise: Wer im Fluss spielt, hört nur sein Klavier. Wer zweimal lange überlegt, hört das Stück wie bisher bis kurz vor den nächsten Ton. Rückfall ?fluss=0 */
var FLUSS = !/[?&]fluss=0/.test(location.search);
/* an: Lautstärke und Tempo des Videos sind verstellt, last: Mikrofonzeit des letzten richtigen Tons (null: nicht im Fluss), k: seine Nummer, ons: noch offene Anschläge, bis: hier hält das Video, wart: seit wann es wartet, lang: wie oft hintereinander lange überlegt, eilig: gespielt, während der Lautsprecher noch klang, laut: wann das Stück aus dem Lautsprecher kam, seit: ab hier zählen Anschläge nach einer Denkpause, zwei: ein einzelner Ton, der schon einmal passte, fast: wie oft ein Griff bis auf einen Ton passte */
function flussNeu() { return { last: null, k: -1, ons: [], bis: null, wart: 0, lang: 0, eilig: false, leise: true, laut: null, selbst: false, seit: M.total / M.sr, zwei: null, fast: null, tempo: 1, mal: null }; }
function flussAus() { var F = M.fl; if (!F) return; if (F.an) { tonAus(false); if (v.playbackRate !== (S.speed || 1)) v.playbackRate = S.speed || 1; } M.fl = flussNeu(); }
function flussEnde() { return P.active ? P.k1 : S.vevents.length - 1; }
/* Töne der anderen Hand rund um diese Stelle: sie dürfen mitklingen, auch wenn nur eine Hand geübt wird */
function andereHand(t) { var d = 0.6 * (S.speed || 1), ps = []; if (S.focus === 'B') return null; S.notes.forEach(function (n) { if (n.h !== S.focus && n.s > t - d && n.s < t + d && ps.indexOf(n.p) < 0) ps.push(n.p); }); return ps; }
function flussHoert(o, E) {   /* rein: gehört zu wenig vom neuen Klang zu diesen Tasten, redet jemand oder eine andere Taste kam dazu. gleit: ein Klavierton steht still, eine Stimme gleitet. Sonst: welche Töne aus E wurden bei Anschlag o gespielt? streng: Beweis wie für einen fremden Ton */
  var spaet = M.fl.last == null || o.t - M.fl.last > (S.vevents[M.i].t - S.vevents[Math.max(0, M.i - 1)].t) / (S.speed || 1) / Math.min(1, M.fl.tempo) * 1.3 + 0.2;   /* nur wer nicht im Takt ist, muss das beweisen */
  return function (streng) { var n = E.join() + (streng ? '!' : '') + (spaet ? '?' : ''); o.r = o.r || {}; if (!o.r[n]) { M.fo.takt = false; M.fo.mit = andereHand(S.vevents[M.i].t); o.r[n] = M.fo.strike(micStueck, o.t, E, streng ? [] : E); if (!streng) o.si = M.fo.sicher; var rein = spaet && !(M.fo.sicher >= 4) && !(M.fl.mal && M.fl.mal.k === M.i && M.fl.mal.n > 1) ? M.fo.eng : M.fo.eng < 0.75 && M.fo.sicher < 1 ? 0 : M.fo.rein;   /* nach einer Pause redet eher jemand: die andere Hand zählt nur mit, wenn die Hör-KI sich sicher ist oder hier schon einmal etwas zu hören war */ o.rein = Math.max(o.rein || 0, rein); if (rein < 0.75 || spaet && E.length < 2 && M.fo.gleit > 4.5) o.r[n] = E.map(function () { return 0; }); } return o.r[n]; };
}
/* spielte der Lautsprecher gerade selbst einen der gesuchten Töne oder einen, der dieselben Obertöne hat? Dann ist der Anschlag kein Beweis */
function flussEcho(on, E) {
  if (M.midi) return false;   /* Tasten kommen per Kabel, der Lautsprecher kann nichts vortäuschen */
  var L = M.fl.laut; if (!L || on < L.mt || on > L.bis + 0.4) return false;
  var sp = S.speed || 1, vt = L.vt + (Math.min(on, L.bis) - L.mt) * sp, ab = vt - (0.35 - Math.max(0, on - L.bis)) * sp;
  return S.notes.some(function (n) { var s = Math.max(n.s, n.e > L.vt ? L.vt : n.s); return s >= Math.max(ab, L.vt) && s <= vt + 0.03 && E.some(function (p) { var d = Math.abs(p - n.p); return d < 2 || d % 12 === 0 || d === 19 || d === 28; }); });
}
function flussTick(tm) {
  var F = M.fl, fo = M.fo, on; if (!F) return;
  while ((on = fo.next(tm)) != null) if (M.live >= 0 && on > M.live + 0.7) F.ons.push({ t: on });
  while (F.ons.length && F.ons[0].t < tm - 1) F.ons.shift();
  if (P.active && P.mode !== 'wait') return;
  if (F.last == null) flussWieder(tm);
  for (var n = 0; n < 6 && flussSchritt(tm); n++);
}
/* Nach einer Denkpause entscheidet KTSession. Überhört sie etwas, blieb die App bisher stehen, egal wie oft man den Griff spielte. Ein ganzer Akkord reicht darum sofort
   (so klingt keine Stimme und kein Klopfen), ein einzelner Ton, wenn sich die Hör-KI sehr sicher ist (24.12., vorher musste man den ersten Ton oft zweimal spielen) oder er beim zweiten Mal wieder passt */
function flussWieder(tm) {
  var F = M.fl, k = M.i, ps = M.E; if (M.adv || !ps.length || k > flussEnde() || !v.paused) return;
  for (var i = 0; i < F.ons.length; i++) {
    var o = F.ons[i]; if (o.alt === k || o.t < F.seit) continue; o.alt = k;
    if (flussEcho(o.t, ps) || M.fo.wucht(o.t) < 0.3) continue;
    if (!F.mal || F.mal.k !== k) F.mal = { k: k, n: 0 }; F.mal.n++;
    var h = flussHoert(o, ps)(), fehlt = h.filter(function (x) { return !x; }).length;
    /* beim zweiten Mal (bis 25.12. beim dritten) darf bei Griffen ein Ton fehlen, wenn es derselbe ist: vielleicht hat ihn der Import erfunden. Als Treffer zählt das nicht. Und: bei tiefen Oktaven verdeckt der eine den anderen, sonst käme man hier nie weiter */
    if (fehlt === 1 && ps.length > 1) { var fp = ps[h.findIndex(function (x) { return !x; })]; if (!F.fast || F.fast.k !== k || F.fast.p !== fp || o.t - F.fast.t > 8) F.fast = { k: k, n: 0, p: fp }; F.fast.t = o.t; if (++F.fast.n > 1) { F.fast = null; flussOk(k, o.t, null, tm); return; } }
    if (fehlt) continue;
    var akkord = ps.some(function (p) { return (p - ps[0]) % 12 !== 0; });
    if (akkord || M.fo.hoer && o.si > 4 || F.zwei && F.zwei.k === k && o.t - F.zwei.t > 0.25 && o.t - F.zwei.t < 6) { F.zwei = null; flussOk(k, o.t, true, tm); return; }
    if (!F.zwei || F.zwei.k !== k || o.t - F.zwei.t >= 6) F.zwei = { k: k, t: o.t };
  }
}
function flussSchritt(tm) {
  var F = M.fl, E = S.vevents, k = M.i, sp = S.speed || 1; if (F.last == null || M.adv || !M.E.length || k !== F.k + 1 || k > flussEnde()) return false;
  var soll = (E[k].t - E[k - 1].t) / sp; if (tm - F.last > Math.max(0.6, soll / Math.min(1, F.tempo) * 1.6 + 0.25) + 0.13) { F.seit = F.last + 0.1; F.last = null; return false; }   /* Denkpause: ab hier wieder die vorsichtige Prüfung */
  var got = {}, ab = F.last + (M.midi ? (evPitches(k - 1).length > 1 && evPitches(k - 1).some(function (p) { return M.E.indexOf(p) >= 0; }) ? 0.1 : 0.03) : clamp(soll / Math.max(1, F.tempo) * 0.35, 0.05, 0.2)), ps = M.E, weiter = k < flussEnde() ? evPitches(k + 1) : null;   /* per Kabel ist jeder Anschlag echt, da zählt auch ein sehr schnell wiederholter Ton. Nach einem Griff mit demselben Ton etwas Abstand, seine Tasten kommen selten ganz zugleich */
  for (var i = 0; i < F.ons.length; i++) {
    var o = F.ons[i]; if (o.t < ab) continue;
    var echo = flussEcho(o.t, ps); if (echo && F.wart && o.t > F.laut.bis) F.eilig = true;
    if (!echo) {
      flussHoert(o, ps)().forEach(function (x, q) { if (x) got[q] = o.t; });
      var z = ps.map(function (p, q) { return got[q]; });
      /* fehlt nur die Oktave zu einem gespielten Ton, geht es im Fluss weiter: genau solche Töne erfindet der Import am ehesten (Oberton), und wer sie wirklich vergisst, soll nicht mitten im Stück hängen. Nur innerhalb einer Hand, und als Treffer zählt es nicht */
      var halb = false;
      if (ps.length > 1 && z.filter(function (x) { return x == null; }).length === 1) { var fe = z.indexOf(undefined), og = ps.findIndex(function (p, q) { return z[q] != null && Math.abs(p - ps[fe]) === 12 && eineHand(k, p, ps[fe]); }); if (og >= 0) { z[fe] = z[og]; halb = true; } }
      if (z.every(function (x) { return x != null && o.t - x < 0.25; })) { flussOk(k, Math.min.apply(null, z), halb ? null : true, tm); return true; }
    }
    /* ein Ton daneben oder überhört, der übernächste sitzt aber zur richtigen Zeit: weiterlaufen statt mitten im Stück hängen bleiben. Der Ton davor zählt als Fehler */
    if (weiter) {
      var q2 = (o.t - F.last) / ((E[k + 1].t - E[k - 1].t) / sp / F.tempo);   /* am Tempo des Spielers gemessen */
      if (q2 > 0.7 && q2 < 1.5 && weiter.join() !== ps.join() && !flussEcho(o.t, weiter) && flussHoert(o, weiter)(true).every(Boolean)) { flussOk(k, F.last + (o.t - F.last) * (E[k].t - E[k - 1].t) / Math.max(0.01, E[k + 1].t - E[k - 1].t), false, tm, F.ons.some(function (x) { return x.t > F.last + 0.1 && x.t < o.t - 0.1 && !flussEcho(x.t, ps) && M.fo.wucht(x.t) >= 0.3; }) ? 0 : 1); flussOk(k + 1, o.t, true, tm); return true; }
    }
  }
  return false;
}
/* Ton k sitzt (gut) oder wurde übergangen: Rückmeldung, dann ist sofort der nächste dran */
function eineHand(k, a, b) { var h = {}; S.vevents[k].idx.forEach(function (i) { var n = S.vnotes[i]; if (n.p === a || n.p === b) h[n.p] = n.h; }); return h[a] === h[b]; }
/* gut: true Treffer, false Fehler, null ging weiter, obwohl ein Ton fehlte (weder grün noch Fehler, im Ergebnis kein Treffer) */
function flussOk(k, on, gut, tm, art) {
  var F = M.fl, E = evPitches(k);
  if (F.last != null && k > 0) { var dt = (S.vevents[k].t - S.vevents[k - 1].t) / (S.speed || 1), q = dt / Math.max(0.01, on - F.last); if (dt > 0.08 && q > 0.4 && q < 1.8) F.tempo += clamp(dt, 0.1, 0.5) * (clamp(q, 0.5, 1.5) - F.tempo); }
  F.k = k; F.last = on; F.ons = F.ons.filter(function (o) { return o.t > on; });
  recLog(gut ? 'ok' : gut === null ? 'halb' : 'skip', { k: k, fluss: 1 });
  if (gut) { hhWeg(); M.ok++; if (P.active && !P.bad[k]) P.hit[k] = true; P.combo = M.fails ? 0 : (P.combo || 0) + 1; hitFx(P.combo >= 5 ? 'Stark' : 'Richtig', 'good'); flashKeys(E, true); }
  else if (gut === false) { M.bad++; P.combo = 0; pracOnWrong(k, art); flashKeys(E, false, 0.6); }
  M.hide = 0; flussWeiter(k, tm);
}
/* KTSession hält manche gesprochene Silbe für einen Ton. Passt bei keinem Anschlag der letzten 0,8 s der neue Klang zu den gesuchten Tasten, war es keiner */
function flussStimme(t) {
  if (!FLUSS || !M.fl || !M.fo || P.active && P.mode !== 'wait') return false;
  var E = M.E, o = M.fl.ons.filter(function (o) { return o.t > t - 0.8; });
  return o.length > 0 && o.every(function (o) { flussHoert(o, E)(); return o.rein < 0.4; });
}
/* erster Ton oder Ton nach einer Pause, von KTSession bestätigt: ab hier im Fluss */
function flussStart(k, t, von) {   /* von: Zeitpunkt des Tastendrucks, bekannt nur beim E-Piano per Kabel */
  if (!FLUSS || !M.fl) return false;
  if (P.active ? P.mode !== 'wait' : false) return false;
  var F = M.fl, tm = M.total / M.sr, on = null, E = evPitches(k), i;
  for (i = 0; i < F.ons.length && on == null; i++) if (F.ons[i].t > t - 0.8 && (F.last == null || F.ons[i].t > F.last + 0.05) && flussHoert(F.ons[i], E)().every(Boolean)) on = F.ons[i].t;
  if (von != null) on = von;   /* 26.12.: sonst galt der nächste schnelle Druck noch als Rest dieses Tons und ging verloren */
  var sicher = on != null; if (!sicher) on = t - 0.2;
  if (P.active && !P.bad[k]) P.hit[k] = true;
  F.k = k; F.last = on; F.ons = F.ons.filter(function (o) { return o.t > on; }); flussWeiter(k, tm);
  if (!sicher) { F.last = null; F.seit = on + 0.1; }   /* kein sauberer Anschlag dazu gefunden (redet jemand?): der nächste Ton wird auch noch vorsichtig geprüft */
  return true;
}
function flussWeiter(k, tm) {
  var F = M.fl, E = S.vevents, sp = S.speed || 1;
  /* zweimal hintereinander lange überlegt: Musik zwischen den Tönen wie bisher. Sonst bleibt das Stück stumm, damit das Mikrofon nur das Klavier hört */
  F.lang = F.wart && performance.now() - F.wart > 1500 && !F.eilig ? F.lang + 1 : 0; F.wart = 0; F.eilig = false; F.leise = !(F.lang > 1 && P.active && PS.flow);
  if (k >= flussEnde()) { F.bis = null; M.adv = true; M.E = []; if (P.active) setTimeout(pracFinish, 380); else { flussAus(); M.fl.halt = !v.paused; v.pause(); micDone(); } return; }
  /* freies Mithören in einer Schleife: nach dem letzten Ton vor B geht es beim ersten ab A weiter */
  if (!P.active && S.loopOn && S.A != null && S.B > S.A && E[k + 1].t >= S.B) { for (var a = 0; a < E.length && E[a].t < S.A - 0.01;) a++; flussAus(); M.fl.halt = !v.paused; v.pause(); micTarget(a, null); return; }
  M.i = k + 1; M.E = evPitches(k + 1); M.prevE = evPitches(k); M.fails = 0; M.adv = false; M.deaf = 0;
  M.ses.setTarget(M.E, tm, M.prevE); recLog('target', { k: k + 1, E: M.E, fluss: 1 });
  micShow(M.E, null, 'good', 'Spiele die leuchtenden Tasten');
  /* wo der Spieler im Stück jetzt gerade ist. Das Video hängt um die Erkennungszeit hinterher und holt das sanft auf, nur bei großem Abstand springt es */
  var da = Math.min(E[k].t + (tm + micAlter(tm) - F.last) * sp, E[k + 1].t), d = (da - T()) / sp;
  F.bis = E[k + 1].t; if (F.leise ? d > 0.4 || d < -0.4 : v.paused && Math.abs(d) > 0.4) seekDisp(da);
  /* 25.12. (Marvin: „nicht in richtiger Geschwindigkeit“, „hängt, glitscht“): das Bild lief immer im Tempo des Stücks und blieb stehen, sobald man etwas langsamer spielte.
     Jetzt läuft es im Tempo des Spielers: es soll beim nächsten Ton sein, wenn der Spieler ihn nach seinem bisherigen Tempo anschlägt */
  var bald = F.last + (E[k + 1].t - E[k].t) / sp / F.tempo - tm - micAlter(tm);
  var rate = F.leise ? sp * clamp((E[k + 1].t - T()) / sp / Math.max(bald, 0.08), 0.5, 1.8) : sp; if (Math.abs(v.playbackRate - rate) > 0.04) v.playbackRate = rate;
  F.an = true; tonAus(F.leise); if (F.leise) F.laut = null; else F.laut = { mt: tm, vt: T(), bis: 1e9 };
  if (v.paused) { if (T() >= F.bis + (F.leise ? 0 : -0.2 * sp)) { flussHalt(); return; } F.selbst = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
}
/* kleiner Rückweg zum wartenden Ton: ohne die Lichter zu löschen, und die Anzeige gleitet hin statt zu springen (uhrStep) */
function flussBild(t) { UHR.sanft = performance.now() + 400; v.currentTime = clamp(t - S.set.sync / 1000, 0, v.duration || 0); dirty(); }
/* Video ist beim nächsten Ton, der fehlt noch: stehen bleiben. Leise mit 0,2 s Kulanz, weil die Erkennung selbst rund 0,13 s braucht */
function flussUhr() {
  var F = M.fl, sp = S.speed || 1; if (!F || F.bis == null || v.paused) return; var zu = T() - F.bis;
  if (zu >= (F.leise ? 0.26 : -0.2) * sp) flussHalt();
  else if (F.leise && zu >= 0.18 * sp && v.playbackRate > 0.31 * sp) v.playbackRate = 0.3 * sp;   /* erst langsam werden, dann stehen: ein kurzes Zögern soll das Bild nicht anhalten */
}
function flussHalt() {
  var F = M.fl, tm = M.total / M.sr; F.bis = null; F.halt = true; F.wart = performance.now(); if (F.laut) F.laut.bis = tm + micAlter(tm);
  if (!v.paused) v.pause(); else F.halt = false; v.playbackRate = S.speed || 1; if (F.leise) flussBild(S.vevents[M.i].t + 0.015); else seekDisp(S.vevents[M.i].t + 0.015); M.ses.setTarget(M.E, tm, M.prevE);
  if (!F.leise) M.deaf = performance.now() + 550;   /* nur für KTSession: der Lautsprecher klingt nach */
  updateUI();
}
/* Play vom Spieler, nicht von der App: mit Ton, und in der Übung hält das Video weiter beim nächsten Ton */
v.addEventListener('play', function () {
  var F = M.on && FLUSS && M.fl; if (!F || P.active && P.mode !== 'wait') return; if (F.selbst) { F.selbst = false; return; }
  var e = S.vevents[M.i], sp = S.speed || 1; F.leise = false; tonAus(false); F.laut = { mt: M.total / M.sr, vt: T(), bis: 1e9 };
  if (P.active && e && M.E.length && T() < e.t - 0.25 * sp) { F.an = true; F.bis = e.t; }
});
/* Pause-Ereignis des Videos: eigenes Anhalten ist schon erledigt, tippt der Spieler auf Pause, endet der Fluss */
function flussPause() { var F = M.fl; if (!F) return false; if (F.halt) { F.halt = false; return true; } if (F.bis != null) { M.adv = false; flussAus(); } return false; }
/* Mitspielen: jedes Ereignis hat ein Zeitfenster; getroffen, wenn alle Töne darin neu angeschlagen werden */
function followTick(L, Ls, tm) {
  var tv = T(), sp = S.speed || 1;
  /* Fenster je Ton: höchstens bis zur Mitte zum vorigen/nächsten gleichen Ton, sonst landet ein Anschlag beim falschen Ton */
  function same(a, b) { for (var i = 0; i < a.ps.length; i++) if (b.ps.indexOf(a.ps[i]) >= 0) return true; return false; }
  function win(j) {
    var e = P.ev[j]; if (e.w0 != null) return e;
    var lo = e.t - 0.24 * sp, hi = e.t + 0.42 * sp, i;
    for (i = j - 1; i >= 0 && P.ev[i].t > lo - 0.5; i--) if (same(e, P.ev[i])) { lo = Math.max(lo, (e.t + P.ev[i].t) / 2); break; }
    for (i = j + 1; i < P.ev.length && P.ev[i].t < hi + 0.5; i++) if (same(e, P.ev[i])) { hi = Math.min(hi, Math.max(e.t + 0.06 * sp, (e.t + P.ev[i].t) / 2)); break; }
    e.w0 = lo; e.w1 = hi; return e;
  }
  while (P.nextK < P.ev.length && win(P.nextK).w0 <= tv) {
    /* pre 0: der Vergleich beginnt erst beim Öffnen, sonst zählt das Ausklingen des vorigen gleichen Tons als Anschlag */
    var e = P.ev[P.nextK], s = new window.KTSession({ pre: 0, fast: true });
    s.hist = M.ses.hist.slice(); s.setTarget(e.ps, tm, P.nextK > 0 ? P.ev[P.nextK - 1].ps : null);
    P.open.push({ j: P.nextK, e: e, ses: s, close: e.w1 });
    P.nextK++;
  }
  M.ses.observe(L, tm, Ls);
  P.open = P.open.filter(function (o) {
    var r = o.ses.push(L, tm, Ls);
    if (r.status === 'ok') {
      var ats = Object.keys(o.ses.at || {}).map(function (q) { return o.ses.at[q]; }), ta = ats.length ? Math.min.apply(null, ats) : tm;
      /* genauer Zeitpunkt: der letzte Anschlag (10-ms-Raster) kurz vor der Erkennung */
      var on = M.ses.ons, tOn = ta - 0.06;
      for (var q2 = on.length - 1; q2 >= 0; q2--) if (on[q2] <= ta + 0.01 && on[q2] >= ta - 0.16) { tOn = on[q2]; break; }
      var off = (tv - (tm + micAlter(tm) - tOn + (M.midi ? 0 : M.lat || 0.03)) * sp - o.e.t) / sp;   /* Sekunden, + = zu spät */
      P.hit[o.j] = true; P.offs.push(off); o.e.off = off; flashKeys(o.e.ps, true);
      timingChip(off);
      return false;
    }
    if (tv > o.close) { P.bad[o.j] = true; flashKeys(o.e.ps, false, 0.6); return false; }
    return true;
  });
}
/* 23.12.2026: neue Auswertung beim Mitspielen (KTFollow in ktlisten.js), Rückfall ?mit=alt. Jeder Anschlag wird einmal bewertet und gehört zum zeitlich nächsten passenden Ton. */
var MIT23 = !/[?&]mit=alt/.test(location.search);
function micStueck(ende, n) {   /* die letzten n Mikrofonwerte bis zur Mikrofonzeit ende */
  var w = new Float32Array(n), rl = M.ring.length, z = Math.min(M.total, Math.round(ende * M.sr)), a = z - n, i0 = Math.max(0, M.total - rl, a);
  for (var i = i0; i < z; i++) w[i - a] = M.ring[(((M.wpos - (M.total - i)) % rl) + rl) % rl];
  return w;
}
/* Anhalten mitten im Mitspielen: Anschläge kurz davor sind noch unterwegs und zählen trotzdem */
function pracHalt() { P.halt = P.active && P.mode === 'play' && !P.aus && !MET.cnt && M.on && M.ctx ? { t: T(), c: M.ctx.currentTime } : null; }
function followNeu(tm) {
  var sp = S.speed || 1, E = P.ev, fo = M.fo, on, j; fo.takt = true;
  /* am Ende des Teils steht das Video schon, die letzten Anschläge sind aber noch unterwegs: Zeit läuft gedacht weiter (pracEnde) */
  if (P.halt && (!v.paused || MET.cnt || M.ctx.currentTime - P.halt.c > 0.6)) P.halt = null;
  var st = P.aus || P.halt, tv = st ? st.t + (M.ctx.currentTime - st.c) * sp : T(), zaehlt = !MET.cnt && (st || !v.paused);
  function same(a, b) { return a.ps.some(function (p) { return b.ps.indexOf(p) >= 0; }); }
  /* Fenster je Ton: höchstens bis zur Mitte zum vorigen und nächsten gleichen Ton */
  function win(j) {
    var e = E[j]; if (e.w0 != null) return e;
    var lo = e.t - 0.24 * sp, hi = e.t + 0.42 * sp, i;
    for (i = j - 1; i >= 0 && E[i].t > lo - 0.5; i--) if (same(e, E[i])) { lo = Math.max(lo, (e.t + E[i].t) / 2); break; }
    for (i = j + 1; i < E.length && E[i].t < hi + 0.5; i++) if (same(e, E[i])) { hi = Math.min(hi, Math.max(e.t + 0.06 * sp, (e.t + E[i].t) / 2)); break; }
    e.w0 = lo; e.w1 = hi; e.got = {}; e.vor = null; return e;
  }
  /* 26.12.2026 (Runde 4, Fund M1): Wer vorauseilt, darf durch die Vorgriff-Regel nichts verlieren. Kamen von den letzten drei gewerteten Griffen vor Griff k (nicht älter als 4 s)
     mindestens zwei über 0,1 s zu früh, spielt hier jemand das Richtige zu früh und nicht den falschen Ton. Gemessen mit tests/mitspielen/mitspielen.js --modi frueh */
  function eilt(k, spaet) {   /* spaet (27.12.): dasselbe für Leute, die hinterherhinken (über 0,1 s zu spät) */
    for (var n = 0, f = 0, i = k - 1; i >= 0 && n < 3 && E[k].t - E[i].t < 4 * sp; i--) {
      var g = E[i].got, q = E[i].ps; if (!g || !q.every(function (p) { return g[p] != null; })) continue;
      n++; if ((spaet ? -1 : 1) * (Math.min.apply(null, q.map(function (p) { return g[p]; })) - E[i].t) < -0.1 * sp) f++;
    }
    return f >= 2;
  }
  /* die letzten zwei gewerteten Griffe vor Griff k (höchstens 1,5 s her) kamen beide höchstens 0,1 s daneben */
  function imTakt(k) {
    for (var n = 0, i = k - 1; i >= 0 && n < 2 && E[k].t - E[i].t < 1.5 * sp; i--) {
      if (!P.hit[i]) continue; var g = E[i].got; n++; if (Math.abs(Math.min.apply(null, E[i].ps.map(function (p) { return g[p]; })) - E[i].t) > 0.1 * sp) return false;
    }
    return true;
  }
  while (fo && (on = fo.next(tm)) != null) {
    /* Einzählen, Pause, Mikro fährt hoch, oder das Handy hing so lange, dass der Ton davor nicht mehr im Puffer liegt */
    if (!zaehlt || M.live < 0 || on < M.live + 0.3 || on - 0.1 < (M.total - M.ring.length) / M.sr) continue;
    var vt = tv - (tm + micAlter(tm) - on + (M.midi ? 0 : M.lat || 0.03)) * sp, c = [], ps = [], nah = null;
    if (P.halt && vt > P.halt.t + 0.05 * sp) continue;   /* erst nach dem Anhalten gespielt */
    for (j = 0; j < E.length && E[j].t < vt + 1; j++) {
      if (E[j].t < vt - 1) continue;
      if (!nah || Math.abs(E[j].t - vt) < Math.abs(nah.t - vt)) nah = E[j];
      if (!P.hit[j] && !P.bad[j] && win(j).w0 <= vt && E[j].w1 >= vt) { c.push(E[j]); E[j].ps.forEach(function (p) { if (ps.indexOf(p) < 0) ps.push(p); }); }
    }
    if (!c.length) continue;
    fo.mit = andereHand(vt);
    var neu = fo.strike(micStueck, on, ps, Math.abs(nah.t - vt) < 0.3 * sp ? nah.ps : []);
    /* 26.12.2026 (Erkennung Runde 2, Vorgriff): Der Anschlag sitzt auf einem anderen Griff, der noch offen ist und von dem nichts zu hören war, und käme für einen späteren Griff über 0,12 s zu früh.
       Dann war es ein falscher Ton für den Griff, der gerade dran ist. Wer alles einen Halbton daneben spielt, traf sonst in jeder Tonleiter den Nachbarton, der gleich danach dran ist
       (gemessen: 122 von 146 falsch gezählten Stellen). Gilt nur nach vorn: wer hinterherhinkt, sieht weiter „zu spät“. Rückfall: KTFollow-Wert vorgriff 0.
       Seit 27.12. gilt sie auch am E-Piano per Kabel (KTMidi.Follow.o, gemessen mit tests/midi/kabel.js, Rückfall ?kabelnah=0).
       Runde 4: nicht, wenn der Spieler nachweislich vorauseilt (eilt), sonst riss ein einziger überhörter Ton die ganze folgende Tonleiter mit. */
    var sitzt = c.indexOf(nah) >= 0 && Math.abs(nah.t - vt) < 0.12 * sp && !nah.ps.some(function (p) { return nah.got[p] != null || neu[ps.indexOf(p)]; }), vg = fo.o && fo.o.vorgriff && sitzt && !eilt(E.indexOf(nah));
    /* 27.12.2026 (Erkennung Runde 6, Rückgriff): dieselbe Regel nach hinten. Der Anschlag sitzt auf dem offenen Griff nah und passt nur zu einem FRÜHEREN Griff, für den er über 0,12 s zu spät käme.
       Er zählt dort nicht, wenn auf dem früheren Griff schon ein Anschlag saß, der zu nichts Verlangtem passte (e.leer): dann hat der Spieler dort schon etwas Falsches gespielt, und das hier ist
       der falsche Ton für nah. Wer nur hinterherhinkt, hat auf dem früheren Griff nichts Falsches gespielt und behält sein „zu spät“. Wert rueck in KTFollow (Mikrofon: aus, mit Raumhall gingen Zuspätspielern Griffe verloren, zum Messen ?rueck=1) und KTMidi.Follow (Kabel: an, Rückfall ?kabelnah=0). */
    /* Derselbe Ton wird zum zweiten Mal zurückgestellt (Für Elise e dis e dis, gespielt mit 0,2 s Verspätung): Dann zählt der erste doch für seinen Griff, wenn dort nichts Falsches gespielt wurde */
    var rett = function (e, p) { for (var i = E.indexOf(e) - 1, a; i >= 0 && e.t - E[i].t < sp; i--) { a = E[i]; if (!P.hit[i] && !P.bad[i] && a.vor && a.vor[p] != null && a.got[p] == null && a.leer == null) { a.got[p] = a.vor[p]; break; } } };
    var rg = fo.o && fo.o.rueck && sitzt && !eilt(E.indexOf(nah), true), nach = function (e, p) { return e !== nah && vt - e.t > 0.12 * sp && e.leer != null && nah.ps.indexOf(p) < 0; }, gut = 0, abg = false;
    var vor = function (e, p) { return e !== nah && e.t - vt > 0.12 * sp && nah.ps.indexOf(p) < 0; };
    /* Runde 4: Zurückgestellte Töne werden gemerkt (e.vor). Sitzt der nächste Anschlag wieder einen Griff zu früh und war der Griff, auf dem er sitzt, selbst schon zurückgestellt,
       dann eilt der Spieler voraus: der zurückgestellte Griff zählt doch noch, und ab hier wird nichts mehr zurückgestellt */
    if ((vg || fo.o && fo.o.rueck && fo.o.vorgriff && sitzt) && nah.vor && c.some(function (e) { return e.ps.some(function (p) { return neu[ps.indexOf(p)] && vor(e, p); }); })) {   /* 27.12., nur mit rueck (Kabel): auch wenn eilt() inzwischen gilt, sonst blieb der zuletzt zurückgestellte Griff liegen */
      nah.ps.forEach(function (p) { if (nah.got[p] == null && nah.vor[p] != null) nah.got[p] = nah.vor[p]; }); vg = false;
    }
    c.forEach(function (e) { e.ps.forEach(function (p) { if (!neu[ps.indexOf(p)]) return; if (vg && vor(e, p)) { if (fo.o.rueck) rett(e, p); (e.vor = e.vor || {})[p] = vt; gut++; return; } if (rg && nach(e, p)) { abg = true; return; } gut++; if (e.got[p] == null || Math.abs(vt - e.t) < Math.abs(e.got[p] - e.t)) e.got[p] = vt; }); });
    /* Ein Anschlag der eigenen Hand, der auf nah sitzt und nirgends zählt: nah gilt als falsch angespielt. Am Kabel ist das sicher (fo.eigen: eine Taste, die nicht zur anderen Hand gehört).
       Am Mikrofon nur, wenn der Anschlag kräftig war und entweder kaum etwas vom neuen Klang zu den gefragten Tönen oder zur anderen Hand passt (fo.rein unter der Grenze)
       oder gerade als Ton eines schon falsch angespielten Griffs erkannt wurde. Ein bloß überhörter richtiger Ton setzt die Marke nicht.
       Und nur, solange der Spieler im Takt ist (imTakt): Das Mikrofon meldet denselben Anschlag oft zweimal, und wer zu spät oder zu früh spielt, dessen Ton wird manchmal schon
       dem nächsten gleichen Ton gutgeschrieben. Der echte Anschlag kommt dann ohne Abnehmer an und sähe wie ein falscher Ton aus (gemessen: Für Elise, zu spät gespielt, 30 Griffe verloren) */
    if (gut) P.gutT = vt;   /* höchstens 0,12 s nach einem gewerteten Anschlag ist ein Anschlag ohne Abnehmer meist derselbe noch einmal (Für Elise B, 29,45 s) */
    if (fo.o && fo.o.rueck && sitzt && !gut && nah.leer == null && (fo.eigen != null ? fo.eigen : fo.wucht(on) >= 0.3 && (abg || fo.rein < fo.o.rein) && !(vt - P.gutT < 0.12 * sp) && imTakt(E.indexOf(nah)))) nah.leer = vt;
  }
  if (P.halt) tv = P.halt.t;   /* das Video steht: hier darf nichts als verpasst gelten */
  for (j = 0; j < E.length && win(j).w0 <= tv; j++) {
    var e = E[j]; if (P.hit[j] || P.bad[j]) continue;
    if (e.ps.every(function (p) { return e.got[p] != null; })) {
      var off = (Math.min.apply(null, e.ps.map(function (p) { return e.got[p]; })) - e.t) / sp;   /* Sekunden, + = zu spät */
      if (off < -0.12 && tv < e.t + 0.25 * sp) continue;   /* zu früh erst melden, wenn kein besserer Anschlag mehr kommt */
      P.hit[j] = true; P.offs.push(off); e.off = off; flashKeys(e.ps, true); timingChip(off);
    } else if (tv > e.w1 + 0.28 * sp) { P.bad[j] = true; flashKeys(e.ps, false, 0.6); }
  }
  P.nextK = j;
}
/* Ende beim Mitspielen: kurz weiterhören, sonst fehlte der letzte Ton im Ergebnis */
function pracEnde() {
  if (P.aus) return;
  function fertig() { P.aus = null; if (!P.active || P.mode !== 'play') return; for (var j = 0; j < P.ev.length; j++) if (!P.hit[j]) P.bad[j] = true; P.open = []; pracFinish(); }
  if (!MIT23 || !M.on || !M.ctx) { fertig(); return; }
  P.aus = { t: T(), c: M.ctx.currentTime }; clearTimeout(P.ausT); P.ausT = setTimeout(fertig, 600);
}
/* Das Mikrofon liefert in Paketen von 85 ms, hakt das Handy, auch später: so alt sind die neuesten Töne gerade. Ohne das galten genaue Anschläge als „zu spät“.
   Bezug ist das pünktlichste der letzten 24 Pakete (2 Sekunden). */
function micAlter(tm) { return M.ctx && M.lag.length ? clamp(M.ctx.currentTime - tm - Math.min.apply(null, M.lag), 0, 0.4) : 0; }
function timingChip(off) {
  var good = Math.abs(off) <= 0.12;
  P.combo = good ? (P.combo || 0) + 1 : 0;
  hitFx(good ? 'Perfekt' : off < 0 ? 'Zu früh' : 'Zu spät', good ? 'good' : 'meh');
}
/* Rückmeldung über der Trefferlinie: Wort plus Serie richtiger Töne */
function hitFx(txt, kind) {
  var el = $('tchip'), c = P.combo || 0;
  el.innerHTML = '<b>' + txt + '</b>' + (c >= 3 ? '<span>' + c + ' in Folge</span>' : '');
  if (S.set.micfb === false) return;
  if (kind === 'good' && c > 0 && c % 10 === 0 && navigator.vibrate) { try { navigator.vibrate(25); } catch (e) { } }   /* 10 richtige in Folge: kurz vibrieren */
  el.className = kind; el.style.display = 'flex'; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
  clearTimeout(el._t); el._t = setTimeout(function () { el.style.display = 'none'; }, 900);
}
function pracTick() {
  flussUhr();
  if (!P.active) return;
  if (window.KTKoennen) window.KTKoennen.tick();
  if (P.flowTo != null && !v.paused && T() >= P.flowTo) { var k = P.flowK; P.flowTo = null; v.pause(); seekDisp(S.vevents[k].t + 0.015); micTarget(k, k - 1); }
  if (P.mode === 'play' && !v.paused && T() >= S.B - 0.02 && P.nextK >= P.ev.length) {
    v.pause(); pracEnde();
  }
  /* 26.12. (Fund N2): im Warten von Hand abgespielt und über das Ende des Teils hinaus: Ergebnis zeigen, nicht ins nächste Stück Musik laufen */
  if (P.mode === 'wait' && !P.fin && !v.paused && P.flowTo == null && T() > S.B + 0.35 && !(M.fl && M.fl.bis != null)) { v.pause(); pracFinish(); }
}
/* 13.12. (Prüfer): beim „Ganzen Stück“ ist B die Videolänge. Die erreicht currentTime erst, wenn das Video endet und damit schon pausiert:
   Schleife und Ergebnis kamen dann nie. Darum hier am Ende nachholen. */
v.addEventListener('pause', pracHalt);
v.addEventListener('ended', function () {
  if (S.loopOn && S.A != null && !(P.active && P.mode === 'play')) { seekDisp(S.A); var p0 = v.play(); if (p0 && p0.catch) p0.catch(function () {}); return; }
  if (P.active && P.mode === 'play') pracEnde();
  if (P.active && P.mode === 'wait') pracFinish();   /* 26.12. (Fund N2): wer im Warten selbst auf Play tippt und bis zum Ende hört, bekommt ein Ergebnis statt eines stehenden Bilds */
});
function pracFinish() {
  if (!P.active || P.fin) return; flussAus(); P.fin = true;   /* 13.12.: Videoende und letzte Bildprüfung riefen es sonst zweimal */
  pracSperre();
  v.pause(); P.flowTo = null; M.E = []; $('micbar').style.display = 'none';
  var n = P.ev.length, good = 0;
  for (var j = 0; j < n; j++) { var k = P.mode === 'play' ? j : P.ev[j].k; if (P.hit[k]) good++; }
  var pct = n ? good / n : 0, stars = pct >= 0.95 ? 3 : pct >= 0.8 ? 2 : pct >= 0.5 ? 1 : 0;
  if (!P.spot && S.focus === P.hand) setStars(P.sec, P.hand, stars);   /* 26.12. (Fund F1): nie Sterne für eine Hand, die nicht gespielt hat */
  var det = P.mode === 'play' ? good + ' von ' + n + ' Tönen im Takt getroffen' : good + ' von ' + n + ' Tönen beim ersten Versuch richtig';
  var sp = S.speed || 1, tempoMsg = '';
  if (P.mode === 'play' && PS.auto) {
    var ns = sp;
    if (pct >= 0.9) ns = Math.min(1, Math.round((sp + 0.05) * 100) / 100); else if (pct < 0.6) ns = Math.max(0.3, Math.round((sp - 0.05) * 100) / 100);
    if (ns !== sp) { S.speed = ns; v.playbackRate = ns; syncSpeedUI(); tempoMsg = 'Tempo jetzt ' + Math.round(ns * 100) + ' %'; }
    else tempoMsg = 'Tempo ' + Math.round(sp * 100) + ' %';
  } else if (P.mode === 'play') tempoMsg = 'Tempo ' + Math.round(sp * 100) + ' %';
  var det2 = '';
  if (P.mode === 'play' && P.offs.length) {
    var early = P.offs.filter(function (o) { return o < -0.12; }).length, late = P.offs.filter(function (o) { return o > 0.12; }).length;
    det2 = 'Timing: ' + (P.offs.length - early - late) + ' genau, ' + early + ' zu früh, ' + late + ' zu spät';
    var mean = P.offs.reduce(function (a, b) { return a + b; }, 0) / P.offs.length, off = (early + late) / P.offs.length, tip = '';
    if (Math.abs(mean) >= 0.05 && (early + late) >= 3) tip = 'Im Schnitt ' + Math.round(Math.abs(mean) * 1000) + ' ms ' + (mean < 0 ? 'zu früh.' : 'zu spät.');
    /* 26.12.: derselbe Wert wie auf dem Knopf „Langsamer nochmal“. Vorher standen drei Zahlen auf einer Karte („Probier 80 %“, „Tempo jetzt 90 %“, Knopf „75 %“) */
    if (off > 0.4 && (S.speed || 1) > 0.55) tip += (tip ? ' ' : '') + 'Probier ' + Math.round(Math.max(0.5, Math.round(((S.speed || 1) - 0.15) * 20) / 20) * 100) + ' % Tempo' + (PS.metro ? '.' : ' mit Metronom.');
    if (tip) det2 += '. ' + tip;
  }
  /* je Hand zählen und die kniffligen Stellen merken */
  var hs = { L: [0, 0], R: [0, 0] }, tricky = [];
  for (var j2 = 0; j2 < n; j2++) {
    var e2 = P.ev[j2], k2 = P.mode === 'play' ? j2 : e2.k, ok2 = !!P.hit[k2], ve = S.vevents[e2.k], hh = {};
    if (ve) ve.idx.forEach(function (ix) { var nn = S.vnotes[ix]; if (nn && nn.h) hh[nn.h] = 1; });
    Object.keys(hh).forEach(function (hk) { if (hs[hk]) { hs[hk][1]++; if (ok2) hs[hk][0]++; } });
    if (!window.KTKoennen && !ok2 && tricky.length < 3 && (!tricky.length || e2.t - tricky[tricky.length - 1].t > 1.2)) tricky.push({ t: e2.t, ps: e2.ps });
  }
  /* 30.12.: Hier standen die ersten drei Fehler der Reihe nach. Jetzt die drei Stellen, an denen es am dichtesten hakt, mit stellen30 auch über frühere Durchläufe */
  var KE = window.KTKoennen ? KTKoennen.ende({ pct: pct, stars: stars, sp: sp }) : null; if (KE) { if (KE.weiter) return; tricky = KE.tricky; }
  showRes({ title: (P.spot ? 'Stelle bei ' + fmt(P.spot.t, 0) : secName(P.sec)) + ', ' + HN[P.hand], stars: stars, pct: Math.round(pct * 100), det: det, det2: det2 || tempoMsg, det3: det2 && !(KE && KE.tempo && tempoMsg === 'Tempo ' + Math.round(sp * 100) + ' %') ? tempoMsg : '', hands: P.hand === 'B' ? hs : null, tricky: tricky, koe: KE });
}
function showRes(r) {
  $('rtitle').textContent = r.title;
  $('rstars').innerHTML = [0, 1, 2].map(function (i) { return '<i class="' + (i < r.stars ? 'on' : 'off') + '" style="animation-delay:' + (0.35 + i * 0.22) + 's">' + ICO.star + '</i>'; }).join('');
  var rp = $('rpct'), t0 = performance.now(), target = r.pct;
  (function cnt() { var f = Math.min(1, (performance.now() - t0) / 700); f = 1 - Math.pow(1 - f, 3); rp.textContent = Math.round(target * f) + ' %'; if (f < 1) requestAnimationFrame(cnt); })();
  $('rdet').textContent = r.det; $('rdet2').textContent = r.det2 || ''; $('rdet3').textContent = r.det3 || '';
  if (window.KTKoennen) KTKoennen.karte(r.koe);
  /* Balken je Hand und knifflige Stellen zum Antippen */
  var hb = '';
  if (r.hands) ['L', 'R'].forEach(function (hk) { var q = r.hands[hk]; if (!q[1]) return; var pc = Math.round(q[0] / q[1] * 100); hb += '<div class="rh ' + hk + '"><span>' + HN[hk] + '</span><b>' + pc + ' %</b><i><em style="width:' + pc + '%"></em></i></div>'; });
  $('rhands').innerHTML = hb;
  var tk = (r.tricky || []).map(function (q) { return '<button class="tk" data-t="' + q.t.toFixed(2) + '">' + fmt(q.t, 0) + '<small>' + q.ps.slice(0, 3).map(nmo).join(' ') + '</small>' + (q.art ? '<small class="ta">' + q.art + '</small>' : '') + '</button>'; }).join('');
  $('rtricky').innerHTML = tk ? '<p>Knifflige Stellen: tippen und nur diese Stelle üben</p><div>' + tk + '</div>' : '';
  Array.prototype.forEach.call(document.querySelectorAll('#rtricky .tk'), function (b) { b.onclick = function () {
      /* Nur diese Stelle üben: ein Stück davor bis kurz danach, im Warte-Modus ohne Zeitdruck */
      var tt = +this.dataset.t, sec = P.sec, hand = P.hand, mode = P.mode === 'watch' ? 'watch' : 'wait';
      var sa = sec >= 0 && SEC[sec] ? SEC[sec].s : 0, sb = sec >= 0 && SEC[sec] ? SEC[sec].e : (v.duration || 1e9);
      hideRes(); pracStop();
      pracStart(sec, hand, mode, { A: Math.max(sa, tt - 1.6), B: Math.min(sb, tt + 2.4), t: tt });
    }; });
  $('resc').classList.toggle('win', r.stars >= 2);
  var nx = !P.spot && r.stars >= 2 ? nextStep(P.sec, P.hand) : null;
  var HW = { R: 'rechte Hand', L: 'linke Hand', B: 'beide Hände' };
  $('rnext').textContent = P.spot ? (P.sec < 0 ? 'Ganzes Stück üben' : 'Ganzen ' + secName(P.sec) + ' üben') : nx ? (nx.sec === P.sec ? 'Weiter: ' + HW[nx.hand] : 'Weiter: ' + secName(nx.sec)) : 'Nochmal üben';
  $('rnext').dataset.mode = P.spot ? 'whole' : nx ? 'next' : 'again';
  /* 14.12.: ohne nächsten Schritt standen „Nochmal“ und „Nochmal üben“ nebeneinander. Jetzt: unter 2 Sternen „Langsamer nochmal“ (15 % langsamer),
     sonst nur ein Knopf „Nochmal“. */
  $('ragain').style.display = '';
  /* 26.12. (Funde F9, N18): Die Karte startete beim Mitspielen nach 4 s von selbst neu, auch bei 3 Sternen und während man noch las.
     Jetzt: bei 3 Sternen nie, beim ersten Ergebnis seit dem Start der App nicht, sonst nach 8 s mit einem Satz dazu. Jede Berührung der Karte hält den Zähler an. */
  if (P.mode === 'play') RESN++;
  var selbst = P.mode === 'play' && PS.auto && r.stars < 3 && RESN > 1 && !(window.KTLektion && KTLektion.jetzt());
  if (!P.spot && !nx) {
    if (r.stars < 2 && P.mode !== 'watch' && P.mode !== 'wait' && (S.speed || 1) > 0.55) {   /* 26.12.: im Warten gibt es kein Tempo, dort heißt der Knopf „Nochmal“ */ var ns = Math.max(0.5, Math.round(((S.speed || 1) - 0.15) * 20) / 20); $('rnext').textContent = 'Langsamer nochmal (' + Math.round(ns * 100) + ' %)'; $('rnext').dataset.mode = 'slow'; $('rnext').dataset.sp = ns; }
    else if (!selbst) { $('rnext').textContent = 'Nochmal'; $('ragain').style.display = 'none'; }   /* zählt die Karte herunter, steht „Nochmal (8)“ im linken Knopf, der bleibt dann */
  }
  $('rmsg').textContent = P.spot ? (r.stars >= 2 ? 'Die Stelle sitzt. Jetzt im Zusammenhang.' : 'Nochmal nur die Stelle, ohne Druck.') : r.stars === 3 ? 'Super gespielt!' : r.stars === 2 ? 'Gut! Weiter geht es.' : r.stars === 1 ? 'Fast. Noch einmal, dann sitzt es.' : 'Langsamer probieren, das wird.';
  var le = window.KTLektion && KTLektion.ergebnis(r); $('rdone').textContent = le ? 'Zur Startseite' : 'Zum Lernweg';
  /* 26.12. (Fund F13): unter einem Stern ist die Lektion noch offen. Dann kein Feuerwerk, ein Knopf „Nochmal“ */
  if (le && !le.offen && window.KTSammlung) setTimeout(function () { try { KTSammlung.pruefen(); } catch (e) {} }, 1500);   /* 26.12. (N6): „Erster Stern“ schon nach Lektion 1 */
  if (le) { $('rtitle').textContent = le.titel; $('rmsg').textContent = le.text; $('rnext').textContent = le.knopf; $('rnext').dataset.mode = le.offen ? 'again' : 'lektion'; $('ragain').style.display = le.offen ? 'none' : ''; $('rtricky').innerHTML = ''; $('resc').classList.toggle('win', !le.offen); }
  $('resc').style.display = 'flex';
  /* Mitspielen mit Auto-Tempo: nach einer Pause automatisch weiter, Hände bleiben auf den Tasten */
  clearInterval(P.auto); P.auto = null; if ($('rauto')) $('rauto').textContent = '';
  if (selbst) {
    var left = 8, b = $('ragain'); b.textContent = 'Nochmal (' + left + ')'; if ($('rauto')) $('rauto').textContent = 'Gleich geht es von selbst weiter. Tippe auf die Karte, um anzuhalten.';
    P.auto = setInterval(function () { left--; if (left <= 0) { clearInterval(P.auto); P.auto = null; pracStart(P.sec, P.hand, P.mode, P.spot); } else b.textContent = 'Nochmal (' + left + ')'; }, 1000);
  } else $('ragain').textContent = 'Nochmal';
  /* 26.12. (Funde F17, N19): passt ein Knopftext nicht in die halbe Breite („Langsamer nochmal (85 %)“ ragte über den Rand), stehen die Knöpfe untereinander */
  var rb = $('rnext').parentNode; rb.classList.remove('lang');
  if ($('ragain').style.display !== 'none' && [$('rnext'), $('ragain')].some(function (k) { var g = document.createRange(), cs = getComputedStyle(k); g.selectNodeContents(k); return g.getBoundingClientRect().width > k.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 4; })) rb.classList.add('lang');
}
var RESN = 0;
function resHalt() { if (!P.auto) return; clearInterval(P.auto); P.auto = null; $('ragain').textContent = 'Nochmal'; if ($('rauto')) $('rauto').textContent = ''; }
$('resc').addEventListener('pointerdown', resHalt, true); $('resc').addEventListener('keydown', resHalt, true);
/* Zurück-Taste (Android-App): erst offene Fenster schließen, dann zur Startseite, auf der Startseite die App verlassen */
/* Hinweis auf die Android-App: nur auf Android im Browser, nicht in der App selbst */
try { if (/Android/i.test(navigator.userAgent) && !window.KTNative && !/KlavierTrainerApp/.test(navigator.userAgent)) $('rowapk').style.display = ''; } catch (e) {}   /* 26.12. (T21): in der Hülle nie, auch wenn die Brücke fehlt */
try { if (/Windows NT/i.test(navigator.userAgent) && !window.KTDesktop && !window.KTNative && !/KlavierTrainerApp/.test(navigator.userAgent)) $('rowwin').style.display = ''; } catch (e) {}
try { if ($('winlink')) $('winlink').onclick = function () { toast('Download startet. Windows warnt beim ersten Start: „Weitere Informationen“, dann „Trotzdem ausführen“.'); }; } catch (e) {}
function ktAwake(on) { try { if (window.KTNative && KTNative.keepAwake) KTNative.keepAwake(!!on); } catch (e) {} }
var AWK = AWK || { on: null, t: 0 };
function awakeSet(on) { AWK = AWK || { on: null, t: 0 }; if (AWK.on === on) return; AWK.on = on; ktAwake(on); }
/* 26.12. (Endprüfung 8): EINE Liste aller Blätter und Karten, von oben nach unten. Aus ihr lesen die Zurück-Taste (ktBack), die Sperre des Hintergrunds
   (hintergrundSperre) und die Frage, ob die Startseite ruhig ist (swRuhig). Vorher waren es drei Listen, und der Sperre fehlten Rechtsseite, Ergebnis und Bericht.
   id oder q: woran man sieht, dass es offen ist (blattSicht). da: eigene Prüfung der Zurück-Taste, wo sie davon abweicht. zu: was Zurück tut (false heißt: weiter
   nach unten). frei: sperrt den Hintergrund nicht (Hinweise im Spiel, die man zusammen mit dem Spiel bedient). Neue Blätter und Karten gehören hier hinein. */
var BLAETTER = [
  /* Bericht (Leistungstest, Erkennung) und Rückfrage liegen über allem (F4 bis F7, F24) */
  { id: 'perfres', zu: function () { $('perfres').style.display = 'none'; } },
  { id: 'cdlg', da: function () { return !$('cdlg').hidden; }, zu: function () { $('cno').click(); } },
  /* 12.12.: Zurück beim Import: nach einem Fehler wie „Zur Startseite“, während der Arbeit nichts tun (Abbrechen ist der Knopf) */
  { id: 'busy', zu: function () { if ($('busy').classList.contains('bkok')) { if (BK.zu) BK.zu(); else $('bkgo').click(); } else if ($('busy').classList.contains('bkfail')) busyLeave(); else toast('Zum Beenden tippe auf „Abbrechen“'); } },
  { q: '#lkende', da: function () { return !!$('lkende') && !!window.KTLektion && !!KTLektion.endeZu; }, zu: function () { KTLektion.endeZu(); } },   /* Abschlussseite der Lektionen */
  { id: 'resc', zu: function () { hideRes(); } },
  /* 13.12.: Zurück in der Einführung blätterte nicht zurück, sondern schloss die ganze App (und die Einführung kam beim nächsten Start wieder) */
  { id: 'onb', da: function () { return !$('onb').hidden; }, zu: function () { if (window.KTStart && KTStart.zurueck()) return; if (ONB.i > 0) onbGo(ONB.i - 1); else { onbLevelDefault(); onbClose(); } } },
  { q: '.ktpr', zu: function () { window.KTPruefen.schliessen(); } },   /* Noten prüfen */
  { q: '.stfblatt', zu: function () { document.querySelector('.stfblatt').remove(); } },   /* Stufenblatt: blieb offen, im Reiter Lieder ging die App sogar in den Hintergrund */
  { q: '.hoerk', da: function () { return !!HH.el; }, zu: function () { return hhZu(); } },   /* Hörtest und Hilfekarte „Ich höre nichts“ */
  { q: '#bspend', frei: 1, zu: function () { $('bspend').remove(); } },
  /* 23.12.: läuft schon eine Übung, beendet Zurück die Übung und nicht nur einen übrig gebliebenen Hinweis. Sonst schließt Zurück nur, spielt nicht ab */
  { q: '#bsptip', frei: 1, zu: function () { if (P.active) bspClose(); if (!$('bsptip')) return false; bspMark('tipps'); BSP.step = 9; bspClose(); } },
  { id: 'rsheet', da: function () { return !!window.KTRecht && KTRecht.offen(); }, zu: function () { KTRecht.zu(); } },   /* Rechtsseite liegt über den Einstellungen */
  { id: 'asheet', da: function () { return !$('asheet').hidden; }, zu: function () { aboZu(); } },   /* 13.12.: Abo-Fenster und Import-Fenster schließen statt zur Startseite zu springen */
  { id: 'isheet', da: function () { return !$('isheet').hidden; }, zu: function () { closeImport(); IMP.f = null; LIBWEG = null; } },
  { id: 'wsheet', zu: function () { $('wsheet').style.display = 'none'; } },
  { id: 'xsheet', da: function () { var e = $('xsheet'); return !!e && getComputedStyle(e).display !== 'none' && !(window.KTExport && window.KTExport.state.busy); }, zu: function () { $('xsheet').style.display = 'none'; } },
  { id: 'sheet', zu: function () { if ($('sheet').dataset.pg && $('sheet').dataset.pg !== 'main') sheetPage('main'); else $('sheet').style.display = 'none'; } },
  { id: 'psheet', zu: function () { $('psheet').style.display = 'none'; } },
  { q: '.mikvor', da: function () { var m = document.querySelector('.mikvor'); return !!m && !!m.ktZu; }, zu: function () { document.querySelector('.mikvor').ktZu(); } },   /* Zurück vor der Mikrofon-Frage entscheidet nichts */
  { q: '.micdeny', zu: function () { var m = document.querySelector('.micdeny'); if (m.ktZu) m.ktZu(); else m.querySelector('.mdno').click(); } },
  { q: '.smenu', zu: function () { document.querySelector('.smenu .cl').click(); } }
];
/* wirklich zu sehen (berechnete Anzeige), nicht nur das Attribut: ein per Stil versteckter Dialog zählt nicht */
function blattSicht(b) { if (b.id) { var e = $(b.id); return !!e && !e.hidden && getComputedStyle(e).display !== 'none'; } return !!document.querySelector(b.q); }
window.ktBack = function () {
  setTimeout(hintergrundSperre, 0);   /* 26.12. (T41): nach jedem Zurück stimmt die Sperre des Hintergrunds sicher wieder */
  var vis1 = function (id) { var e = $(id); return !!e && getComputedStyle(e).display !== 'none'; };
  /* 14.12.: Zurück während einer Videoaufnahme beendet sie und behält das Aufgenommene (vorher lief sie hinter der Startseite weiter) */
  if (window.KTExport && KTExport.state.busy) { if (KTExport.state.stop) KTExport.stop(false); return true; }
  /* 26.12. (F4 bis F7, F24): Zurück schließt immer zuerst das Oberste. Bericht (Leistungstest, Erkennung) und Rückfrage liegen über allem,
     also zuerst. Vorher blieb der Bericht über der Startseite stehen, und die Rückfrage „Analyse abbrechen?“ wäre unter dem Import-Zweig verdeckt. */
  /* 26.12. (Endprüfung 8): Reihenfolge und Verhalten stehen jetzt in BLAETTER (gleich hierüber), dieselbe Liste lesen hintergrundSperre und swRuhig */
  for (var bi = 0; bi < BLAETTER.length; bi++) { var bl = BLAETTER[bi]; if ((bl.da ? bl.da() : bl.id ? vis1(bl.id) : !!document.querySelector(bl.q)) && bl.zu() !== false) return true; }
  if (perfTestStop()) { toast('Leistungstest beendet'); return true; }   /* lief sonst beim nächsten Abspielen irgendeines Stücks weiter */
  if ($('empty').style.display !== 'none') {   /* nicht die berechnete Anzeige: beim Öffnen blendet die Startseite noch 0,28 s aus */
    if ($('v-lib').classList.contains('lsearch')) { $('lsearchbtn').click(); return true; }   /* offene Suche zuerst schließen */
    if (HV !== 'home') { homeView('home'); return true; }   /* von Lieder und Fortschritt erst zur Startseite, erst dort verlässt Zurück die App */
    return false;
  }
  /* 14.12. (Masterprompt Üben: „Android-Zurück beim Einzählen, Rückkehr zum Lernweg“): Zurück während einer Übung oder beim Einzählen
     beendet die Übung und zeigt den Lernweg. Vorher sprang es mitten aus dem Einzählen auf die Startseite. */
  if (P.active) { pracStop(); v.pause(); openPractice(); return true; }
  if (window.KTLektion && KTLektion.zurueck()) return true;
  heimSanft(); return true;
};
function hideRes() { $('resc').style.display = 'none'; clearInterval(P.auto); P.auto = null; }
$('ragain').onclick = function () { hideRes(); pracStart(P.sec, P.hand, P.mode, P.spot); };
$('rnext').onclick = function () {
  if (this.dataset.mode === 'lektion' && KTLektion.weiter()) return;   /* das Ergebnis bleibt stehen, bis die nächste Lektion da ist (ohne Netz also ganz) */
  hideRes();
  if (this.dataset.mode === 'whole') { pracStart(P.sec, P.hand, P.mode === 'play' ? 'wait' : P.mode); return; }
  if (this.dataset.mode === 'slow') { S.speed = +this.dataset.sp || 0.75; v.playbackRate = S.speed; syncSpeedUI(); pracStart(P.sec, P.hand, P.mode); return; }
  if (this.dataset.mode === 'next') { var nx = nextStep(P.sec, P.hand); if (nx) { pracStart(nx.sec, nx.hand, P.mode); return; } }
  pracStart(P.sec, P.hand, P.mode);
};
$('rdone').onclick = function () { pracStop(); if (lekt()) { heimSanft(); return; } openPractice(); };

/* ---- Übungs-Blatt ---- */
function openPractice() {
  if (S.demo) { toast('Erst ein Video wählen'); return; }
  if (lekt() && KTLektion.ueben()) return;
  if (!SEC.length) buildSections();
  var h = '', st = streakInfo();
  stufenReihe(); tonZeilen();
  $('pstat').textContent = st.today ? 'Heute ' + st.today + ' min geübt' : 'Wähle, wie du übst.';
  var tEl = $('toast'); if (tEl) tEl.style.display = 'none';
  ['wait', 'play', 'watch'].forEach(function (m) { var b = document.querySelector('#pmodes button[data-m="' + m + '"]'); if (b) { b.classList.toggle('on', PS.mode === m); b.setAttribute('aria-checked', PS.mode === m ? 'true' : 'false'); } });
  pmHelp(); midiZeile();
  $('pflow').classList.toggle('on', PS.flow); $('pauto').classList.toggle('on', PS.auto); $('pcount').classList.toggle('on', PS.count); $('pmetro').classList.toggle('on', PS.metro); $('pmusic').classList.toggle('on', PS.music);
  $('rowflow').style.display = PS.mode === 'wait' ? '' : 'none'; $('rowauto').style.display = PS.mode === 'play' ? '' : 'none'; $('rowmusic').style.display = PS.mode === 'play' ? '' : 'none'; $('rowcount').style.display = PS.mode === 'watch' ? 'none' : '';
  var tot = 0, got = 0, fo = firstOpenStep();
  SEC.forEach(function (s, i) {
    var sum = 0; STEPS.forEach(function (hd) { sum += starsOf(i, hd); });
    var done = STEPS.every(function (hd) { return starsOf(i, hd) >= 2; }), cur = fo.sec === i;
    h += '<div class="prow' + (done ? ' done' : '') + (cur ? ' cur' : '') + '"><div class="node">' + (i + 1) + '</div><div class="pbody"><div class="pt"><b>Teil ' + (i + 1) + (cur ? '<i class="hier">Hier weiter</i>' : '') + '</b><small>' + fmt(s.s, 0) + ' bis ' + fmt(s.e, 0) + '</small></div><div class="ps">';
    STEPS.forEach(function (hd) { var n = starsOf(i, hd); tot += 3; got += n; h += '<button class="stp' + (cur && fo.hand === hd ? ' go' : '') + '" data-s="' + i + '" data-h="' + hd + '"><span>' + ICO[hd === 'L' ? 'handL' : hd === 'R' ? 'handR' : 'hands'] + HS[hd] + '</span>' + starStr(n) + '</button>'; });
    h += '</div></div></div>';
  });
  var nAll = starsOf(-1, 'B');
  h += '<div class="prow all' + (nAll >= 2 ? ' done' : '') + '"><div class="node">' + ICO.star + '</div><div class="pbody"><div class="pt"><b>Ganzes Stück</b><small>mit beiden Händen</small></div><div class="ps"><button class="stp wide" data-s="-1" data-h="B"><span>Durchspielen</span>' + starStr(nAll) + '</button></div></div></div>';
  $('plist').innerHTML = h;
  $('pprog').style.width = (tot ? Math.round(got / tot * 100) : 0) + '%'; $('pprogt').textContent = got + ' von ' + tot + ' Sternen gesammelt'; $('pprog').parentNode.classList.toggle('z0', !got); $('pprogt').style.display = got ? '' : 'none';   /* 15.12.: leerer Balken wirkte tot, ohne Sterne nur der Text */
  $('pgo').textContent = secName(fo.sec) + (PS.mode === 'watch' ? ' ansehen, ' : ' üben, ') + (fo.hand === 'B' ? 'beide Hände' : HN[fo.hand].replace('Rechte', 'rechte').replace('Linke', 'linke')); $('pgo').dataset.s = fo.sec; $('pgo').dataset.h = fo.hand;
  Array.prototype.forEach.call(document.querySelectorAll('#plist .stp'), function (b) { b.onclick = function () { pracStart(+this.dataset.s, this.dataset.h, PS.mode); }; });
  if (window.KTKoennen) KTKoennen.bogen();
  $('psheet').style.display = 'block';
}
/* 14.12. (Masterprompt Üben: „Ansehen, Warten und Mitspielen eindeutig erklären. Mikrofon verweigert prüfen“):
   unter den drei Karten steht, was die gewählte Art genau macht und ob sie das Mikrofon braucht. Ist das Mikrofon gesperrt
   (Abfrage beim Browser, wo es geht), steht das gleich hier mit dem Weg zum Erlauben, nicht erst nach dem Start als kurze Meldung. */
var MICP = { st: '' };
try { if (navigator.permissions && navigator.permissions.query) navigator.permissions.query({ name: 'microphone' }).then(function (r) { MICP.st = r.state; r.onchange = function () { MICP.st = r.state; if ($('psheet').style.display === 'block') pmHelp(); }; }, function () {}); } catch (e) {}
var PMH = {
  watch: '<b>Tipp:</b> Gut zum Kennenlernen, der Teil läuft in Schleife.',
  wait: '<b>Tipp:</b> Am besten zum Lernen. Stell das Handy nah ans Klavier.', kabel: '<b>Tipp:</b> Am besten zum Lernen. Dein E-Piano meldet jede Taste, das Mikrofon bleibt aus.',
  play: '<b>Tipp:</b> Für den Feinschliff, wenn Warten schon klappt.'
};
function pmHelp() {
  var el = $('pmhelp'); if (!el) return;
  var m = PMH[PS.mode] ? PS.mode : 'wait', kabel = !!window.KTMidi && KTMidi.bereit(), deny = m !== 'watch' && MICP.st === 'denied' && !kabel;
  el.classList.toggle('warn', deny);
  el.innerHTML = PMH[m === 'wait' && kabel ? 'kabel' : m] + (deny ? '<br><br><b>Das Mikrofon ist gerade gesperrt.</b> ' + micHowTo() + '<button type="button" id="pmwatch">Stattdessen ansehen</button>' : '');
  var w = $('pmwatch'); if (w) w.onclick = function () { PS.mode = 'watch'; savePS(); openPractice(); };
}
function micHowTo() {
  return window.KTNative ? 'Erlauben: Handy-Einstellungen, Apps, Klavando (ältere Fassung: „Klavier Trainer“), Berechtigungen, Mikrofon, „Zulassen“.' : 'Erlauben: oben neben der Adresse auf das Schloss tippen, dann Mikrofon „Zulassen“.';
}
/* Mikrofon verweigert beim Start: Karte mit dem Weg zum Erlauben, „Nochmal versuchen“ und „Erstmal ansehen“. Der Teil läuft dahinter schon zum Mitlesen. */
function micDenyCard(why, again, ohne, zurueck) {
  var old = document.querySelector('.micdeny'); if (old) old.remove();
  var deny = /nicht erlaubt/.test(why), el = document.createElement('div'); el.className = 'bsheet micdeny';
  el.innerHTML = '<div class="p" role="alertdialog" aria-modal="true" aria-label="Mikrofon"><div class="grab"></div><h3>' + (deny ? 'Das Mikrofon ist gesperrt' : 'Kein Mikrofon') + '</h3>' +
    '<p>' + (lekt() ? 'Die App hört über das Mikrofon, welche Taste du spielst. Ohne Mikrofon schaust du zu und spielst mit.' : 'Die App hört über das Mikrofon, welche Taste du spielst. Bis dahin läuft der Teil zum Mitlesen.') + '</p>' +
    (deny ? '<ol>' + (window.KTNative ? '<li>Handy-<b>Einstellungen</b> öffnen</li><li><b>Apps</b>, dann <b>Klavando</b> (ältere Fassung: „Klavier Trainer“)</li><li><b>Berechtigungen</b>, dann <b>Mikrofon</b>: „Zulassen“</li>' : '<li>Oben neben der Adresse auf das <b>Schloss</b> tippen</li><li><b>Mikrofon</b> auf „Zulassen“ stellen</li><li>Hier auf „Nochmal versuchen“ tippen</li>') + '</ol>' : '<p>' + esc(why) + '</p>') +
    '<button class="key mdgo" type="button">Nochmal versuchen</button><button class="ghost mdno" type="button">' + (ohne ? 'Ohne Mikrofon weiter' : 'Erstmal ansehen') + '</button></div>';
  document.body.appendChild(el);
  var close = function () { if (el.parentNode) el.parentNode.removeChild(el); };
  var nein = function () { close(); if (ohne) ohne(); };
  /* 26.12. (Prüfung 2, K1): Zurück und Tippen daneben entscheiden nichts (in Lektionen setzte Zurück dauerhaft „ohne Mikrofon“ und spielte los) */
  if (zurueck) el.ktZu = function () { close(); zurueck(); };
  el.querySelector('.mdno').onclick = nein; el.onclick = function (e) { if (e.target === el) (el.ktZu || nein)(); };
  el.querySelector('.mdgo').onclick = function () { close(); again(); };
}
$('stufebtn').onclick = stufenWahl;
$('pracbtn').onclick = function () { if (P.active) { pracStop(); } openPractice(); };
$('pgo').onclick = function () { pracStart(+this.dataset.s, this.dataset.h, PS.mode); };
$('psheet').onclick = function (e) { if (e.target === this) this.style.display = 'none'; };
Array.prototype.forEach.call(document.querySelectorAll('#pmodes button'), function (b) { b.onclick = function () { PS.mode = this.dataset.m; savePS(); openPractice(); }; });
[['pflow', 'flow'], ['pauto', 'auto'], ['pcount', 'count'], ['pmetro', 'metro'], ['pmusic', 'music']].forEach(function (q) { $(q[0]).onclick = function () { PS[q[1]] = !PS[q[1]]; savePS(); this.classList.toggle('on', PS[q[1]]); }; });

/* ---- Übungszeit und Serie ---- */
var PT = { acc: 0, last: 0 };
function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
/* 22.12.: gespeicherte Werte mit falscher Form (null, Zahl, Liste mit Lücken) ließen die App beim Start für immer im Fehlerbild hängen. Lesen prüft jetzt die Form,
   unbrauchbare Einträge werden übergangen, nichts wird gelöscht. */
function readObj(k) { try { var o = JSON.parse(localStorage.getItem(k) || 'null'); return o && typeof o === 'object' && !Array.isArray(o) ? o : null; } catch (e) { return null; } }
function readArr(k) { try { var a = JSON.parse(localStorage.getItem(k) || 'null'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function getDays() { return readObj('kt:days') || {}; }
function practiceClock(dt) {
  var active = !S.demo && (!v.paused || (M.on && P.active));
  if (!active) return;
  PT.acc += dt;
  if (PT.acc >= 10) ptFlush();
}
/* 26.12. (F27): die Zeit wurde nur alle 10 s geschrieben, bei jedem Pausieren und Verlassen gingen bis zu 10 s verloren. Jetzt sofort */
function ptFlush() { if (!(PT.acc > 0)) return; var d = getDays(), k = dayKey(); d[k] = (d[k] || 0) + PT.acc; PT.acc = 0; try { localStorage.setItem('kt:days', JSON.stringify(d)); } catch (e) {} }
v.addEventListener('pause', ptFlush); window.addEventListener('pagehide', ptFlush); document.addEventListener('visibilitychange', function () { if (document.hidden) ptFlush(); });
/* 26.12. (F26): ab hier zählt ein Tag als geübt. 30 s, weil alle Anzeigen auf ganze Minuten runden: wer „1 min“ sieht, hat auch einen geübten Tag.
   Vorher zählten 45 s im Wochenbalken und auf der Startseite, in „Tage mit Übung“ und im Kalender aber nicht (dieselbe Zahl steht in ktsammlung.js) */
var TAGSEK = 30;
function getGoal() { var g = 15; try { g = parseInt(localStorage.getItem('kt:goal'), 10) || 15; } catch (e) {} return g; }
/* Wochenübersicht: Minuten je Tag, Vergleich mit der Vorwoche, Tagesziel einstellbar */
function openWeek() {
  var d = getDays(), now = new Date(), wd = (now.getDay() + 6) % 7, goal = getGoal(), mx = goal, tot = 0, last = 0, best = 0, bars = '';
  var mins = [], i, day;
  for (i = 0; i < 7; i++) { day = new Date(now); day.setDate(now.getDate() - wd + i); mins.push(Math.round((d[dayKey(day)] || 0) / 60)); day = new Date(now); day.setDate(now.getDate() - wd + i - 7); last += Math.round((d[dayKey(day)] || 0) / 60); }
  mins.forEach(function (m) { tot += m; if (m > mx) mx = m; if (m > best) best = m; });
  (KTS.wochentage || ['M', 'D', 'M', 'D', 'F', 'S', 'S']).forEach(function (lb, i) {
    var m = mins[i], h = m ? Math.max(6, Math.round(m / mx * 100)) : 4;
    bars += '<div class="col' + (m >= goal ? ' on' : '') + (i === wd ? ' today' : '') + '"><em>' + (m || '') + '</em><i style="height:' + h + '%"></i><b>' + lb + '</b></div>';
  });
  var diff = tot - last, cmp = !last ? (tot ? 'Deine erste volle Woche' : 'Noch nichts geübt') : diff > 0 ? diff + ' min mehr als letzte Woche' : diff < 0 ? (-diff) + ' min weniger als letzte Woche' : 'Genauso viel wie letzte Woche';
  var days = mins.filter(function (m) { return m >= 1; }).length;
  $('wbody').innerHTML = '<div class="wbars">' + bars + '</div>' +
    '<div class="wsum"><div><b>' + tot + ' min</b><span>diese Woche</span></div><div><b>' + days + ' von 7</b><span>Tage geübt</span></div></div>' +
    '<p class="wsheet-note">' + cmp + (best ? ', bester Tag ' + best + ' min' : '') + '.</p>' +
    '<p class="wsheet-note">Tagesziel in Minuten:</p><div class="wgoal">' + [5, 10, 15, 20, 30].map(function (g) { return '<button data-g="' + g + '"' + (g === goal ? ' class="on"' : '') + '>' + g + '</button>'; }).join('') + '</div>';
  Array.prototype.forEach.call(document.querySelectorAll('#wbody .wgoal button'), function (b) { b.onclick = function () { try { localStorage.setItem('kt:goal', this.dataset.g); } catch (e) {} $('streak').innerHTML = weekHTML(); openWeek(); }; });
  $('wsheet').style.display = 'block';
}
$('wsheet').onclick = function (e) { if (e.target === this) this.style.display = 'none'; };
function streakInfo() {
  var d = getDays(), n = 0, day = new Date(), today = Math.round((d[dayKey()] || 0) / 60);
  if ((d[dayKey(day)] || 0) < TAGSEK) day.setDate(day.getDate() - 1);
  while ((d[dayKey(day)] || 0) >= TAGSEK) { n++; day.setDate(day.getDate() - 1); }
  return { days: n, today: today };
}

/* ============ Bibliothek: Videos bleiben im Handy gespeichert ============ */
var LIB = { db: null };
function libDB() {
  return new Promise(function (res, rej) {
    if (LIB.db) { res(LIB.db); return; }
    if (!window.indexedDB) { rej(new Error('no idb')); return; }
    var r = indexedDB.open('kt-lib', 1);
    r.onupgradeneeded = function () { r.result.createObjectStore('v'); };
    r.onsuccess = function () { LIB.db = r.result; res(LIB.db); };
    r.onerror = function () { rej(r.error); };
  });
}
/* 26.12. (Paket Technik): Ein falsches Feld in einem Eintrag (secs kein Feld von Zahlen) ließ jeden Start scheitern. Jeder Eintrag wird beim Lesen geprüft und geheilt,
   unbekannte Felder bleiben. ?ohnebib=1 (Knopf im Startfehler-Bild) startet einmal mit leerer Liste, die gespeicherte Liste liegt dann zusätzlich unter kt:lib:vorher. */
/* 26.12. (zweiter Durchgang): „Ohne Lieder starten“ hat zwei Stufen. Stufe 1 (?ohnebib=1) lässt nur Einträge weg, an denen etwas nicht stimmt, der Rest bleibt.
   Klappt der Start damit, ziehen diese Einträge aus der Liste nach kt:lib:kaputt um und der nächste gewohnte Start läuft wieder. Stufe 2 (?ohnebib=2, zweiter Tipp im
   Fehlerbild) zeigt gar keine Lieder. Geschrieben wird in beiden Stufen nie über die versteckten Einträge hinweg (vorher ersetzte der erste neue Import die ganze alte Liste). */
var OHNEBIB = +((/[?&]ohnebib=([12])\b/.exec(location.search) || [])[1] || 0), OHNEID = {};
function libRoh() { return libLies().filter(function (x) { return x && typeof x === 'object' && !Array.isArray(x) && typeof x.id === 'string' && x.id; }); }
/* stimmt an dem Eintrag alles? Nichts musste geheilt werden und kein Feld enthält etwas Verschachteltes */
function libGanz(x) {
  try {
    var vor = JSON.stringify(x), k = libHeil(JSON.parse(vor)), einfach = function (q) { return q == null || typeof q !== 'object'; };
    return !!k && JSON.stringify(k) === vor && Object.keys(x).every(function (f) { return einfach(x[f]) || (Array.isArray(x[f]) && x[f].every(einfach)); });
  } catch (e) { return false; }
}
function libSicht(x) { return !OHNEBIB || OHNEID[x.id] === 1 || (OHNEBIB === 1 && libGanz(x)); }
/* nach einem geglückten Start in Stufe 1: die ausgelassenen Einträge roh nach kt:lib:kaputt, die Liste ohne sie speichern, dann gilt wieder der gewohnte Betrieb */
function ohneFest() {
  if (OHNEBIB !== 1) return 0;
  var roh = libRoh(), weg = roh.filter(function (x) { return !libSicht(x); });
  if (weg.length) {
    try { localStorage.setItem('kt:lib:kaputt', JSON.stringify(readArr('kt:lib:kaputt').concat(weg).slice(-200))); localStorage.setItem('kt:lib', JSON.stringify(roh.filter(libSicht))); } catch (e) { return -1; }
  }
  OHNEBIB = 0; return weg.length;
}
/* 26.12. (Endprüfung 5): Beiseitegelegte Lieder (kt:lib:kaputt) kamen nie zurück, obwohl die Meldung „weiter gespeichert“ sagt. Unter „Hilfe und Diagnose“ steht jetzt,
   nur wenn es welche gibt, eine Zeile mit „Wieder aufnehmen“ (beiseiteZeile). libWieder heilt jeden Eintrag (verschachtelte Felder weg, falsche Typen gerade),
   nimmt ihn in die Liste und zeichnet sie neu. Wirft dabei etwas, wandert er zurück. Scheitert erst der nächste Start, legt ihn der übernächste von selbst wieder
   beiseite (kt:lib:probe, libProbe). Die Rohfassung bleibt in kt:lib:kaputt, bis der Eintrag sicher in der Liste steht. Noten und Sterne werden nie angefasst. */
function libBeiseite() { return OHNEBIB ? [] : readArr('kt:lib:kaputt').filter(function (x) { return x && typeof x === 'object' && !Array.isArray(x) && typeof x.id === 'string' && x.id; }); }
function libWieder() {
  var K = readArr('kt:lib:kaputt'), L = libList(), da = {}, rein = [], bleibt = [], voll = false, einfach = function (q) { return q == null || typeof q !== 'object'; };
  L.forEach(function (x) { da[x.id] = 1; });
  K.forEach(function (roh) {
    var k = null;
    try { k = JSON.parse(JSON.stringify(roh)); Object.keys(k).forEach(function (f) { if (!(einfach(k[f]) || (Array.isArray(k[f]) && k[f].every(einfach)))) delete k[f]; }); k = libHeil(k); if (k && !libGanz(k)) k = null; } catch (e) { k = null; }
    if (!k) { bleibt.push(roh); return; }
    if (da[k.id]) return;   /* steht schon wieder in der Liste (neu importiert) */
    if (L.length + rein.length >= LIBMAX) { voll = true; bleibt.push(roh); return; }
    da[k.id] = 1; rein.push({ k: k, roh: roh });
  });
  if (rein.length) {
    var gut = true;
    try { localStorage.setItem('kt:lib:probe', JSON.stringify({ ids: rein.map(function (r) { return r.k.id; }), n: 0 })); localStorage.setItem('kt:lib', JSON.stringify(L.concat(rein.map(function (r) { return r.k; })))); } catch (e) { gut = false; }
    if (gut) try { renderLib(); if (HV !== 'home') homeView(HV); } catch (e) { gut = false; }
    if (!gut) {   /* wieder ein Fehler: Liste wie vorher, die Einträge bleiben beiseite */
      try { localStorage.setItem('kt:lib', JSON.stringify(L)); localStorage.removeItem('kt:lib:probe'); } catch (e) {}
      rein.forEach(function (r) { bleibt.push(r.roh); }); rein = [];
      try { renderLib(); if (HV !== 'home') homeView(HV); } catch (e) {}
    }
  }
  try { localStorage.setItem('kt:lib:kaputt', JSON.stringify(bleibt)); } catch (e) {}
  return { rein: rein.length, bleibt: bleibt.length, voll: voll };
}
/* Start nach „Wieder aufnehmen“: Kam der letzte Start mit den wieder aufgenommenen Liedern nicht durch (n steht noch auf 1), wandern sie zurück nach kt:lib:kaputt. */
(function libProbe() {
  try {
    var p = readObj('kt:lib:probe'); if (!p || !Array.isArray(p.ids)) return;
    if (!(p.n >= 1)) { p.n = 1; localStorage.setItem('kt:lib:probe', JSON.stringify(p)); return; }
    var L = readArr('kt:lib'), weg = L.filter(function (x) { return x && p.ids.indexOf(x.id) >= 0; });
    if (weg.length) { localStorage.setItem('kt:lib:kaputt', JSON.stringify(readArr('kt:lib:kaputt').concat(weg).slice(-200))); localStorage.setItem('kt:lib', JSON.stringify(L.filter(function (x) { return !x || p.ids.indexOf(x.id) < 0; }))); }
    localStorage.removeItem('kt:lib:probe');
  } catch (e) {}
})();
function libProbeGut() { try { if (localStorage.getItem('kt:lib:probe') != null && (readObj('kt:lib:probe') || {}).n >= 1) localStorage.removeItem('kt:lib:probe'); } catch (e) {} }
/* Zeile unter „Hilfe und Diagnose“. Sie entsteht hier und nicht in index.html: so gibt es sie nur, wenn Lieder beiseiteliegen, und eine ältere Seite braucht nichts davon zu kennen. */
function beiseiteZeile(sagen) {
  var grp = document.querySelector('#sheet .spg[data-pg="diag"] .sgrp'), z = $('rowbeis'), n = libBeiseite().length; if (!grp) return;
  if (!n && !sagen) { if (z) z.remove(); return; }
  if (!z) { z = document.createElement('div'); z.className = 'set'; z.id = 'rowbeis'; z.innerHTML = '<label><span id="beist"></span><small id="beisi"></small></label><button class="mini" id="beisgo">Wieder aufnehmen</button>'; grp.insertBefore(z, grp.firstChild);
    $('beisgo').onclick = function () {
      var r = libWieder();
      beiseiteZeile(r.rein && !r.bleibt ? (r.rein === 1 ? 'Das Lied ist wieder in deiner Liste.' : 'Die ' + r.rein + ' Lieder sind wieder in deiner Liste.') : r.voll ? 'Deine Liste ist voll. Entferne ein Lied und tippe dann nochmal.' : r.rein ? (r.rein === 1 ? 'Ein Lied ist wieder da.' : r.rein + ' Lieder sind wieder da.') + ' Beim Rest hat es nicht geklappt, er bleibt gespeichert.' : 'Das hat nicht geklappt. Es bleibt gespeichert, nichts geht verloren.');
    };
  }
  $('beist').textContent = n === 1 ? '1 Lied wurde beim Start beiseitegelegt' : n > 1 ? n + ' Lieder wurden beim Start beiseitegelegt' : 'Beiseitegelegte Lieder';
  $('beisi').textContent = sagen || 'Etwas daran stimmte nicht. Noten und Sterne sind weiter gespeichert.';
  $('beisgo').style.display = n ? '' : 'none';
}
function libHeil(x) {
  if (!x || typeof x !== 'object' || Array.isArray(x) || typeof x.id !== 'string' || !x.id) return null;
  var zahl = function (q) { return typeof q === 'number' && isFinite(q); };
  if (typeof x.name !== 'string' || !x.name) x.name = x.name == null || x.name === '' ? 'Ohne Namen' : String(x.name).slice(0, 200);
  if (x.file != null && typeof x.file !== 'string') x.file = String(x.file);
  if (x.type != null && typeof x.type !== 'string') x.type = 'video/mp4';
  ['size', 't', 'added', 'got', 'tot', 'diff', 'cur', 'dur', 'pos'].forEach(function (k) { if (x[k] != null && !zahl(x[k])) x[k] = 0; });
  ['secs', 'secT'].forEach(function (k) { if (x[k] == null) return; if (!Array.isArray(x[k])) delete x[k]; else if (!x[k].every(zahl)) x[k] = x[k].map(function (q) { return zahl(q) ? q : 0; }); });
  return x;
}
function libList() { return (OHNEBIB ? libRoh().filter(libSicht) : libLies()).map(libHeil).filter(Boolean); }
/* 22.12.: Beim 31. Stück verschwand bisher das zuerst importierte still, samt Noten und Sternen, auch wenn es jeden Tag geübt wurde; Favoriten fielen aus der Liste.
   Jetzt: 150 Stücke in der Liste (bis 24.12. waren es 60). Ab 30 gespeicherten Videos macht das am längsten nicht geöffnete Platz, seine Noten und Sterne bleiben („Video fehlt“, einmal neu wählen).
   Über 150 fragt die App vor dem Hinzufügen, ob das am längsten nicht geöffnete Stück gehen soll (26.12.). Favoriten und das offene Stück sind immer sicher. */
var LIBMAX = 150, VIDMAX = 30;   /* 24.12.: 60 Stücke hat allein die Sammlung */
function libSave(L) {
  /* 26.12. (F18): die Liste wirft hier kein Stück mehr von selbst hinaus. Ob eines gehen muss, fragt libVollFrage vor dem Hinzufügen */
  var fv = favList(), alt = function (L) { return L.filter(function (x) { return x.id !== S.songId && fv.indexOf(x.id) < 0; }).sort(function (a, b) { return (a.t || 0) - (b.t || 0); }); };
  var mv = L.filter(function (x) { return x.saved && !KTStill(x.file); }), ohne = mv.length > VIDMAX ? alt(mv).slice(0, mv.length - VIDMAX) : [];
  ohne.forEach(function (x) { x.saved = false; });
  var ganz = L;
  if (OHNEBIB) {   /* versteckte Einträge bleiben in der gespeicherten Liste, Neues aus dieser Sitzung bleibt sichtbar */
    var sicht = {}, neu = {}; libList().forEach(function (x) { sicht[x.id] = 1; });
    L.forEach(function (x) { neu[x.id] = 1; if (!sicht[x.id]) OHNEID[x.id] = 1; });
    ganz = L.concat(libRoh().filter(function (x) { return !sicht[x.id] && !neu[x.id]; }));
  }
  if (libNeuAn()) {   /* 27.12. (Runde 6): kt:lib ist noch der unlesbare Text. Die Liste gilt im Arbeitsspeicher, gesichert wird nur mit Rettung (libNeuSichern) */
    LIBNEU = JSON.parse(JSON.stringify(ganz)); clearTimeout(LIBNT);
    if (!libNeuSichern()) { LIBNT = setTimeout(function () { if (!libNeuSichern()) storeFull(); }, 1200); return; }   /* gleich noch einmal: ein Löschen macht direkt danach Platz */
  } else
  try { localStorage.setItem('kt:lib', JSON.stringify(ganz)); } catch (e) { if (!(LIBWEG && LIBWEG.fuer === S.songId)) storeFull(e); return; }   /* erst wenn die Liste sicher steht, wird Platz gemacht. 27.12. (Runde 6): Steht der Tausch mit einem alten Stück noch aus (LIBWEG), macht er gleich Platz, „Speicher voll“ wäre hier falsch */
  ohne.forEach(function (x) { vidPurge(x.id); });
  if (ohne.length) toast('Platz gemacht: Das Video von „' + ohne[0].name + '“ ist weg, Noten und Sterne bleiben.');
}
function vidPurge(id) { libDB().then(function (db) { db.transaction('v', 'readwrite').objectStore('v').delete(id); }).catch(function () {}); }
/* alles, was zu einem Stück gehört: Noten, Fortschritt, Vorschaubild, Bühnenfoto, Farbwelt und das Video selbst */
function libPurge(id) {
  if (!id) return;
  try { var vo = vorLies(); if (vo && vo.id === id) localStorage.removeItem('kt:vor'); localStorage.removeItem('kt:vor:' + id); } catch (e) {}
  /* 26.12. (F44): die Kennung gelöschter Stücke blieb in den Favoriten stehen */
  try { var fv0 = favList(), fv1 = fv0.filter(function (x) { return x !== id; }); if (fv1.length !== fv0.length) localStorage.setItem('kt:fav', JSON.stringify(fv1)); } catch (e) {}
  /* und „zuletzt offen“ zeigte nach einem abgebrochenen Import auf ein Stück, das es nicht mehr gibt */
  try { var lv0 = readObj('kt:lastView'); if (lv0 && lv0.id === id) localStorage.setItem('kt:lastView', JSON.stringify({ home: 1, at: Date.now() })); } catch (e) {}
  try { var ks = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf('kt:') === 0 && k !== 'kt:lib' && k.slice(-id.length - 1) === ':' + id) ks.push(k); } ks.forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
  vidPurge(id);
}
function lekt() { return window.KTLektion ? KTLektion.jetzt() : 0; }   /* 26.12.: Nummer der offenen Lektion, sonst 0 */
function libAdd(file) {
  if (window.KTLektion && KTLektion.von(S.songId)) return;   /* Lektionen sind keine eigenen Stücke: nicht in der Bibliothek, nicht bei den Erfolgen, nicht bei der Gratis-Grenze */
  var id = S.songId, L0 = libList(), L = L0.filter(function (x) { return x.id !== id; });
  var _old = L0.filter(function (x) { return x.id === id; })[0];
  /* 27.12. (Runde 6, W3): Passte der Eintrag beim Öffnen nicht in den Speicher, legte ihn libTausch später neu an, da war der im Import-Dialog vergebene Name
     (S.nameOverride) schon verbraucht. Der Name des offenen Stücks steht aber in der Kopfzeile (SONGNAME) und gilt hier vor dem Dateinamen */
  L.unshift({ id: id, name: S.nameOverride || (_old && _old.name) || (SONGNAME && file === S.file ? SONGNAME : '') || prettyName(file.name), file: file.name, size: file.size, type: file.type || 'video/mp4', t: Date.now(), added: Date.now(), got: 0, tot: 0, saved: false });
  /* 25.12. (Prüfung): Öffnen setzte Sterne, Teile und die Stelle zum Weiterüben in der Liste zurück. Wer dann ohne neuen Stern schloss, sah auf der Startseite 0 Sterne */
  if (_old) ['got', 'tot', 'diff', 'secs', 'cur', 'pos', 'dur', 'secT', 'added'].forEach(function (k) { if (_old[k] != null) L[0][k] = _old[k]; });
  if (KTStill(file.name)) { L[0].saved = true; libSave(L); libWegJetzt(); return; }   /* besteht nur aus Noten, da ist nichts zu speichern */
  /* 26.12. (Prüfung): jedes Öffnen schrieb das ganze Video neu, und solange das lief oder wenn es scheiterte, stand dort „Video fehlt“. Liegt es schon da, bleibt es liegen */
  if (_old && _old.saved) L[0].saved = true;
  libSave(L);
  if (file.size < 600e6) libDB().then(function (db) {
    return new Promise(function (res) { var q = db.transaction('v').objectStore('v').count(id); q.onsuccess = function () { res(q.result > 0); }; q.onerror = function () { res(false); }; }).then(function (da) {
      if (da) return;
      if (L[0].saved) { var L3 = libList(), i3 = L3.filter(function (x) { return x.id === id; })[0]; if (i3) { i3.saved = false; libSave(L3); } }
      return new Promise(function (res, rej) { var tx = db.transaction('v', 'readwrite'); tx.objectStore('v').put(file, id); tx.oncomplete = res; tx.onerror = function () { rej(tx.error); }; tx.onabort = function () { rej(tx.error); }; });
    });
  }).then(function () { var L2 = libList(), it = L2.filter(function (x) { return x.id === id; })[0]; if (it) { it.saved = true; libSave(L2); } }).catch(function (e) {
    if (isQuota(e)) toast('Speicher voll: Das Video wird nicht in der App gespeichert. Die Noten bleiben.', 'Lieder', function () { showHome(); homeView('lib'); });
  });
  /* sehr große Videos bleiben nur so lange, wie die App offen ist (sonst läuft das Handy voll) */
  else BK.later = 'Großes Video: Gespeichert werden nur die Noten. Zum Üben wählst du es beim nächsten Mal nochmal aus.';
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
}
var PRESET_DIFF = { 'fuer-elise': 1, 'praeludium-c': 2 };
/* Balken und Erfolge zählen die Stufe, in der man am weitesten ist: ein Blick in eine andere Stufe nimmt keine Sterne weg */
function besteStufe(it) {
  ['', 's1:', 's2:', 's3:'].forEach(function (k) {
    var p = null, g = 0; try { p = JSON.parse(localStorage.getItem('kt:prog:' + k + it.id) || 'null'); } catch (e) {} if (!p || !p.st || !(p.n > 0)) return;
    Object.keys(p.st).forEach(function (q) { if (q !== 'allB') g += +p.st[q] || 0; }); var t = p.n * STEPS.length * 3; if (g / t > (it.tot ? it.got / it.tot : 0)) { it.got = g; it.tot = t; }
  });
}
function libTouch() {
  var L = libList(), it = L.filter(function (x) { return x.id === S.songId; })[0]; if (!it) return;
  var p = getProg(), got = 0; Object.keys(p.st).forEach(function (k) { if (k !== 'allB') got += p.st[k]; });
  /* Sterne: je Teil und Hand bis zu 3 (vorher wurde nur 3 je Teil gerechnet, dann stand z. B. 18 von 39 statt von 117) */
  var secs = SEC.map(function (s, i) { return STEPS.every(function (hd) { return starsOf(i, hd) >= 2; }) ? 2 : STEPS.some(function (hd) { return starsOf(i, hd) > 0; }) ? 1 : 0; });
  /* 13.12.: Schwierigkeit nach der belebteren Hand und nach Anschlägen (Akkord = 1), vorher zählten alle Töne beider Hände:
     Für Elise hieß in der Liste „Schwer“, auf der Startkarte „Leicht“. Geprüfte Beispiele haben einen festen Wert. */
  var dur = S.notes.length ? S.notes[S.notes.length - 1].e - S.notes[0].s : 0, hits = { L: [], R: [] };
  S.notes.forEach(function (n) { var a = hits[n.h === 'L' ? 'L' : 'R'], t = a[a.length - 1]; if (t == null || n.s - t > 0.04) a.push(n.s); });
  var nps = dur > 0 ? Math.max(hits.L.length, hits.R.length) / dur : 0, pid = String(S.presetRev || '').split(':')[0];
  it.diff = (smVon(S.file && S.file.name).id || stufeLesen(S.songId)) ? S.stufe : PRESET_DIFF[pid] || (window.KTSammlung && KTSammlung.stufen[pid]) || (nps < 2 ? 1 : nps < 4 ? 2 : 3);
  it.t = Date.now(); it.name = songName() || it.name; it.got = got; it.tot = SEC.length * STEPS.length * 3; besteStufe(it); it.secs = secs; it.cur = SEC.length ? firstOpenStep().sec : 0;
  /* 14.12. Startseite „Weiterüben“ (Masterprompt): Stelle, Länge und Teilgrenzen merken. Vorher zeigte die Karte nur den ersten offenen
     Lernschritt („Teil 1 von 4“), auch wenn man bis Teil 3 gespielt hatte, und Play fing vorn an. Nur echte Werte aus der Wiedergabe. */
  var vd = v.duration && isFinite(v.duration) ? v.duration : (S.notes.length ? S.notes[S.notes.length - 1].e : 0), tp = T();
  if (vd > 0 && isFinite(tp)) { it.pos = Math.max(0, Math.min(vd, +tp.toFixed(1))); it.dur = +vd.toFixed(1); it.secT = SEC.map(function (s) { return +s.s.toFixed(1); }); }
  libSave(L);
}
function libOpen(id) {
  var it = libList().filter(function (x) { return x.id === id; })[0];
  if (it && KTStill(it.file)) { KTSammlung.oeffnen(smVon(it.file).id); return; }
  libDB().then(function (db) { return new Promise(function (res, rej) { var r = db.transaction('v').objectStore('v').get(id); r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); })
    .then(function (f) { if (!f) throw new Error('weg'); var file = f instanceof File ? f : new File([f], (it && it.file) || 'video.mp4', { type: (it && it.type) || 'video/mp4' }); openFile(file, true); })
    .catch(function () { toast('Dieses Video ist nicht mehr gespeichert. Bitte neu wählen.'); $('file2').click(); });
}
function libRemove(id) {
  libSave(libList().filter(function (x) { return x.id !== id; }));
  libPurge(id);   /* 12.12.: Noten, Fortschritt, Bilder und Video mit entfernen (vorher blieben Noten und Bilder liegen) */
  renderLib();
  if (UNGES && UNGES === S.songId && id !== UNGES) setTimeout(function () { if (UNGES === S.songId) { STF = 0; saveSong(); } }, 0);   /* 27.12. (Runde 6, W3): jetzt ist Platz für das offene Stück */
}
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
function hexRgb(h) { h = String(h || '#A478FF').replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)].join(','); }
function songGlow(id) { var T = KTT.THEMES[themeKeyFor(id)] || {}; return hexRgb(T.ui || '#A478FF'); }
function libStats() {
  var L = libList(), r = { n: L.length, got: 0, tot: 0, done: 0, parts: 0 };
  L.forEach(function (x) { r.got += x.got || 0; r.tot += x.tot || 0; (x.secs || []).forEach(function (q) { r.parts++; if (q === 2) r.done++; }); });
  /* 26.12. (Fund N6): Sterne aus den Lektionen zählen mit. Vorher stand nach fünf Lektionen überall 0 */
  if (window.KTLektion && KTLektion.sterne) { var ls = KTLektion.sterne(); if (ls.got) { r.got += ls.got; r.tot += ls.tot; } }
  return r;
}
function weekMins() {
  var d = getDays(), now = new Date(), wd = (now.getDay() + 6) % 7, out = [];
  for (var i = 0; i < 7; i++) { var day = new Date(now); day.setDate(now.getDate() - wd + i); out.push(Math.round((d[dayKey(day)] || 0) / 60)); }
  return { m: out, wd: wd };
}
/* Fortschrittskarte: Tagesziel als Ring, Woche, gesammelte Sterne. Serien nur als neutrale Zahl im Fortschritt. */
function weekHTML() {
  var st = streakInfo(), goal = getGoal(), mins = st.today, f = Math.min(1, mins / goal), C = 150.8, W = weekMins(), wk = 0;
  W.m.forEach(function (m) { wk += m; });
  var ring = '<svg class="gring" viewBox="0 0 58 58" role="img" aria-label="Heute ' + mins + ' von ' + goal + ' Minuten"><circle cx="29" cy="29" r="24" class="gb"/><circle cx="29" cy="29" r="24" class="gf" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - f)).toFixed(1) + '" transform="rotate(-90 29 29)"/>' + (f >= 1 ? '<path d="M20 29l6 6 12-13" class="gok"/>' : '<text x="29" y="34" text-anchor="middle">' + mins + '</text>') + '</svg>';
  var week = '<div class="week">' + (KTS.wochentage || ['M', 'D', 'M', 'D', 'F', 'S', 'S']).map(function (lb, i) { return '<span class="wd' + (W.m[i] >= 1 ? ' on' : '') + (i === W.wd ? ' today' : '') + '"><i></i>' + lb + '</span>'; }).join('') + '</div>';
  var ls = libStats(), stars = ls.tot ? '<div class="pc-s"><span>Sterne</span><div class="pb"><i style="width:' + Math.round(ls.got / ls.tot * 100) + '%"></i></div><b>' + ls.got + ' von ' + ls.tot + '</b></div>' : '';
  return ring + '<div class="pc-t"><b>' + (f >= 1 ? 'Tagesziel geschafft' : mins + ' von ' + goal + ' min heute') + '</b><span>' + wk + ' min diese Woche</span></div>' + week + stars;
}
/* 26.12. (F56): „Willkommen“ wie beim ersten Mal stand auch da, wenn schon geübt wurde, solange kein Stück in der Liste war */
function schonDa() { var d = getDays(); return Object.keys(d).some(function (k) { return d[k] >= TAGSEK; }) || readArr('kt:lekt').some(function (x) { return +x > 0; }) ? 1 : 0; }
function greet(n) { return n ? 'Hallo \uD83D\uDC4B' : 'Willkommen \uD83D\uDC4B'; }
/* 6.5.0 Kopf der Startseite nach Referenzbild (Begrüßung, Zeile mit Wert, dünner Balken, runder Ring rechts).
   Inhalte nach Prompt und nur echte Werte: Tagesziel heute statt Level/XP, gesammelte Sterne im Ring statt Avatar. */
function renderHHead() {
  var st = streakInfo(), goal = getGoal(), mins = st.today, f = Math.min(1, mins / goal), ls = libStats();
  var a = $('hsB'), b = $('hsBar'), c = $('hsStars');
  if (a) a.textContent = mins + '\u202F/\u202F' + goal + ' min';
  if (b) b.style.width = Math.max(f > 0 ? 4 : 0, Math.round(f * 100)) + '%';
  if (c) { c.textContent = ls.got || 0; var w = c.parentNode.querySelector('small'); if (!w) { w = document.createElement('small'); c.parentNode.appendChild(w); c.parentNode.classList.add('mw'); } w.textContent = ls.got === 1 ? 'Stern' : 'Sterne'; }   /* 26.12. (Fund N27): die Zahl im Ring hatte kein Wort */
  var r = $('hsRing'); if (r) r.setAttribute('aria-label', (ls.got || 0) + ' Sterne gesammelt, Fortschritt ansehen');
}
function songPct(x) { return x.tot ? Math.round((x.got || 0) / x.tot * 100) : 0; }
function songMeta(x) {
  var p = [];
  if (x.secs && x.secs.length) p.push(x.secs.length + ' Teile');
  /* 14.12.: höchstens zwei Angaben, damit nichts abgeschnitten wird (vorher „2 Teile · Mittel · Vide…“). „Video fehlt“ ist wichtiger als die Schwierigkeit. */
  if (!x.saved) p.push('Video fehlt'); else if (x.diff) p.push(['', 'Leicht', 'Mittel', 'Schwer'][x.diff]);
  if (!x.tot && p.length < 2) p.push('Neu');   /* Fortschritt zeigt der Balken darunter (Referenz: kurze Zeile) */
  return p.join(' · ');
}
function libSorted() { return libList().slice().sort(function (a, b) { return (b.t || 0) - (a.t || 0); }); }
function songRow(x, full) {
  var th = songThumb(x.id), fv = isFav(x.id);
  return '<div class="srow' + (x.saved ? '' : ' miss') + '" data-id="' + encodeURIComponent(x.id) + '" style="--hg:' + songGlow(x.id) + '"><span class="sth"' + (th ? ' style="background-image:url(' + th + ')"' : '') + '></span>' +
    '<div class="stx"><b>' + esc(shortName(x.name)) + '</b><small>' + esc([composerOf(x.name), zusatzOf(x.name), songMeta(x)].filter(Boolean).join(' · ')) + '</small>' + (x.tot ? '<div class="sbar"><i style="width:' + songPct(x) + '%"></i></div>' : '') + '</div>' +
    '<div class="sact"><button class="fav' + (fv ? ' on' : '') + '" aria-label="' + (fv ? 'Favorit entfernen' : 'Als Favorit merken') + '" aria-pressed="' + fv + '">' + ICO.heart + '</button>' + (full ? '<button class="more" aria-label="Mehr zu diesem Stück">' + ICO.more + '</button>' : '') + '<button class="pl" aria-label="' + esc(x.name) + ' öffnen">' + ICO.playc + '</button></div></div>';
}
function bindRows(box) {
  Array.prototype.forEach.call(box.querySelectorAll('.srow'), function (el) {
    var id = decodeURIComponent(el.dataset.id);
    el.onclick = function (e) {
      var b = e.target.closest('button');
      if (b && b.classList.contains('fav')) { e.stopPropagation(); toggleFav(id); renderLib(); return; }
      if (b && b.classList.contains('more')) { e.stopPropagation(); songMenu(id); return; }
      goSong(id);
    };
  });
}
function toggleFav(id) {
  var L = favList(), i = L.indexOf(id);
  if (i >= 0) L.splice(i, 1); else L.unshift(id);
  try { localStorage.setItem('kt:fav', JSON.stringify(L.slice(0, 100))); } catch (e) {}
  updTop();
}
function homeOn(on) {
  var was = document.body.classList.contains('home-on');
  document.body.classList.toggle('home-on', !!on); if (on) { bspClose(); if (window.KTLektion) KTLektion.weg(); hhWeg(); var mvo = document.querySelector('.mikvor'); if (mvo) mvo.remove(); }   /* 26.12.: Hörtest, Hilfekarte und der Schritt vor der Mikrofon-Frage gehören zum Stück, nicht zur Startseite */
  /* 14.12. (Befund Startseite): Hinweise aus der Spielansicht wie „200 Töne aus der geprüften Notenliste“ blieben nach Zurück noch
     3,6 s als Blase über den Karten der Startseite stehen. Beim Wechsel zur Startseite gehen reine Hinweise zu, Meldungen mit Knopf bleiben. */
  if (on && !was) { var tt = $('toast'); if (tt && tt.style.display !== 'none' && !tt.querySelector('button')) { clearTimeout(toastT); tt.style.display = 'none'; } }
}
/* 14.12. Startseite „Weiterüben“: Stand des zuletzt geübten Stücks aus den gespeicherten Werten (libTouch, sonst letzte Ansicht).
   Ohne gespielte Stelle bleibt es bei Lernstand und Sternen, es wird nichts geschätzt. */
function fmtMS(s) { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
function resumeOf(it) {
  var t = it.pos, at = it.t || 0;
  try { var lv = JSON.parse(localStorage.getItem('kt:lastView') || 'null'); if (lv && lv.id === it.id && lv.t > 0 && (lv.at || 0) > at) t = lv.t; } catch (e) {}
  var dur = it.dur || 0, secT = it.secT || [], n = secT.length || (it.secs || []).length;
  if (!(t > 0.5) || !dur) return null;
  if (t >= dur - 1.5) return { t: 0, part: 0, n: n, frac: 1, done: true };
  var p = 0; for (var i = 0; i < secT.length; i++) if (t >= secT[i] - 0.05) p = i;
  return { t: Math.max(0, t - 1), part: p, n: n, frac: Math.min(1, t / dur), done: false };
}
function composerOf(nm) { var sn = shortName(nm); return sn !== nm ? String(nm).split(':')[0] : ''; }
/* Zusatz in Klammern (Op. 9 Nr. 2): steht in der Liste in der Unterzeile, damit sich gleichnamige Stücke unterscheiden */
function zusatzOf(nm) { var m = composerOf(nm) && /\(([^)]*)\)$/.exec(nm); return m ? m[1] : ''; }
function shortName(nm) { var m = /^[^:\d]{2,40}:\s*(.+?)(?:\s*\([^)]*\))?$/.exec(nm || ''); return m ? m[1] : nm; }
function goSong(id) { if (!S.demo && S.songId === id) { $('empty').style.display = 'none'; homeOn(false); awakeSet(true); awakeSync(); applyTheme(true); dirty(); return; } libOpen(id); }
/* 14.12. Startseite A (Marvin 22:59 UTC: „A in noch schöner und ausgefüllter“): unter „Neues Video“ war ein Drittel leer.
   „Letzte 7 Tage“: Minuten je Tag aus kt:days als leuchtende Säulen, nur echte Werte, kein zweites Tagesziel (das steht oben).
   Gleitende 7 Tage statt Kalenderwoche, sonst stünde montags nur ein Tag da. Kein Knopf: Fortschritt hat die untere Leiste.
   „So holst du dir ein Video“ nur, solange es kein eigenes Video gibt (leer oder nur das Beispiel Für Elise). */
function renderHWeek(L) {
  var w = $('hweek'), tp = $('htip');
  if (tp) tp.hidden = L.some(function (x) { return String(x.id).indexOf('Beispiel - Für Elise') !== 0; });
  if (!w) return;
  if (!L.length) { w.hidden = true; w.innerHTML = ''; return; }
  var d = getDays(), now = new Date(), M = [], sum = 0, n = 0, mx = 1, lb = KTS.wochentage ? [KTS.wochentage[6]].concat(KTS.wochentage.slice(0, 6)) : ['S', 'M', 'D', 'M', 'D', 'F', 'S'];
  var C = ['255,138,60', '255,120,110', '236,110,220', '190,110,255', '150,120,255', '100,150,255', '70,175,255'];
  for (var i = 6; i >= 0; i--) { var day = new Date(now); day.setDate(now.getDate() - i); var m = Math.round((d[dayKey(day)] || 0) / 60); M.push({ m: m, l: lb[day.getDay()], td: i === 0 }); sum += m; if (m >= 1) n++; if (m > mx) mx = m; }
  w.innerHTML = '<div class="hw-t"><span>Letzte 7 Tage</span><b>' + sum + '<small>min</small></b><em>an ' + n + ' von 7 Tagen geübt</em></div><div class="hw-d">' +
    M.map(function (x, k) { return '<span' + (x.td ? ' class="td"' : '') + '><i' + (x.m >= 1 ? ' style="--c:' + C[k] + ';height:' + Math.max(10, Math.round(x.m / mx * 52)) + 'px"' : ' class="z"') + '></i>' + x.l + '</span>'; }).join('') + '</div>';
  w.setAttribute('aria-label', 'Letzte 7 Tage: ' + sum + ' Minuten, an ' + n + ' von 7 Tagen geübt');
  w.hidden = false;
}
function renderLib() { renderLibX(); if (window.KTSammlung) KTSammlung.startseite(); if (window.KTLektion) KTLektion.startseite(); bspKarte(); }
function renderLibX() {
  var L = libSorted(), box = $('lib');
  $('streak').innerHTML = weekHTML(); var gr = $('greet'); if (gr) gr.textContent = greet(L.length || schonDa()); renderHHead();
  $('welcome').style.display = L.length ? 'none' : '';
  $('offl').hidden = window.ktNetOff !== true;   /* 6.5.8: nur nach echtem Erreichbarkeitstest (netCheck), nicht nach navigator.onLine */
  $('qprac').style.display = L.length ? '' : 'none'; $('qlib').style.display = L.length ? '' : 'none';
  renderHWeek(L);
  if (!L.length) { box.innerHTML = ''; box.style.display = 'none'; $('recent').innerHTML = ''; renderLibView(); return; }   /* 12.12.: statt Demo-Klavier die Beispielkarte (Für Elise) */
  box.style.display = 'block';
  var it = L[0], open = !S.demo && S.songId === it.id, secs = it.secs || [], cur = it.cur || 0;
  /* 14.12. (Masterprompt Startseite): Für Elise zeigt immer das eigene Kartenbild aus der aktuellen App (große Klaviatur, echte Hände),
     andere Stücke ihr Bühnenbild. Vorher kam bei Für Elise ein kleines Bühnenbild im Thema Glut mit abgeschnittenen Händen. */
  var th = String(it.id).indexOf('Beispiel - Für Elise') === 0 ? 'beispiel/fuer-elise.webp' : (window.KTSammlung && KTSammlung.ausId(it.id) ? thumbOf(it.id) : heroOf(it.id) || thumbOf(it.id) || (GTH.v ? genThumb(it.id, 672, 420) : ''));
  /* 14.12.: Stand = wo man zuletzt war (Teil und Minute), Balken = Stelle im Stück, Play springt dorthin. Ohne gespielte Stelle wie bisher. */
  var rs = resumeOf(it), stars = it.got ? ' · ' + it.got + ' von ' + it.tot + ' Sternen' : '', sub, pct;
  if (rs && rs.done) { sub = 'Einmal ganz gespielt' + stars; pct = 100; }
  else if (rs) { sub = (rs.n ? 'Teil ' + (rs.part + 1) + ' von ' + rs.n + ' · ' : '') + 'bei ' + fmtMS(rs.t + 1) + ' von ' + fmtMS(it.dur); pct = Math.max(2, Math.round(rs.frac * 100)); }
  else { sub = secs.length ? 'Teil ' + (cur + 1) + ' von ' + secs.length + (it.tot ? ', ' + it.got + ' von ' + it.tot + ' Sternen' : '') : (it.tot ? it.got + ' von ' + it.tot + ' Sternen' : 'Noch nicht geübt'); pct = songPct(it); }
  var lab = open ? 'Zurück zum Stück' : rs && !rs.done ? 'Weiterüben bei ' + fmtMS(rs.t + 1) : 'Weiter üben';
  box.innerHTML = '<div class="hero" data-id="' + encodeURIComponent(it.id) + '" style="--hg:' + songGlow(it.id) + '" role="button" tabindex="0" aria-label="' + esc(it.name) + ': ' + esc(lab) + '"><div class="th"' + (th ? ' style="background-image:url(' + th + ')"' : '') + '></div>' +
    '<span class="hpill">' + (open ? 'Gerade geöffnet' : 'Weiter üben') + '</span><div class="hb"><h3>' + esc(shortName(it.name)) + '</h3><p class="hsub">' + esc(sub) + '</p>' +
    '<button class="hplay" aria-label="' + esc(lab) + '">' + ICO.play + '</button><div class="hprog"><i style="width:' + pct + '%"></i></div></div></div>';
  box.querySelector('.hero').onclick = function () { if (rs && !open) RESTORE = { id: it.id, t: rs.t }; goSong(it.id); };
  var rest = L.slice(1, 4);
  $('recent').innerHTML = rest.length ? '<div class="shead"><h4>Deine Stücke</h4>' + (L.length > 4 ? '<button id="recall">Alle ' + L.length + ' anzeigen</button>' : '') + '</div><div class="rrow">' + rest.map(function (x) { return songRow(x, false); }).join('') + '</div>' : '';   /* 14.12.: Hülle .rrow, damit Variante A die Stücke als Kacheln nebeneinander zeigt; ohne A bleibt es eine Liste */
  bindRows($('recent')); var ra = $('recall'); if (ra) ra.onclick = function () { if (window.KTSammlung) KTSammlung.tab('m'); homeSanft('lib'); };
  renderLibView();
}

/* ---------- Beispiel für neue Nutzer (12.12., Verkaufsreife Punkt 6, Marvin hat Variante A gewählt) ----------
   Große Startkarte öffnet Für Elise ohne eigenes Video (gemeinfrei, Ton selbst erzeugt, Tonliste aus songs.js).
   Beim ersten Mal drei kurze Hinweise (Play, Tempo, Hände) und am Ende eine Karte, die zum eigenen Video führt. Jeder Hinweis nur einmal. */
var BSP_FILE = 'Beispiel - Für Elise (Beethoven).m4a', BSP = { busy: false, step: 0, last: null, poll: 0 };
var BSP_STAR_O = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="rgba(255,210,122,.10)" stroke="#FFD27A" stroke-width="1.2" d="M12 2.2l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17l-5.9 3.3 1.3-6.6L2.5 9.1l6.6-.8z"/></svg>';
function bspSeen(k) { try { return localStorage.getItem('kt:bsp:' + k) === '1'; } catch (e) { return true; } }
function bspMark(k) { try { localStorage.setItem('kt:bsp:' + k, '1'); } catch (e) {} }
function bspOn() { return !!S.songId && S.songId.indexOf(BSP_FILE + ':') === 0 && !P.active && !S.demo; }
/* 26.12. (Funde N12, F12): Für Elise öffnet in der Stufe, die zur gewählten Erfahrung passt (Anfänger: Leicht), und die Karte der Startseite nennt genau diese Stufe.
   Vorher stand auf der Karte „Leicht“, geöffnet wurde immer „Schwer“. Wer das Stück schon in seinen Stücken hat, behält seine Stufe (ohne Wahl: Schwer wie bisher).
   merk = Kennung des Stücks: Die erste Wahl wird festgehalten, damit sie beim zweiten Öffnen dieselbe ist. */
function bspStufe(merkId) {
  var e = libList().filter(function (x) { return x.id.indexOf(BSP_FILE + ':') === 0; })[0], g = e ? stufeLesen(e.id) : 0; if (g) return g; if (e) return 3;
  var l = 1; try { l = +localStorage.getItem('kt:level') || 1; } catch (x) {} l = l >= 3 ? 3 : l === 2 ? 2 : 1; if (merkId) stufeMerken(merkId, l); return l;
}
function bspKarte() { var em = document.querySelector('#bsp small em'); if (em && window.KTStufen && KTStufen.NAMEN) em.textContent = KTStufen.NAMEN[bspStufe()] || em.textContent; }
function openBeispiel() {
  if (BSP.busy) return; BSP.busy = true; var card = $('bsp'), vorher = S.file, gen = BK.gen; card.classList.add('ld');
  /* 29.12.: Blieb das Netz mittendrin stehen, war die Karte bis zum Neuladen tot. Jetzt gibt KTNetz nach 25 s Stillstand auf und die Karte ist wieder frei */
  var uhr = setTimeout(function () { if (S.file === vorher && BK.gen === gen) toast('Dein Netz ist langsam. Das Stück lädt noch.'); }, 8000);
  KTNetz.hol('beispiel/fuer-elise.m4a').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.blob(); }).then(function (b) {
    if (S.file !== vorher || BK.gen !== gen) return;   /* inzwischen ein anderes Stück geöffnet oder importiert: nicht dazwischenfunken */
    var f = new File([b], BSP_FILE, { type: 'audio/mp4' });
    S.nameOverride = 'Für Elise'; BSP.step = 0; BSP.own = true; try { openFileGo(f); } finally { BSP.own = false; } bspWatch();
  }).catch(function (e) { if (S.file === vorher && BK.gen === gen) toast(e && e.still ? 'Das Netz antwortet nicht. Versuch es gleich noch einmal.' : 'Für das Beispiel braucht die App einmal kurz Internet.'); }).then(function () { clearTimeout(uhr); BSP.busy = false; card.classList.remove('ld'); });
}
$('bsp').onclick = openBeispiel;
/* warten, bis die Spielansicht mit Noten steht, dann Hinweis 1 */
function bspWatch() {
  clearInterval(BSP.poll); var n = 0;
  BSP.poll = setInterval(function () {
    if (!bspOn() || bspSeen('tipps')) { clearInterval(BSP.poll); return; }
    if (!bspFrei()) return;   /* 17.12. Paket U: solange ein Blatt offen ist, warten (zählt nicht gegen die Frist) */
    if (++n > 240) { clearInterval(BSP.poll); return; }
    if (S.notes.length && v.readyState >= 1 && $('busy').style.display !== 'flex' && !document.body.classList.contains('home-on')) {
      clearInterval(BSP.poll); setTimeout(function () { if (bspOn() && v.paused) bspTip1(); }, 450);
    }
  }, 250);
}
function bspClose() { var t = $('bsptip'); if (t) t.remove(); if (BSP) { BSP.last = null; BSP.pend = null; } }   /* Prüfer 17.12.: wer schließt, verwirft auch den zurückgehaltenen Hinweis (Lied verlassen, Startseite, Zurück) */
/* 17.12. Paket U (Niveau-Tafel: Hinweis „Drück auf Play“ lag über den Einstellungen, wenn man sie öffnete, während das Beispiel lud):
   Hinweise erscheinen nur, wenn kein Blatt und kein Fenster offen ist. Öffnet sich eins, verschwindet der Hinweis und kommt zurück, sobald es zu ist. */
function bspMitten() { return P.active || !!(window.KTExport && KTExport.state.busy); }   /* 22.12.: mitten im Üben, beim Einzählen oder bei der Videoaufnahme stört kein Hinweis (er hielt das Video an und fing die Zurück-Taste ab) */
function bspFrei() {
  if (bspMitten()) return false;
  var ob = $('onb'); if (ob && !ob.hidden) return false;   /* Planer 17.12.: auch nicht über der Einführung („Einführung erneut“) */
  var ids = ['sheet', 'psheet', 'wsheet', 'xsheet'];
  for (var i = 0; i < ids.length; i++) { var e = $(ids[i]); if (e && getComputedStyle(e).display !== 'none') return false; }
  return !document.querySelector('.bsheet:not([hidden]),#cdlg:not([hidden]),.smenu,.micdeny,#bspend');
}
function bspBlatt() {
  if ($('bsptip') && !bspFrei()) { var l = BSP.last; bspClose(); BSP.pend = l; return; }
  if (!$('bsptip') && BSP.pend && bspFrei()) {
    var a = BSP.pend; BSP.pend = null;
    /* Prüfer 17.12.: nur in der Spielansicht wieder zeigen, und nur wenn das Ziel sichtbar ist. Sonst verwerfen, nie von selbst weiterschalten oder abspielen. */
    var o = $('onb'), z = document.querySelector(a[1]);
    if (!bspOn() || bspSeen('tipps') || document.body.classList.contains('home-on') || (o && !o.hidden) || $('busy').style.display === 'flex' || !z || !z.offsetParent) return;
    bspTip.apply(null, a);
  }
}
if (window.MutationObserver) ['sheet', 'psheet', 'wsheet', 'xsheet', 'isheet', 'asheet', 'cdlg', 'onb'].forEach(function (id) {
  var e = $(id); if (e) new MutationObserver(function () { setTimeout(bspBlatt, 0); }).observe(e, { attributes: true, attributeFilter: ['style', 'hidden', 'class'] });
});
/* 26.12. (T41): solange ein Blatt, eine Rückfrage, die Analyse oder die Einführung offen ist, ist der Hintergrund für Tastatur und Vorleser gesperrt.
   Alle diese Ebenen decken den ganzen Bildschirm, für Finger ändert sich nichts. Vorher konnte der Fokus hinter ein offenes Blatt wandern */
function hintergrundSperre() {
  /* gemessen wird, was wirklich zu sehen ist (berechnete Anzeige), nicht nur das Attribut: ein per Stil versteckter Dialog darf nichts sperren */
  var offen = BLAETTER.some(function (b) { return !b.frei && blattSicht(b); });   /* 26.12. (Endprüfung 8): aus der gemeinsamen Liste, jetzt auch Rechtsseite, Ergebnis und Bericht */
  SPERRE.forEach(function (id) { var e = $(id); if (!e) return; if (offen) e.setAttribute('inert', ''); else e.removeAttribute('inert'); });
  return offen;
}
var SPERRE = ['app', 'empty', 'bnav'];
if (window.MutationObserver) {
  /* jedes Blatt der gemeinsamen Liste wird beobachtet, auch eines, das erst später entsteht (Rechtsseite) */
  var sperreSchau = function () { BLAETTER.forEach(function (b) { if (!b.id || b.beob) return; var e = $(b.id); if (!e) return; b.beob = 1; new MutationObserver(hintergrundSperre).observe(e, { attributes: true, attributeFilter: ['style', 'hidden', 'class'] }); }); };
  sperreSchau();
  new MutationObserver(function () { sperreSchau(); hintergrundSperre(); }).observe(document.body, { childList: true });
  /* Sicherheitsnetz: die Seite darf nie gesperrt zurückbleiben. Ist beim nächsten Tipp, Tastendruck oder Zurück noch etwas gesperrt, wird neu gemessen.
     Kostet im Spiel nichts (ein Attribut lesen), solange nichts gesperrt ist */
  var sperreNach = function () { if (SPERRE.some(function (id) { var e = $(id); return e && e.hasAttribute('inert'); })) hintergrundSperre(); };
  ['pointerdown', 'touchstart', 'keydown'].forEach(function (t) { document.addEventListener(t, sperreNach, true); });
  document.addEventListener('visibilitychange', sperreNach); window.addEventListener('pageshow', sperreNach);
}
/* Prüfer 17.12.: Menüs, Mikrofon-Hinweis und Abschluss werden in body eingefügt und entfernt, auch das muss den Hinweis zurückholen */
if (window.MutationObserver) new MutationObserver(function () { if (BSP && BSP.pend) setTimeout(bspBlatt, 0); }).observe(document.body, { childList: true });
/* 26.12. (Fund N35): „Überspringen“ beim ersten Tipp startete das Abspielen, obwohl man nur die Tipps loswerden wollte. Jetzt schließt es nur.
   Hat ein späterer Tipp das laufende Stück angehalten, läuft es danach weiter wie vorher */
function bspSkip() { var lief = BSP.step === 2; bspMark('tipps'); BSP.step = 9; bspClose(); if (lief && bspOn() && v.paused) play(); }
function bspTip(n, sel, above, h, p, btn, go) {
  bspClose();
  if (!bspFrei()) { BSP.pend = Array.prototype.slice.call(arguments); return; }   /* 17.12. Paket U: erst zeigen, wenn das Blatt zu ist */
  BSP.pend = null;
  var el = document.querySelector(sel); if (!el || !el.offsetParent) { go(); return; }
  BSP.last = arguments;
  var r = el.getBoundingClientRect(), P0 = 6, dots = '';
  for (var i = 1; i <= 3; i++) dots += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
  var w = document.createElement('div'); w.id = 'bsptip'; w.className = 'bsp-tip';
  w.innerHTML = '<div class="bsp-spot" style="left:' + (r.left - P0) + 'px;top:' + (r.top - P0) + 'px;width:' + (r.width + 2 * P0) + 'px;height:' + (r.height + 2 * P0) + 'px"></div>' +
    '<div class="bsp-bub" role="dialog" aria-live="polite"><div class="n">' + dots + '&nbsp;' + n + ' von 3</div><h4>' + h + '</h4><p>' + p + '</p><div class="r"><button class="sk" type="button">Überspringen</button><button class="go" type="button">' + btn + '</button></div><i class="bsp-ar ' + (above ? 'dn' : 'up') + '"></i></div>';
  document.body.appendChild(w);
  var b = w.querySelector('.bsp-bub'), bh = b.offsetHeight, ar = w.querySelector('.bsp-ar');
  var top = above ? r.top - P0 - 14 - bh : r.bottom + P0 + 14;
  if (top < 8 || top + bh > innerHeight - 8) {   /* 22.12.: im Querformat ragte die Karte oben aus dem Bild. Kein Platz darüber oder darunter: neben das Ziel */
    var bw = Math.min(380, innerWidth - 32), links = r.left + r.width / 2 > innerWidth / 2;
    b.style.right = 'auto'; b.style.width = Math.min(bw, (links ? r.left : innerWidth - r.right) - P0 - 24) + 'px'; bh = b.offsetHeight;
    b.style.left = (links ? r.left - P0 - 14 - b.offsetWidth : r.right + P0 + 14) + 'px';
    top = clamp(r.top + r.height / 2 - bh / 2, 8, Math.max(8, innerHeight - 8 - bh)); ar.style.display = 'none';
  }
  b.style.top = top + 'px';
  ar.style.left = Math.max(14, Math.min(b.offsetWidth - 30, r.left + r.width / 2 - 16 - 8)) + 'px';
  var next = function (e) { if (e) e.stopPropagation(); bspClose(); go(); };
  w.querySelector('.go').onclick = next; w.onclick = next;
  w.querySelector('.sk').onclick = function (e) { e.stopPropagation(); bspSkip(); };
  b.onclick = function (e) { e.stopPropagation(); };
  try { w.querySelector('.go').focus({ preventScroll: true, focusVisible: false }); } catch (e) {}
}
window.addEventListener('resize', function () { if (BSP.last) bspTip.apply(null, BSP.last); });
function bspTip1() {
  bspTip(1, '#play', true, 'Drück auf Play.', 'Jede Note fällt genau auf ihre Taste. Wenn sie die leuchtende Linie berührt, spielst du sie.', 'Los', function () { BSP.step = 1; play(); });
}
v.addEventListener('timeupdate', function () {
  if (BSP.step !== 1 || bspMitten() || v.paused || v.currentTime < 6 || !bspOn() || bspSeen('tipps')) return;
  BSP.step = 2; v.pause();
  setTimeout(function () {
    /* 26.12. (Fund F14): in der Ansicht mit voller Leiste ist #spdc2 unsichtbar, der Tipp „2 von 3“ fiel dann stillschweigend aus. Jetzt zeigt er auf die Tempo-Zeile, die gerade zu sehen ist */
    var z2 = ['#spdc2', '#speeds', '#spdc'].filter(function (q) { var e = document.querySelector(q); return e && e.offsetParent; })[0] || '#spdc2';
    bspTip(2, z2, true, 'Zu schnell?', z2 === '#speeds' ? 'Tippe hier auf eine kleinere Zahl, dann wird es langsamer. Gerade läuft es mit ' + Math.round((S.speed || 1) * 100) + ' %. Die Noten bleiben genau auf ihren Tasten.' : 'Tippe hier, dann wird es langsamer. Gerade läuft es mit ' + Math.round((S.speed || 1) * 100) + ' %. Die Noten bleiben genau auf ihren Tasten.', 'Weiter', function () {
      bspTip(3, '#focus button[data-f="B"]', false, 'Eine Hand nach der anderen.', 'Übe erst Rechts, dann Links. Wenn beide sitzen, nimm Beide.', 'Verstanden', function () { bspMark('tipps'); BSP.step = 9; if (bspOn()) play(); });
    });
  }, 250);
});
/* am Ende des ersten Durchgangs: Sterne und der Weg zum eigenen Video */
v.addEventListener('ended', function () {
  if (!bspOn() || bspSeen('ende') || bspMitten()) return;
  bspMark('ende'); bspClose();
  var fw = '', a = 11, R = function () { a = (a * 16807) % 2147483647; return a / 2147483647; }, C = ['#FFD36A', '#C49AFF', '#36BFFF', '#FF943C', '#FFFFFF'];
  for (var i = 0; i < 26; i++) fw += '<i style="--x:' + (R() * 100).toFixed(1) + '%;--y:' + (10 + R() * 40).toFixed(1) + '%;--c:' + C[i % 5] + ';--d:' + (R() * 3).toFixed(2) + 's"></i>';
  var d = document.createElement('div'); d.id = 'bspend'; d.className = 'bsp-end'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Geschafft');
  /* 13.12. Marvin wählt Karte A: nach dem Zuhören selbst spielen. Leere Sterne (verdient erst beim Spielen), Hauptknopf startet Teil 1
     rechte Hand im Modus Warten mit Mikrofon. Vorher: drei volle Sterne und „geschafft“ nur fürs Zuschauen, Hauptknopf Dateiauswahl. */
  d.innerHTML = '<div class="fw" aria-hidden="true">' + fw + '</div><div class="bsp-card"><div class="bsp-stars">' + BSP_STAR_O + BSP_STAR_O + BSP_STAR_O + '</div><h3>Jetzt bist du dran!</h3><p>Du hast Für Elise gehört. Jetzt spielst du die rechte Hand, und die App wartet auf jeden richtigen Ton. Jeder Teil bringt bis zu 3 Sterne.</p>' +
    '<button class="key" id="bspself" type="button"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="margin-right:8px"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>Selbst spielen: rechte Hand</button><button class="gh" id="bspown" type="button">Eigenes Video wählen</button></div>';
  document.body.appendChild(d);
  $('bspown').onclick = function () { d.remove(); $('file').click(); };
  $('bspself').onclick = function () { d.remove(); if (!v.paused) v.pause(); pracStart(0, 'R', 'wait'); };
});
/* 26.12. (Fund des Prüfers): Nach einem ganz gehörten Stück blieb das Bild am Ende stehen, ohne nächsten Schritt. Jetzt kommt bei jedem Stück der Sammlung
   und jedem eigenen Video eine Karte mit genau einem Hauptknopf. Nicht nach Übungen (die haben ihr Ergebnis), nicht in der Schleife, nicht bei der Aufnahme,
   nicht in Lektionen, nicht mit offenem Mikrofon. Sie trägt die Kennung der Beispiel-Karte: Zurück-Taste und Startseite schließen sie auf demselben Weg. */
function endKarte() {
  if (S.demo || !S.notes.length || lekt() || M.on || !bspFrei() || document.body.classList.contains('home-on')) return;
  if (S.loopOn && S.A != null) return;
  if (!SEC.length) buildSections();
  var fo = firstOpenStep(), got = 0; SEC.forEach(function (s, i) { STEPS.forEach(function (hd) { got += starsOf(i, hd); }); });
  var nm = shortName(SONGNAME || ''), art = typeof PS === 'object' && PS ? PS.mode : 'wait', zus = art === 'play' ? ' Die App hört zu, während du im Takt mitspielst.' : art === 'watch' ? '' : ' Die App wartet auf jeden richtigen Ton.',   /* 26.12.: der zweite Satz passt zur gewählten Art (vorher stand immer „wartet“, auch bei Mitspielen und Ansehen) */
    txt = fo.sec < 0 ? 'Alle Teile sitzen schon. Spiel es jetzt einmal ganz durch.' : (got ? 'Mach da weiter, wo du aufgehört hast.' : 'Jetzt spielst du es selbst, Teil für Teil.') + zus;
  var d = document.createElement('div'); d.id = 'bspend'; d.className = 'bsp-end endk'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Stück zu Ende');
  d.innerHTML = '<div class="bsp-card"><div class="endk-n"></div><h3>Jetzt bist du dran!</h3><p>' + txt + '</p><button class="key" id="endself" type="button">Jetzt selbst spielen</button><div class="endk-r"><button class="gh" id="endagain" type="button">Nochmal</button><button class="gh" id="endlist" type="button">Zu den Liedern</button></div></div>';
  d.querySelector('.endk-n').textContent = nm ? 'Du hast „' + nm + '“ gehört.' : 'Du hast das Stück gehört.';
  document.body.appendChild(d);
  d.onclick = function (e) { if (e.target === d) d.remove(); };   /* ein Tipp neben die Karte schließt sie */
  $('endself').onclick = function () { d.remove(); openPractice(); };
  $('endagain').onclick = function () { d.remove(); seekDisp(0); play(); };
  $('endlist').onclick = function () { d.remove(); sanft(function () { showHome(); homeView('lib'); }); };
  try { $('endself').focus({ preventScroll: true, focusVisible: false }); } catch (e) {}
}
v.addEventListener('ended', endKarte);
/* ---------- Bibliothek ---------- */
var LV = { f: 'all', q: '', sort: 'recent', grid: false };
try { var _lv = JSON.parse(localStorage.getItem('kt:lv') || 'null'); if (_lv) { LV.sort = _lv.sort || 'recent'; LV.grid = !!_lv.grid; } } catch (e) {}
function saveLV() { try { localStorage.setItem('kt:lv', JSON.stringify({ sort: LV.sort, grid: LV.grid })); } catch (e) {} }
function renderLibView() { renderLibViewX(); if (window.KTSammlung) KTSammlung.lieder(); }
function renderLibViewX() {
  var L = libList(), FV = favList(), q = LV.q.trim().toLowerCase(), box = $('llist');
  var R = L.filter(function (x) {
    if (q && String(x.name).toLowerCase().indexOf(q) < 0) return false;
    var done = x.secs && x.secs.length && x.secs.every(function (s) { return s === 2; });
    if (LV.f === 'fav') return FV.indexOf(x.id) >= 0;
    if (LV.f === 'done') return done;
    if (LV.f === 'work') return !done && (x.got || 0) > 0;
    return true;
  });
  /* 26.12. (F45): nach dem Titel sortieren, der auf der Karte steht („Für Elise“), nicht nach dem vollen Namen („Beethoven: Für Elise“) */
  R.sort(LV.sort === 'name' ? function (a, b) { var en = KTS.titel, x = String(shortName(en ? en(a.name) : a.name)), y = String(shortName(en ? en(b.name) : b.name)), sp = en ? 'en' : 'de'; return x.localeCompare(y, sp) || String(a.name).localeCompare(String(b.name), sp); } : LV.sort === 'prog' ? function (a, b) { return songPct(b) - songPct(a); } : LV.sort === 'added' ? function (a, b) { return (b.added || 0) - (a.added || 0); } : function (a, b) { return (b.t || 0) - (a.t || 0); });
  box.classList.toggle('grid', LV.grid); $('lvGrid').classList.toggle('on', LV.grid); $('lvList').classList.toggle('on', !LV.grid); $('lsort').value = LV.sort;
  Array.prototype.forEach.call(document.querySelectorAll('#lchips button'), function (b) { b.classList.toggle('on', b.dataset.f === LV.f); b.setAttribute('aria-selected', b.dataset.f === LV.f); });
  /* 14.12. (Masterprompt: leere Liste prüfen): leere Liste ist keine Sackgasse mehr. Oben das eingebaute Beispiel Für Elise als echte Zeile
     (gemeinfrei, sofort spielbar), darunter der Weg zum eigenen Video. */
  if (!L.length) { box.innerHTML = '<p class="lsec">Zum Ausprobieren</p><div class="srow lbsp" role="button" tabindex="0" aria-label="Beispiel spielen: Für Elise" style="--hg:' + songGlow('') + '"><span class="sth" style="background-image:url(beispiel/fuer-elise.webp)"></span><div class="stx"><b>Für Elise</b><small>Beethoven · Leicht · eingebaut</small></div><div class="sact"><button class="pl" aria-label="Für Elise spielen">' + ICO.playc + '</button></div></div>' +
    '<div class="lempty"><span class="lglow" aria-hidden="true" style="background-image:url(' + genThumb('Dein erstes Stück', 336, 150) + ')"></span><b>Noch keine eigenen Stücke</b>Importiere ein Video mit fallenden Noten. Es bleibt auf diesem Handy gespeichert.<br><label class="key">' + ICO.plus + 'Neues Video<input type="file" accept="video/*,audio/*" hidden class="lfile"></label></div>';
    box.querySelector('.lbsp').onclick = function () { openBeispiel(); }; box.querySelector('.lbsp').onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBeispiel(); } }; }
  else if (!R.length) box.innerHTML = '<div class="lempty"><b>Nichts gefunden</b>' + (q ? 'Kein Stück passt zu „' + esc(LV.q) + '“.<br><button class="ghost lqclr" type="button">Suche löschen</button>' : LV.f === 'fav' ? 'Tippe bei einem Stück auf das Herz, dann erscheint es hier.' : LV.f === 'done' ? 'Hier landen Stücke, bei denen alle Teile geschafft sind.' : 'Hier landen Stücke, die du angefangen hast.') + '</div>';
  else box.innerHTML = R.map(function (x) { return songRow(x, true); }).join('');
  if (L.length) bindRows(box);
  var qc = box.querySelector('.lqclr'); if (qc) qc.onclick = function () { LV.q = ''; $('lq').value = ''; renderLibView(); };
  var lf = box.querySelector('.lfile'); if (lf) lf.onchange = function (e) { if (e.target.files[0]) openFile(e.target.files[0]); e.target.value = ''; };
}
$('lq').oninput = function () { LV.q = this.value; renderLibView(); };
$('lsort').onchange = function () { LV.sort = this.value; saveLV(); renderLibView(); };
$('lvList').onclick = function () { LV.grid = false; saveLV(); renderLibView(); };
$('lvGrid').onclick = function () { LV.grid = true; saveLV(); renderLibView(); };
Array.prototype.forEach.call(document.querySelectorAll('#lchips button'), function (b) { b.onclick = function () { LV.f = this.dataset.f; renderLibView(); }; });
/* Mehr-Menü eines Stücks (14.12., Masterprompt „Beim jeweiligen Stück“): Kopf mit Vorschaubild, Name, Thema für dieses Lied,
   „Analyse und Aufnahme“ (öffnet die Seite „Dieses Stück“ der Einstellungen, vorher das Stück laden, damit sie auf das richtige Stück wirkt), Löschen.
   Vorher nur Name und Löschen. Analyse-Knöpfe nur, wenn das Stück ein Video oder eine Aufnahme hat (sonst kann nichts neu gerechnet werden). */
function songMenu(id) {
  var it = libList().filter(function (x) { return x.id === id; })[0]; if (!it) return;
  var th = songThumb(id), open = !S.demo && S.songId === id, own = '', au = '', fixed = S.set.theme && S.set.theme !== 'auto';
  try { own = localStorage.getItem('kt:theme:' + id) || ''; au = localStorage.getItem('kt:themeauto:' + id) || ''; } catch (e) {}
  var TH = KTT.THEMES, opts = '<option value="">Automatisch (' + esc((TH[au] || TH[KTT.DEFAULT] || {}).name || '') + ')</option>' + Object.keys(TH).map(function (k) { return '<option value="' + k + '"' + (own === k ? ' selected' : '') + '>' + esc(TH[k].name) + '</option>'; }).join('');
  var el = document.createElement('div'); el.className = 'bsheet smenu';
  el.innerHTML = '<div class="p" role="dialog" aria-modal="true" aria-label="' + esc(it.name) + '"><div class="grab"></div>' +
    '<div class="smhead" style="--hg:' + songGlow(id) + '"><span class="sth"' + (th ? ' style="background-image:url(' + th + ')"' : '') + '></span><div><h3>' + esc(it.name) + '</h3><small>' + esc(songMeta(it)) + (it.tot ? ' · ' + it.got + ' von ' + it.tot + ' Sternen' : '') + '</small></div></div>' +
    '<button class="key so">' + ICO.play + (open ? 'Weiter üben' : 'Öffnen') + '</button>' +
    '<label class="ilab">Name<input type="text" maxlength="80" value="' + esc(it.name) + '"></label>' +
    (fixed ? '' : '<label class="ilab">Thema für dieses Lied<select class="sth2">' + opts + '</select></label>') +   /* bei fest gewähltem Thema in den Einstellungen wirkt die Wahl je Lied nicht */
    (it.saved ? '<button class="ghost sa">' + ICO.sliders + 'Analyse korrigieren</button>' : '<p class="smnote">Das Video liegt nicht mehr in der App. Wähle es noch einmal aus, dann kannst du es neu analysieren und aufnehmen. Noten und Sterne bleiben.</p><button class="ghost sv">' + ICO.plus + 'Video neu wählen</button>') +
    '<button class="ghost dl" style="color:var(--err)">' + ICO.trash + 'Stück löschen</button><button class="ghost cl">Schließen</button></div>';
  document.body.appendChild(el);
  var close = function () { saveName(); if (el.parentNode) el.parentNode.removeChild(el); };
  /* Name wird beim Schließen gespeichert, ein eigener Speichern-Knopf ist nicht mehr nötig */
  var saveName = function () {
    var nm = el.querySelector('input').value.trim(); if (!nm || nm === it.name) return;
    var L = libList(); L.forEach(function (x) { if (x.id === id) x.name = nm; }); libSave(L); it.name = nm;
    if (S.songId === id) setSongName(nm);
    renderLib(); toast('Name gespeichert');
  };
  el.querySelector('input').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); this.blur(); saveName(); } };
  el.onclick = function (e) { if (e.target === el) close(); };
  el.querySelector('.cl').onclick = close;
  el.querySelector('.so').onclick = function () { close(); goSong(id); };
  if (el.querySelector('.sth2')) el.querySelector('.sth2').onchange = function () {
    delete GTH.c[themeKeyFor(id) + '|' + id];
    try { if (this.value) localStorage.setItem('kt:theme:' + id, this.value); else localStorage.removeItem('kt:theme:' + id); } catch (e) {}
    if (S.songId === id) applyTheme(false);
    var t2 = songThumb(id), sh = el.querySelector('.smhead'); sh.style.setProperty('--hg', songGlow(id)); if (t2) sh.querySelector('.sth').style.backgroundImage = 'url(' + t2 + ')';
    renderLib();
  };
  /* 27.12. (Marvin 05:07: „Wieso kann ich aria math nicht neu analysieren lassen?“): Liegt das Video nicht mehr in der App, stand hier nur ein Satz, kein Weg.
     Jetzt wählt man es hier neu aus. Dieselbe Datei findet ihre Noten und Sterne wieder, und die Seite „Dieses Stück“ mit „Neu analysieren“ geht auf (neuWahl) */
  var sv = el.querySelector('.sv');
  if (sv) sv.onclick = function () { close(); NEUWAHL = { id: id, name: it.name, t: Date.now() }; NWKLICK = true; try { $('file2').click(); } finally { NWKLICK = false; } };
  var sa = el.querySelector('.sa');
  if (sa) sa.onclick = function () {
    close();
    var go = function () { if (window.ktSheet && ktSheet.open) ktSheet.open('stueck'); else $('setbtn').click(); };
    if (!S.demo && S.songId === id && S.notes.length) { go(); return; }
    goSong(id); var n = 0;
    (function wait() { if (S.songId === id && S.notes.length && $('busy').style.display !== 'flex') { setTimeout(go, 200); return; } if (++n < 80) setTimeout(wait, 250); })();
  };
  el.querySelector('.dl').onclick = function () { close(); confirmDlg('„' + it.name + '“ löschen?', 'Video, Noten und Sterne werden von diesem Handy entfernt. Das lässt sich nicht rückgängig machen.', 'Löschen', function () { libRemove(id); toast('Stück gelöscht'); }); };
}
/* Die Absicht „für dieses Stück neu wählen“ gilt nur für die Dateiauswahl, die der Knopf selbst öffnet: bricht man sie ab oder öffnet die Auswahl
   danach auf einem anderen Weg (Plus-Knopf, Tipp auf einen Eintrag), ist sie vergessen. Sonst hieße es beim nächsten Import „eine andere Datei als bei …“ */
var NEUWAHL = null, NWKLICK = false;
$('file2').addEventListener('click', function () { if (!NWKLICK) NEUWAHL = null; });
$('file2').addEventListener('cancel', function () { NEUWAHL = null; });
function neuWahl(f) {
  var nw = NEUWAHL; NEUWAHL = null; if (!nw || !f || Date.now() - nw.t > 600000 || midiOn(f)) return;
  if (f.name + ':' + f.size !== nw.id) { toast('Das ist eine andere Datei als bei „' + nw.name + '“. Die App nimmt sie als neues Stück auf.'); return; }
  var n = 0;
  (function wait() { if (S.songId === nw.id && S.notes.length && $('busy').style.display !== 'flex') { setTimeout(function () { if (window.ktSheet && ktSheet.open) ktSheet.open('stueck'); else $('setbtn').click(); }, 300); return; } if (++n < 80) setTimeout(wait, 250); })();
}
function confirmDlg(title, text, yes, fn, no, dritt, fn3) {
  $('cdritt').hidden = !dritt; $('cdritt').textContent = dritt || ''; $('cdritt').onclick = function () { $('cdlg').hidden = true; if (fn3) fn3(); };
  $('ctitle').textContent = title; $('ctext').textContent = text; $('cyes').textContent = yes; $('cno').textContent = no || 'Abbrechen'; $('cdlg').hidden = false; $('cyes').focus();
  $('cyes').onclick = function () { $('cdlg').hidden = true; fn(); };
  $('cno').onclick = function () { $('cdlg').hidden = true; };
}
$('cdlg').onclick = function (e) { if (e.target === this) this.hidden = true; };
/* ---------- Fortschritt ---------- */
function renderProg() { renderProgX(); if (window.KTSammlung) KTSammlung.fortschritt(); }
function renderProgX() {
  var d = getDays(), W = weekMins(), goal = getGoal(), tot = 0, days = 0, wk = 0, mx = goal, best = 0, run = 0, ls = libStats();
  Object.keys(d).sort().forEach(function (k) { tot += d[k]; if (d[k] >= TAGSEK) { days++; } });
  /* längste Serie: nur als neutrale Zahl */
  var ks = Object.keys(d).filter(function (k) { return d[k] >= TAGSEK; }).sort(), prev = null;
  ks.forEach(function (k) { var t = new Date(k + 'T12:00:00').getTime(); run = prev && t - prev < 1.5 * 864e5 ? run + 1 : 1; best = Math.max(best, run); prev = t; });
  W.m.forEach(function (m) { wk += m; if (m > mx) mx = m; });
  var gm = Math.round(tot / 60), h = Math.floor(gm / 60), mi = gm % 60;   /* 26.12. (F26): erst auf Minuten runden, dann teilen. Vorher stand bei 7175 s „1 h 60 min“ */
  var bars = ['M', 'D', 'M', 'D', 'F', 'S', 'S'].map(function (lb, i) { var m = W.m[i]; return '<div class="col' + (m >= goal ? ' on' : '') + (i === W.wd ? ' today' : '') + '"><em>' + (m || '') + '</em><i style="height:' + (m ? Math.max(6, Math.round(m / mx * 70)) : 4) + '%"></i><b>' + lb + '</b></div>'; }).join('');
  /* Runde 15 (Prüfer r20: Karte „Diese Woche“ 210 pt hoch und fast leer): gestrichelte Ziellinie, und solange nichts geübt ist, ein kurzer Hinweis */
  bars += '<div class="wgl" style="bottom:' + (20 + Math.round(goal / mx * 0.7 * 130)) + 'px"><span>Ziel ' + goal + ' min</span></div>' + (wk ? '' : '<p class="wempty">Noch keine Minute diese Woche. Spiel ein Stück, dann wächst hier dein Tag.</p>');
  /* Kacheln wie auf der Startseite: Symbol, Wert, Bezeichnung; Leuchtbalken nur, wo es einen echten Anteil gibt (Sterne, Teile) */
  var sti = function (ic, cl) { return '<i class="sti' + (cl ? ' ' + cl : '') + '" aria-hidden="true">' + ICO[ic] + '</i>'; };
  var stb = function (a, b) { return b ? '<div class="stb" aria-hidden="true"><i style="width:' + Math.round(Math.min(1, a / b) * 100) + '%"></i></div>' : ''; };
  $('pgbody').innerHTML = '<div class="stgrid">' +
    '<div class="stc">' + sti('chart') + '<b>' + wk + ' min</b><span>diese Woche</span></div><div class="stc">' + sti('hourglass') + '<b>' + (h ? h + ' h' + (mi ? ' ' + mi + ' min' : '') : mi + ' min') + '</b><span>insgesamt geübt</span></div>' +
    '<div class="stc">' + sti('star', 'gold') + '<b>' + ls.got + (ls.tot ? ' / ' + ls.tot : '') + '</b><span>Sterne</span>' + stb(ls.got, ls.tot) + '</div><div class="stc">' + sti('target') + '<b>' + ls.done + (ls.parts ? ' / ' + ls.parts : '') + '</b><span>Teile geschafft</span>' + stb(ls.done, ls.parts) + '</div>' +
    '<div class="stc">' + sti('cal') + '<b>' + days + '</b><span>' + (days === 1 ? 'Tag mit Übung' : 'Tage mit Übung') + '</span></div><div class="stc">' + sti('bolt') + '<b>' + best + (best === 1 ? ' Tag' : ' Tage') + '</b><span>längste Serie</span></div></div>' +
    '<div class="gcard pg-week"><h4>' + ICO.chart + 'Diese Woche</h4><div class="wbars">' + bars + '</div></div>' +
    '<div class="gcard pg-goal"><h4>' + ICO.target + 'Tagesziel</h4><div class="wgoal">' + [5, 10, 15, 20, 30].map(function (g) { return '<button data-g="' + g + '"' + (g === goal ? ' class="on"' : '') + '>' + g + ' min</button>'; }).join('') + '</div><p class="wsheet-note">Ein Vorschlag für dich, kein Muss. Die Zeit zählt, während ein Stück läuft oder die App auf deinen Ton wartet.</p></div>';
  Array.prototype.forEach.call(document.querySelectorAll('#pgbody .wgoal button'), function (b) { b.onclick = function () { try { localStorage.setItem('kt:goal', this.dataset.g); } catch (e) {} renderProg(); $('streak').innerHTML = weekHTML(); renderHHead(); }; });   /* 26.12. (F10): der Kopf der Startseite zeigte das alte Ziel bis zum Neuladen */
}
/* ---------- Sammlung und Erfolge (ktsammlung.js) ----------
   sm22: Standard an seit 6.6.39 (Marvins Karte 22.12. 19:09 Berlin). Rückweg S.set.sm22 = false. Für einen Aufruf ?sammlung=1 (an) oder 0 (aus). */
var SM_Q = (/[?&]sammlung=([01])/.exec(location.search) || [])[1];
function smOn() { return SM_Q ? SM_Q === '1' : S.set.sm22 !== false; }
document.documentElement.classList.toggle('kt-sm22', smOn());   /* größere Tippflächen, einheitliche Überschriften, ruhiger Glut-Grund (CSS in ktsammlung.js) */
if (window.KTSammlung) KTSammlung.start({
  an: smOn, bsp: BSP_FILE, ico: ICO, lib: libList, days: getDays, key: dayKey, goal: getGoal, toast: toast, go: function (id) { goSong(id); }, elise: function () { openBeispiel(); }, view: function (x) { homeSanft(x); },
  stand: function () { return (S.songId || '') + '|' + BK.gen + '|' + (document.body.classList.contains('home-on') ? HV : 'spiel'); },
  stufen: stufenBlatt, stufeLesen: stufeLesen, stufeMerken: stufeMerken, offen: function (id) { return !S.demo && S.songId === id; }, stufeSetzen: stufeSetzen, punkte: stufePunkte,
  open: function (f, name) { S.nameOverride = name; BSP.own = true; try { openFileGo(f); } finally { BSP.own = false; } }
});
/* Anfänger laut Einführung und noch kaum Sterne: dann stehen die ersten Lektionen auf der Startseite */
function neuling() { var l = null; try { l = localStorage.getItem('kt:level'); } catch (e) {} return (!l || l === '1') && libList().reduce(function (a, x) { return a + (+x.got || 0); }, 0) <= 10; }
if (window.KTLektion) KTLektion.start({
  an: function () { return S.set.lekt !== false; }, daheim: function () { return document.body.classList.contains('home-on'); }, ohr: function () { return !(midiAn() || MICP.st === 'granted'); }, leer: function () { return !libList().length; }, sammlung: smOn, ico: ICO, neuling: neuling, song: function () { return S.demo ? '' : S.songId; }, oeffnen: function (id) { KTSammlung.oeffnen(id); }, heim: function () { heimSanft(); },
  vorbereiten: function (h) { if (P.active) pracStop(); S.speed = 1; v.playbackRate = 1; syncSpeedUI(); SEC = []; buildSections(); if (S.focus !== h) setFocus(h); updateUI(); },
  leuchten: function (ps) { ZIEL = ps; dirty(); }, anfang: function () { seekDisp(0); updateUI(); }, hoeren: function () { seekDisp(0); play(); },
  ueben: function (h) { pracStart(-1, h, 'wait'); }, stueck: function (id, st) { KTSammlung.oeffnen(id, st); },
  ohnemik: function () { return ohneMik(); }, mikAn: function (h) { merk('kt:ohnemik', null); pracStart(-1, h, 'wait'); },
  /* 26.12. (N4, N5, N24): Lernweg nach den Lektionen */
  liedSterne: function (id) { var f = 'Sammlung - ' + id + '.'; return libList().reduce(function (a, x) { return a + (x.id.indexOf(f) === 0 ? (+x.got || 0) : 0); }, 0); },
  letztes: function () { var L = libSorted(); return L.length ? L[0].id : ''; }, geladen: function () { return !S.demo && S.notes.length > 0 && $('busy').style.display === 'none' && !document.body.classList.contains('home-on'); },
  liedUeben: function () { if (!SEC.length) buildSections(); pracStart(SEC.length ? 0 : -1, 'R', 'wait'); }, stopp: function () { if (P.active) pracStop(); else hideRes(); }, lieder: function () { homeSanft('lib'); }, lied: function (id) { var x = KTSammlung.liste.filter(function (y) { return y.id === id; })[0]; return x ? x.t : ''; },
  leichte: function () { return KTSammlung.liste.filter(function (y) { return y.st === 1 && y.g; }).map(function (y) { return y.id; }); }
});
if (window.KTKoennen) KTKoennen.init({ S: S, P: P, SEC: function () { return SEC; }, lekt: lekt, progKey: progKey, starsOf: starsOf, beatGrid: beatGrid, hitFx: hitFx, pracStart: pracStart, M: M, PS: PS, v: v, T: T, savePS: savePS, dirty: dirty, micShow: micShow });   /* 30.12. */
v.addEventListener('play', function () { if ((lekt() || $('lkarte')) && !P.active) KTLektion.laeuft(); });
v.addEventListener('ended', function () { if (lekt() && !P.active) KTLektion.gehoert(); });
/* ---------- Bereiche der Startseite ---------- */
var HV = 'home';
/* 22.12. (Marvin: „extrem flüssig und smooth“): Bildschirme blenden ineinander statt kurz leer zu sein. Vorher verschwand der alte Inhalt sofort, und der neue kam erst nach und nach.
   Kann der Browser das nicht (vor Chrome 111) oder sind Bewegungen abgeschaltet, wechselt es wie bisher. */
var SANFT = 0;
function sanft(f) {
  var b = document.body.classList, de = document.documentElement;
  if (!document.startViewTransition || b.contains('rm') || document.hidden || b.contains('ui-cover') || /[?&]sanft=0\b/.test(location.search)) { f(); return; }
  var id = ++SANFT, zu = function () { setTimeout(function () { if (id !== SANFT) return;
    ['home', 'lib', 'prog'].forEach(function (k) { $('v-' + k).classList.remove('h-enter'); }); de.classList.remove('vt'); }, 600); };   /* erst h-enter weg, sonst fängt das alte Einblenden mit leerem Bild von vorn an */ de.classList.add('vt');
  try { var t = document.startViewTransition(f); t.ready.catch(function () {}); t.finished.then(zu, zu); } catch (e) { zu(); f(); }
}
var HZIEL = null;   /* gewünschte Ansicht, solange die Überblendung noch nicht gewechselt hat: der letzte Tipp gewinnt */
function homeSanft(v) {
  if (v === 'prac') { homeView(v); return; }
  if (HZIEL) { HZIEL = v; return; }
  if (v === HV) { homeView(v); return; }
  HZIEL = v; sanft(function () { var z = HZIEL; HZIEL = null; homeView(z); });
}
function heimSanft() { if (!v.paused) v.pause(); sanft(showHome); }
function homeView(v) {
  if (v === 'prac') { pracFromHome(); return; }
  HV = v; ['home', 'lib', 'prog'].forEach(function (k) { $('v-' + k).hidden = k !== v; });
  document.body.classList.toggle('hv-lib', v === 'lib'); document.body.classList.toggle('hv-prog', v === 'prog');
  Array.prototype.forEach.call(document.querySelectorAll('#bnav button'), function (b) { b.classList.toggle('on', b.dataset.v === v); b.setAttribute('aria-current', b.dataset.v === v ? 'page' : 'false'); });
  if (v === 'lib') renderLibView(); if (v === 'prog') renderProg();
  var sec = $('v-' + v); sec.classList.remove('h-enter'); void sec.offsetWidth; sec.classList.add('h-enter');
  $('empty').scrollTop = 0;
}
function pracFromHome() {
  if (window.KTLektion && KTLektion.lernt && KTLektion.lernt()) { KTLektion.weiterlernen(); return; }   /* 26.12. (Fund N5): „Üben“ führt zum nächsten offenen Schritt der Lernkarte */
  var L = libSorted(); if (!L.length) { if (neuling() && window.KTLektion && KTLektion.an()) KTLektion.oeffnen(); else openBeispiel(); return; }   /* 13.12.: leere Bibliothek, dann üben mit Für Elise statt Sackgasse */
  var id = L[0].id;
  if (!S.demo && S.songId === id && S.notes.length) { goSong(id); openPractice(); return; }
  goSong(id); var n = 0;
  (function wait() { if (S.songId === id && S.notes.length && $('busy').style.display === 'none') { openPractice(); return; } if (++n < 60) setTimeout(wait, 300); })();
}
Array.prototype.forEach.call(document.querySelectorAll('#bnav button'), function (b) { b.onclick = function () { if (this.dataset.v === 'set') { $('setbtn').click(); return; } homeSanft(this.dataset.v); }; });
$('qlib').onclick = function () { homeSanft('lib'); }; $('qprog').onclick = function () { homeSanft('prog'); }; $('qprac').onclick = function () { homeSanft('prac'); };
$('hprog').onclick = function () { homeSanft('prog'); };
$('streak').onclick = function () { homeSanft('prog'); };
$('hsRing').onclick = $('hsRow').onclick = function () { homeSanft('prog'); };
$('streak').onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); homeSanft('prog'); } };
$('file3').onchange = function (e) { if (e.target.files[0]) openFile(e.target.files[0]); e.target.value = ''; };
function thumbOf(id) { var u = '', sm = window.KTSammlung && KTSammlung.ausId(id); if (sm) return KTSammlung.bild(sm);   /* 22.12.: Stücke der Sammlung haben ein festes Titelbild */ try { u = localStorage.getItem('kt:thumb:' + id) || ''; if (u.length < 2000 && u.indexOf('data:') === 0) u = ''; } catch (e) {} if (!u && id && String(id).indexOf('Beispiel - Für Elise') === 0) u = 'beispiel/fuer-elise.webp'; return u; }   /* 13.12.: Für Elise ist nur Ton, darum vorher schwarzes Vorschaubild */
/* 14.12. (Masterprompt Referenzniveau, Lieder): Stücke ohne Bild aus dem Video (Tonaufnahmen, Video nicht mehr gespeichert, Bild noch nicht fertig)
   zeigten ein schwarzes Kästchen. Referenz C2 „Lieder“: jedes Stück hat ein leuchtendes Vorschaubild in seiner Farbe. Jetzt malt die App eins:
   kleine Bühne im Thema des Stücks, fallende Noten links und rechts in den Handfarben, Trefferlinie, Klaviatur. Immer gleich je Stück (aus dem Namen),
   nur im Speicher (nicht in localStorage). ?th=0 schaltet es zum Vergleich ab. */
var GTH = { c: {}, v: +(((/[?&]th=(\d)/.exec(location.search)) || [])[1] || 1) };
function songThumb(id) { return thumbOf(id) || (GTH.v ? genThumb(id) : ''); }
function genThumb(id, w0, h0) {
  var key = themeKeyFor(id) + '|' + id + '|' + (w0 || 168);
  if (GTH.c[key]) return GTH.c[key];
  try {
    var T = KTT.THEMES[themeKeyFor(id)] || KTT.THEMES[KTT.DEFAULT], W = w0 || 168, H = h0 || 120, c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d'), h = 2166136261; for (var i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); }
    var rnd = function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
    var rgb = function (x, a) { return 'rgba(' + hexRgb(x) + ',' + a + ')'; }, hitY = H * 0.70, kb = H * 0.76;
    /* Grund: Themenfarbe oben schwach, unten fast schwarz, Lichthof über der Trefferlinie */
    var bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, rgb(T.bg, 1)); bg.addColorStop(0.55, '#0B0818'); bg.addColorStop(1, '#05040C'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    /* 14.12. (Referenz Lieder: satte Szenenbilder statt dunkler Noten): farbige Nebel, Gebirgs- bzw. Kristallkamm mit Lichtkante, Lichtausbruch an der Linie */
    g.globalCompositeOperation = 'lighter';
    [[0.18, 0.22, T.L, 0.42], [0.82, 0.18, T.R, 0.42], [0.5, 0.05, T.ui, 0.36]].forEach(function (a) { var cg = g.createRadialGradient(W * a[0], H * a[1], 0, W * a[0], H * a[1], W * 0.55); cg.addColorStop(0, rgb(a[2], a[3])); cg.addColorStop(1, rgb(a[2], 0)); g.fillStyle = cg; g.fillRect(0, 0, W, H); });
    g.globalCompositeOperation = 'source-over';
    var rid = [], px = 0; while (px <= W + 12) { rid.push([px, hitY - H * (0.12 + rnd() * 0.30)]); px += 10 + rnd() * 18; }
    g.beginPath(); g.moveTo(0, hitY); rid.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.lineTo(W, hitY); g.closePath();
    var mg = g.createLinearGradient(0, hitY - H * 0.45, 0, hitY); mg.addColorStop(0, rgb(T.ui, 0.55)); mg.addColorStop(0.35, 'rgba(22,14,44,.92)'); mg.addColorStop(1, 'rgba(8,6,18,.96)'); g.fillStyle = mg; g.fill();
    g.globalCompositeOperation = 'lighter'; g.strokeStyle = rgb(T.ui, 0.75); g.lineWidth = 1; g.shadowColor = rgb(T.ui, 1); g.shadowBlur = 6;
    g.beginPath(); rid.forEach(function (q, k) { if (k) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke(); g.shadowBlur = 0; g.globalCompositeOperation = 'source-over';
    var hz = g.createRadialGradient(W / 2, hitY, 2, W / 2, hitY, W * 0.62); hz.addColorStop(0, rgb(T.ui, 0.55)); hz.addColorStop(1, rgb(T.ui, 0)); g.fillStyle = hz; g.fillRect(0, 0, W, H);
    /* fallende Noten: 7 Spalten, links Farbe L, rechts Farbe R, mit Leuchten */
    g.globalCompositeOperation = 'lighter';
    /* Sternenstaub und zwei Farbschleier (links Farbe L, rechts Farbe R), wie die Lichtstimmung der Referenz-Vorschaubilder */
    for (var st = 0; st < 26; st++) { var sx = rnd() * W, sy = rnd() * hitY * 0.9, sa = 0.25 + rnd() * 0.6; g.fillStyle = 'rgba(255,255,255,' + sa.toFixed(2) + ')'; g.fillRect(sx, sy, rnd() < 0.2 ? 1.6 : 1, rnd() < 0.2 ? 1.6 : 1); }
    [[W * 0.22, T.L], [W * 0.78, T.R]].forEach(function (a) { var sg = g.createRadialGradient(a[0], hitY, 0, a[0], hitY, H * 0.75); sg.addColorStop(0, rgb(a[1], 0.42)); sg.addColorStop(0.5, rgb(a[1], 0.12)); sg.addColorStop(1, rgb(a[1], 0)); g.fillStyle = sg; g.fillRect(0, 0, W, H); });
    var n = 10, kw = W / 14;
    for (var k = 0; k < n; k++) {
      var col = Math.floor(rnd() * 13), x = col * kw + kw * 0.18, left = col < 6, cc = left ? T.L : T.R, len = H * (0.16 + rnd() * 0.34), y1 = hitY - (k < 3 ? 0 : 6 + rnd() * H * 0.36), y0 = y1 - len, w = kw * 0.72;
      g.shadowColor = rgb(cc, 0.95); g.shadowBlur = 9;
      var ng = g.createLinearGradient(0, y0, 0, y1); ng.addColorStop(0, rgb(cc, 0.25)); ng.addColorStop(0.7, rgb(cc, 0.85)); ng.addColorStop(1, rgb('#FFFFFF', 0.95));
      g.fillStyle = ng; var r = Math.min(3, w / 2); g.beginPath(); g.moveTo(x + r, y0); g.arcTo(x + w, y0, x + w, y1, r); g.arcTo(x + w, y1, x, y1, r); g.arcTo(x, y1, x, y0, r); g.arcTo(x, y0, x + w, y0, r); g.fill();
      if (y1 >= hitY - 0.5) { var ray = g.createLinearGradient(0, 0, 0, hitY); ray.addColorStop(0, rgb(cc, 0)); ray.addColorStop(1, rgb(cc, 0.35)); g.shadowBlur = 0; g.fillStyle = ray; g.fillRect(x - w * 0.4, 0, w * 1.8, hitY); var fl = g.createRadialGradient(x + w / 2, hitY, 0, x + w / 2, hitY, 14); fl.addColorStop(0, 'rgba(255,255,255,.9)'); fl.addColorStop(0.3, rgb(cc, 0.6)); fl.addColorStop(1, rgb(cc, 0)); g.shadowBlur = 0; g.fillStyle = fl; g.fillRect(x + w / 2 - 14, hitY - 14, 28, 28); }
    }
    g.shadowBlur = 0;
    /* Trefferlinie */
    var hl = g.createLinearGradient(0, 0, W, 0); hl.addColorStop(0, rgb(T.L, 0.0)); hl.addColorStop(0.2, rgb(T.L, 0.9)); hl.addColorStop(0.5, 'rgba(255,255,255,.95)'); hl.addColorStop(0.8, rgb(T.R, 0.9)); hl.addColorStop(1, rgb(T.R, 0));
    g.fillStyle = hl; g.fillRect(0, hitY - 0.75, W, 1.5);
    var bx0 = W * (0.3 + rnd() * 0.4), bc = rnd() < 0.5 ? T.L : T.R, bu = g.createRadialGradient(bx0, hitY, 0, bx0, hitY, 34); bu.addColorStop(0, 'rgba(255,255,255,.95)'); bu.addColorStop(0.18, rgb(bc, 0.8)); bu.addColorStop(1, rgb(bc, 0)); g.fillStyle = bu; g.fillRect(bx0 - 34, hitY - 34, 68, 68);
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 0.8; for (var ra = 0; ra < 10; ra++) { var an = Math.PI + ra * Math.PI / 9 + (rnd() - 0.5) * 0.2, rl = 14 + rnd() * 22; g.beginPath(); g.moveTo(bx0, hitY); g.lineTo(bx0 + Math.cos(an) * rl, hitY + Math.sin(an) * rl); g.stroke(); }
    g.globalCompositeOperation = 'source-over';
    /* Klaviatur in leichter Draufsicht */
    var kg = g.createLinearGradient(0, kb, 0, H); kg.addColorStop(0, '#E6DFF2'); kg.addColorStop(1, '#5A5272'); g.fillStyle = kg; g.fillRect(0, kb, W, H - kb);
    g.fillStyle = 'rgba(20,14,36,.55)'; for (var q = 1; q < 14; q++) g.fillRect(q * kw - 0.5, kb, 1, H - kb);
    g.fillStyle = '#0D0A18'; [0, 1, 3, 4, 5, 7, 8, 10, 11, 12].forEach(function (q) { g.fillRect((q + 1) * kw - kw * 0.3, kb, kw * 0.6, (H - kb) * 0.6); });
    var sh = g.createLinearGradient(0, kb, 0, kb + 6); sh.addColorStop(0, rgb(T.ui, 0.55)); sh.addColorStop(1, rgb(T.ui, 0)); g.fillStyle = sh; g.fillRect(0, kb, W, 6);
    GTH.c[key] = c.toDataURL('image/webp', 0.86);
    return GTH.c[key];
  } catch (e) { return ''; }
}
/* Vorschaubild: ein Bild aus dem Video, an einer Stelle mit vielen Noten, mit eigenem Video-Element (stört die Wiedergabe nicht) */
function captureThumb(url, id) {
  if (!url || !id || thumbOf(id)) return;
  var tv = document.createElement('video'); tv.muted = true; tv.playsInline = true; tv.preload = 'auto'; tv.src = url;
  /* 22.12.: Tonaufnahmen haben kein Bild (vorher wurde ein schwarzes Kästchen gespeichert, jetzt malt genThumb eins). Dunkle Stellen im Video überspringen:
     bis zu vier Stellen ansehen, die erste helle nehmen, sonst die hellste. Ganz schwarze Bilder (einfarbig = unter 2000 Zeichen, siehe thumbOf) zählen nicht. */
  var at = [0.33, 0.5, 0.2, 0.7], n = 0, best = -1, img = '';
  var seek = function () { tv.currentTime = Math.min(Math.max(1, tv.duration * at[n]), Math.max(0, tv.duration - 0.5)); };
  var ende = function () {
    tv.onseeked = tv.onerror = null; tv.removeAttribute('src'); tv.load();
    if (img.length < 2000) return;
    try { localStorage.setItem('kt:thumb:' + id, img); } catch (e) { return; }
    autoTheme(id, img); if ($('empty').style.display !== 'none') renderLib(); if (S.songId === id) updTop();
  };
  tv.onerror = function () { if (n) ende(); };
  tv.onloadedmetadata = function () { if (!tv.videoWidth || !isFinite(tv.duration)) { tv.removeAttribute('src'); tv.load(); return; } seek(); };
  tv.onseeked = function () {
    try {
      var c = document.createElement('canvas'), w = 320, h = Math.round(w * tv.videoHeight / tv.videoWidth); c.width = w; c.height = Math.min(h, 240);
      var g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(tv, 0, (c.height - h) / 2, w, h);
      var d = g.getImageData(0, 0, w, c.height).data, sum = 0, cnt = 0; for (var i = 0; i < d.length; i += 64) { sum += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; cnt++; }
      if (sum / cnt > best) { best = sum / cnt; img = c.toDataURL('image/jpeg', 0.72); }
    } catch (e) { ende(); return; }
    if (best > 22 || ++n >= at.length) ende(); else seek();
  };
}
function curSecIdx() { var t = T(); for (var i = 0; i < SEC.length; i++) if (t >= SEC[i].s - 0.05 && t < SEC[i].e) return i; return -1; }
function secBar() {
  var b = $('secbar'); if (!b) return;
  if (S.demo || !SEC.length) { b.innerHTML = ''; b.style.display = 'none'; return; }
  var cur = P.active ? P.sec : curSecIdx(), key = SEC.length + ':' + S.stufe + ':' + cur + ':' + PROGV + ':' + (S.songId || '');
  if (b._k === key) return; b._k = key; b.style.display = '';
  b.innerHTML = SEC.map(function (s, i) { var dn = STEPS.every(function (hd) { return starsOf(i, hd) >= 2; }); return '<i class="' + (dn ? 'dn' : '') + (i === cur ? ' cu' : '') + '" data-s="' + i + '" title="Teil ' + (i + 1) + '"></i>'; }).join('');
}
function updateSub() {
  secBar();
  var el = $('fsub'); if (!el) return;
  if (S.demo) { el.textContent = ''; return; }
  if (lekt()) { el.textContent = 'Lektion ' + lekt() + ' von ' + KTLektion.zahl; return; }
  if (P.active) { el.textContent = secName(P.sec) + ', ' + HN[P.hand]; return; }
  var i = curSecIdx();
  if (i < 0 && SEC.length) { var t = T(); i = SEC.length - 1; for (var k = 0; k < SEC.length; k++) if (t < SEC[k].e) { i = k; break; } }   /* Runde 10 (Prüfer r14): vor dem ersten Teil und in Lücken zählt der nächste Teil, nie "5 Teile" */
  el.textContent = SEC.length ? 'Teil ' + (i + 1) + '/' + SEC.length : '';
}
/* 13.12. (Prüfer): offene Blätter und Beispiel-Karten gehören zum alten Stück. Vorher blieb das Üben-Blatt des alten Stücks
   über der Startseite und dem neuen Import liegen, und die Abschlusskarte von Für Elise ließ sich mit Zurück nicht schließen. */
function closeSongLayers() {
  ['psheet', 'sheet', 'wsheet'].forEach(function (i) { var e = $(i); if (e) e.style.display = 'none'; });
  var be = $('bspend'); if (be) be.remove(); if (typeof bspClose === 'function') bspClose(); if (window.KTLektion) KTLektion.weg();
  countInStop();
}
function showHome() {
  closeSongLayers();
  if (P.active) pracStop();   /* 26.12. (Fund F22): „Beenden“ ließ die Übung im Hintergrund aktiv */
  /* 26.12. (F24, F4, F5, F6): beim Heimgehen bleibt nichts vom Stück stehen. Vollbild blieb an (das nächste Stück öffnete ohne Kopfzeile),
     Stufenblatt und Bericht lagen über der Startseite, ein laufender Leistungstest lief im nächsten Stück weiter. */
  if (document.body.classList.contains('fsmode')) { document.body.classList.remove('fsmode'); try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {}); } catch (e) {} }
  var stb = document.querySelector('.stfblatt'); if (stb) stb.remove();
  if (typeof perfTestStop === 'function' && perfTestStop()) toast('Leistungstest beendet');
  ptFlush();   /* F27: geübte Sekunden stehen, bevor die Startseite ihre Zahlen zeichnet */
  if (M.on) micStop(); if (!v.paused) v.pause();
  if (heroSpaet() && HERO.o) heroPack();   /* 26.12. (Runde 2): ohne Anhalten durchgespielt und jetzt verlassen: das Foto für die Startkarte entsteht hier */
  try { if (!S.demo && S.songId && S.notes && S.notes.length) { if (!SEC.length) buildSections(); libTouch(); } } catch (e) {}
  $('empty').style.display = 'block'; homeOn(true); $('empty').scrollTop = 0; $('empty').scrollLeft = 0; renderLib(); if (HV !== 'home') homeView(HV); awakeSet(false); if (window.KTSammlung) KTSammlung.pruefen();
  applyTheme(true, KTT.DEFAULT);   /* Startseite immer im Grundton, das Lied behält sein Thema */
}
/* 26.12. (F50): das kleine Demo-Klavier der leeren Startseite gibt es seit dem 12.12. nicht mehr (dort steht die Beispielkarte). Sein Code suchte
   weiter nach der entfernten Zeichenfläche und ist hier gestrichen. makeDemo bleibt, daraus kommen die Töne der leeren Spielansicht. */
$('homebtn').onclick = heimSanft;
$('secbar').onclick = function (e) { var s = e.target.dataset && e.target.dataset.s; if (s == null || !SEC[+s]) return; if (P.active) pracStop(); seekDisp(SEC[+s].s); updateSub(); };
$('hset').onclick = function () { $('setbtn').click(); };

/* ============ Start ============ */
S.notes = makeDemo(); finishNotes(true);
applySettingsUI(); applyFocusUI(); syncSpeedUI(); updateUI(); renderLib();
requestAnimationFrame(tick);

/* ============ Aussehen, Favoriten, Vollbild, Vorschaubild oben ============ */
function applyLook() { NEON = S.set.look !== 'classic'; document.body.classList.toggle('neon', NEON); dirty(); }
function favList() { return readArr('kt:fav').filter(function (x) { return typeof x === 'string'; }); }
function isFav(id) { return favList().indexOf(id) >= 0; }
function updTop() {
  var fb = $('favbtn'), th = $('fthumb'), has = !S.demo && !!S.songId;
  if (fb) { fb.style.display = has ? '' : 'none'; fb.classList.toggle('on', has && isFav(S.songId)); fb.title = fb.classList.contains('on') ? 'Favorit (antippen zum Entfernen)' : 'Als Favorit merken'; }
  if (th) { var u = has ? songThumb(S.songId) : ''; th.style.backgroundImage = u ? 'url(' + u + ')' : ''; }
}
$('favbtn').onclick = function () {
  var L = favList(), i = L.indexOf(S.songId);
  if (i >= 0) { L.splice(i, 1); toast('Aus den Favoriten entfernt'); } else { L.unshift(S.songId); toast('Als Favorit gemerkt'); }
  try { localStorage.setItem('kt:fav', JSON.stringify(L.slice(0, 100))); } catch (e) {}
  updTop();
};
/* Vollbild: echtes Vollbild, wo der Browser es erlaubt, sonst nur die Bühne groß (Kopf und Leisten ausgeblendet) */
$('fsbtn').onclick = function () {
  var on = !document.body.classList.contains('fsmode');
  document.body.classList.toggle('fsmode', on);
  try {
    if (on && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () {});
    if (!on && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
  } catch (e) {}
  setTimeout(function () { renderTimelineLayer(); dirty(); }, 120);
};
/* 20.12. VP20 Stufe 2: wie im Video füllt die Bühne beim Spielen den Bildschirm. 1,5 s nach dem Start verschwinden Kopf, Leisten und Knöpfe,
   ein Tipp auf die Bühne holt sie zurück, Pause zeigt sie sofort. Nur mit S.set.vp20 >= 2
   26.12. (Funde F2, N3): Der Tipp zählte nur auf der unteren Bildhälfte (#stage), über den fallenden Noten liegt #stage3d. Jetzt zählt jeder Tipp auf
   die Seite, die Bedienung bleibt danach 4 Sekunden und so lange, wie man sie benutzt. Tippen hält nicht an (in den Übungen wäre das falsch),
   dafür bleibt oben rechts ein kleiner Knopf zum Anhalten stehen: vorher lief „Ansehen“ ohne sichtbaren Stopp in Schleife. */
(function () {
  var tm = null;
  function re() { setTimeout(function () { renderTimelineLayer(); dirty(); }, 60); }
  function css() {
    if (document.getElementById('vpcss')) return; var el = document.createElement('style'); el.id = 'vpcss';
    el.textContent = 'body.vpclean .top,body.vpclean #secbar,body.vpclean #focus,body.vpclean #controls{display:none!important}html.kt-klar23 body.vpclean{background:rgb(var(--swT,9,6,20))!important}' +
      '#vppause{display:none;position:absolute;z-index:6;right:10px;top:calc(10px + env(safe-area-inset-top,0px));width:48px;height:48px;padding:0;margin:0;border-radius:50%;place-items:center;color:#fff;background:rgba(14,9,32,.5);border:1px solid rgba(255,255,255,.26);box-shadow:0 2px 10px rgba(0,0,0,.35);-webkit-tap-highlight-color:transparent}#vppause svg{width:20px;height:20px;opacity:.92}body.vpclean #vppause{display:grid}';
    document.head.appendChild(el);   /* erst bei Stufe 2 anlegen: eine feste Regel in index.html verschob schon bei ausgeschaltetem Schalter die Bühne (gemessen 23.000 Pixel Abweichung) */
    var b = document.createElement('button'); b.id = 'vppause'; b.type = 'button'; b.title = 'Pause'; b.setAttribute('aria-label', 'Pause'); b.innerHTML = ICO.pause;
    b.onclick = function () { if (wartet()) { fest = true; if (!v.paused) v.pause(); upd(); } else if (!v.paused) v.pause(); }; $('stagewrap').appendChild(b);
  }
  /* 26.12. (Entscheidung zum Paket): Im Warten hält das Stück bei jedem Ton von selbst an. Dabei kam jedes Mal die ganze Bedienung zurück und verschob die Bühne.
     Jetzt bleibt sie dort weg, bis man tippt (4 Sekunden) oder den kleinen Pause-Knopf nimmt (bleibt, bis es weitergeht). */
  var fest = false, bis = 0;
  function wartet() { return P.active && !P.fin && P.mode === 'wait'; }
  function upd(ms) {
    clearTimeout(tm);
    if (vpLv() >= 2) css();
    var w = wartet(); if (!w) { fest = false; bis = 0; }
    if (!(vpLv() >= 2 && (w ? !fest : !v.paused) && innerHeight > innerWidth)) {   /* Querformat: die Bühne wächst dort nicht mit, also Leisten behalten */ if (document.body.classList.contains('vpclean')) { document.body.classList.remove('vpclean'); re(); } return; }
    var d = ms > 0 ? ms : 1500, jetzt = Date.now(); if (w) { bis = Math.max(bis, jetzt + d); d = bis - jetzt; }   /* ein Halt des Stücks verkürzt die 4 Sekunden nach einem Tipp nicht */
    tm = setTimeout(function () { if (!document.body.classList.contains('vpclean')) { document.body.classList.add('vpclean'); re(); } }, d);
  }
  v.addEventListener('play', function () { fest = false; upd(); }); v.addEventListener('pause', function () { upd(); });
  v.addEventListener('seeked', function () { if (wartet()) { fest = false; upd(); } });   /* der nächste Ton ist dran: es geht weiter */
  /* in der Einfangphase am Dokument: so zählt der Tipp, egal welche Ebene der Bühne ihn bekommt */
  document.addEventListener('pointerdown', function (e) {
    if ((v.paused && !wartet()) || !(vpLv() >= 2)) return;
    if (document.body.classList.contains('vpclean')) { if (e.target && e.target.closest && e.target.closest('#vppause')) return; document.body.classList.remove('vpclean'); re(); upd(4000); }
    else upd(4000);   /* wer gerade Tempo, Hand oder Schleife bedient, dem verschwindet die Leiste nicht unter dem Finger */
  }, true);
  window.__vpupd = upd; window.__vpcss = css;
})();
document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && document.body.classList.contains('fsmode')) { document.body.classList.remove('fsmode'); setTimeout(function () { renderTimelineLayer(); dirty(); }, 120); } });
setInterval(updTop, 1500);
applyLook(); updTop(); applyTheme(true);
/* Installieren am PC (Chrome, Edge) */
var PWA = null;
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); PWA = e; var r = $('rowpwa'); if (r && !window.KTNative && !window.KTDesktop) r.style.display = ''; });
window.addEventListener('appinstalled', function () { PWA = null; var r = $('rowpwa'); if (r) r.style.display = 'none'; });
if ($('pwabtn')) $('pwabtn').onclick = function () { if (PWA) { PWA.prompt(); PWA.userChoice.then(function () { PWA = null; $('rowpwa').style.display = 'none'; }); } };
/* ============ RESONANCE: Einführung ============ */
var ONB = { i: 0, n: 4 };
function onbOpen() {
  if (window.KTStart && KTStart.an()) { homeOn(false); if (typeof bspClose === 'function') bspClose(); KTStart.oeffnen(); return; }   /* 30.12. (start30, ktstart.js): der erste Ton zuerst */
  var o = $('onb'); o.hidden = false; homeOn(false); if (typeof bspClose === 'function') bspClose();   /* Prüfer 17.12.: kein Beispiel-Hinweis über der Einführung */
  var v1 = $('onbv'); try { v1.preload = 'auto'; v1.load(); } catch (e) {}
  var lv = +(localStorage.getItem('kt:level') || 0) || 1;   /* 6.5.0 wie Referenz: Anfänger ist vorausgewählt; wirksam wird es erst mit Jetzt starten oder Erst umschauen */
  Array.prototype.forEach.call(document.querySelectorAll('#onblvl button'), function (b) { b.classList.toggle('on', +b.dataset.l === lv); b.setAttribute('aria-checked', +b.dataset.l === lv); });
  onbGo(0, true);
}
function onbClose() {
  try { localStorage.setItem('kt:onb', '1'); } catch (e) {}
  var v1 = $('onbv'); try { v1.pause(); } catch (e) {}
  $('onb').hidden = true; onbFxOn(-1); if (window.KTStart) KTStart.zu();
  if ($('empty').style.display !== 'none') { homeOn(true); homeView('home'); }
}
var ONBFX = [];
function onbFxOn(i) {
  if (!window.KTScene) return;
  if (!ONBFX.length) Array.prototype.forEach.call(document.querySelectorAll('#onb .onb-p'), function (p, k) { var c = p.querySelector('.onb-fx'); ONBFX[k] = c ? KTScene.fx(c, k) : null; });
  ONBFX.forEach(function (f, k) { if (f) { if (k === i && !$('onb').hidden) f.start(); else f.stop(); } });
}
function onbGo(i, instant) {
  ONB.i = clamp(i, 0, ONB.n - 1); ONB.go = performance.now() + 900;
  var tr = $('onbtrack'); tr.scrollTo({ left: ONB.i * tr.clientWidth, behavior: instant || document.body.classList.contains('rm') ? 'auto' : 'smooth' });
  onbUI();
}
function onbUI() {
  var i = ONB.i, last = i === ONB.n - 1;
  if (window.KTScene) { KTScene.paintAll($('onb')); onbFxOn(i); }
  $('onbn').textContent = (i + 1) + ' / ' + ONB.n;
  $('onb').classList.toggle('last', last); if ($('onbprev')) $('onbprev').style.visibility = i > 0 ? 'visible' : 'hidden';
  Array.prototype.forEach.call($('onbdots').children, function (d, k) { d.classList.toggle('on', k === i); });
  document.querySelector('.onb-btns').hidden = last; $('onbgo').hidden = !last; $('onblater').hidden = !last; $('onbskip').style.visibility = last ? 'hidden' : 'visible';
  onbAnn();
  var v1 = $('onbv'); try { if (i === 0 && !document.body.classList.contains('rm')) { var p = v1.play(); if (p && p.catch) p.catch(function () {}); } else v1.pause(); } catch (e) {}
}
(function () {
  var tr = $('onbtrack'), tm = 0;
  tr.addEventListener('scroll', function () { clearTimeout(tm); tm = setTimeout(sync, 80); }, { passive: true });
  /* 22.12.: stockt das weiche Blättern nach „Weiter“ kurz, galt vorher wieder die alte Seite, und Zurück schloss dann die ganze Einführung. Wischen mit dem Finger zählt sofort. */
  tr.addEventListener('pointerdown', function () { ONB.go = 0; }, { passive: true });
  function sync() {
    var w = (ONB.go || 0) - performance.now(); if (w > 0) { tm = setTimeout(sync, w); return; }
    var i = Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth)); if (i !== ONB.i) { ONB.i = i; onbUI(); }
  }
})();
$('onbnext').onclick = function () { onbGo(ONB.i + 1); };
if ($('onbprev')) $('onbprev').onclick = function () { if (ONB.i > 0) onbGo(ONB.i - 1); };
$('onbback').onclick = function () { onbLevelDefault(); onbClose(); };   /* wie auf den Bildern: links Überspringen, rechts Weiter */
function onbLevelDefault() { var st = null; try { st = localStorage.getItem('kt:level'); } catch (e) {} if (!st) { var b0 = document.querySelector('#onblvl button.on') || document.querySelector('#onblvl button[data-l="1"]'); if (b0) b0.click(); } }
$('onbskip').onclick = function () { onbLevelDefault(); onbClose(); };   /* 13.12.: vorher spielte, wer übersprang, mit 100 % statt der markierten Stufe */ $('onblater').onclick = function () { onbLevelDefault(); onbClose(); };
/* 13.12.: „Jetzt starten“ öffnete die Dateiauswahl. Ein neuer Nutzer hat meist noch kein Video mit fallenden Noten und blieb hängen.
   Jetzt startet es direkt das Beispiel Für Elise mit den drei Hinweisen (Wunsch aus dem Beispielkarten-Paket 12.12.). Eigene Videos gehen danach über „Neues Video“. */
/* 26.12. (Prüfung, Einstieg für Anfänger): Wer „Ich starte neu“ gewählt hat, beginnt mit Lektion 1 statt mitten in Für Elise. */
$('onbgo').onclick = function () { onbLevelDefault(); onbClose(); if (neuling() && window.KTLektion && KTLektion.an()) KTLektion.oeffnen(); else openBeispiel(); };
$('onbagain').onclick = function () { $('sheet').style.display = 'none'; onbOpen(); };
/* Erfahrung wirkt wirklich: Starttempo und Übungsart */
var LEVELS = { 1: { speed: 0.5, mode: 'wait', names: true }, 2: { speed: 0.75, mode: 'wait' }, 3: { speed: 1, mode: 'play' } };
Array.prototype.forEach.call(document.querySelectorAll('#onblvl button'), function (b) {
  b.onclick = function () {
    var l = +this.dataset.l, c = LEVELS[l];
    Array.prototype.forEach.call(document.querySelectorAll('#onblvl button'), function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
    try { localStorage.setItem('kt:level', String(l)); } catch (e) {}
    S.set.speed0 = c.speed; if (c.names) S.set.names = true; PS.mode = c.mode; savePS(); saveSettings(); applySettingsUI();
  };
});
/* Hilfslinien auf Seite 3 (Note, Taste, Finger) im Bild onb/einfuehrung-2.webp.
   Bisher galten Prozentwerte des Kastens: Note 37,6/26, Taste 37,6/40,6, Finger 37,4/52,6, Schilder bei x 45 und y 21/36/51.
   14.12. (Masterprompt Einführung: „Hinweise zeigen direkt auf Note, Taste und Finger, am Bildinhalt verankert“): Die Prozentwerte galten für den Kasten der Szene,
   nicht für das Bild. Wo der Kasten nicht quadratisch ist (Querformat, max-height), lag „Note“ bis 68 px neben der Note. Jetzt stehen die Ziele in Bildpixeln
   (1080 x 1080), werden über object-fit und object-position auf den sichtbaren Ausschnitt umgerechnet und bei jeder Größenänderung neu gesetzt.
   Jedes Schild steht auf Höhe seines Ziels rechts daneben, die Linie läuft waagrecht vom Punkt zum Schild. „Finger“ endet vor der rechten Hand (Bild x 650). */
/* Verlauf der alten Anker: Paket D 12.12. (Prüfer: Einführung 3 bricht den Stil): Bild neu mit Blender-Händen, Kapselnoten und dunkler Klaviatur, das orange G trifft die Linie, der linke Zeigefinger drückt die leuchtende Taste G. Runde 3: Ansicht von oben behalten (Prüfer 68/76 gegen 60/67 für die Ansicht wie Seite 1); Punkt „Taste“ direkt unter der Linie, weit weg von der Mittelfingerkuppe; Punkt „Finger“ knapp über der Kuppe, damit man den Druck sieht. Schilder rechts neben ihrem Ziel, kurze Linien | Runde 28 (Prüfer r34, Zoom selbst geprüft): der Punkt aus Runde 27 lag auf dem Ringfinger, die Kuppe des kleinen Fingers liegt bei 24,0/77,0; zurück auf den alten Anker. Prüfer r33 hatte sich vermessen | Runde 20 (Prüfer r26: „Taste“ lag 20 pt auf der rechten Hand): Plättchen zwischen die Handgelenke, die Linie läuft von oben in seine Mitte | Runde 19: Bild neu (Kristall mit großen Flächen); Prüfer r25: Finger zeigte auf den Mittelfinger, gedrückt sind kleiner Finger (D links) und Daumen (D rechts): Anker jetzt auf der Kuppe des kleinen Fingers | Runde 18 (Prüfer r24: Linie „Finger“ lief durch das Plättchen D): Beschriftung tiefer, die Linie läuft unter dem Plättchen | Runde 16 (Prüfer r21: Plättchen im alten Bild blass, rechte Hand grau): Bild neu aus der Bühne dieser Runde, Taste ist jetzt die leuchtende Taste neben der linken Hand | Runde 8 (Prüfer r12): "Taste" nicht mehr über der rechten Hand | Runde 7: neues Bild aus der heutigen Bühne (Prüfer r11: alte Fäustlingshände, Taste leuchtete ohne Finger) | Runde 6: "Taste" höher, unter dem Fußverlauf wirkte es grau (Prüfer r9). Runde 5: Linien kreuzen sich nicht mehr, Finger zeigt auf die Kuppe (Prüfer r8) */
var ONBA = { t1: [406, 281], t2: [406, 442], t3: [417, 565] }, ONBA_RH = 650;   /* Mitte des orangen G, leuchtende Taste G unter der Linie, Kuppe des linken Zeigefingers (Zoom 14.12.) */
function onbAnn() {
  var sc = document.querySelector('#onb .onb-map'), svg = $('onbann'), img = sc && sc.querySelector('img');
  if (!sc || !svg || !img || $('onb').hidden) return;
  var W = sc.clientWidth, H = sc.clientHeight; if (!W || !H) return;
  var nw = img.naturalWidth || 1080, nh = img.naturalHeight || 1080, cs = getComputedStyle(img), bw = img.offsetWidth, bh = img.offsetHeight;
  var fit = cs.objectFit, kx = bw / nw, ky = bh / nh;
  if (fit === 'contain' || fit === 'scale-down') kx = ky = Math.min(kx, ky); else if (fit === 'cover') kx = ky = Math.max(kx, ky); else if (fit === 'none') kx = ky = 1;
  var op = (cs.objectPosition || '50% 50%').split(' '), pos = function (v, free) { return /%$/.test(v) ? free * parseFloat(v) / 100 : (parseFloat(v) || 0); };
  var ox = img.offsetLeft + pos(op[0], bw - nw * kx), oy = img.offsetTop + pos(op[1] || '50%', bh - nh * ky);
  var P = function (a) { return [ox + a[0] * kx, oy + a[1] * ky]; }, rh = P([ONBA_RH, 0])[0], gap = Math.max(12, Math.min(22, W * 0.055)), out = '', lastB = -1e9;
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  ['t1', 't2', 't3'].forEach(function (k) {
    var el = sc.querySelector('.tag.' + k); if (!el) return;
    var a = P(ONBA[k]), tw = el.offsetWidth, th = el.offsetHeight, x = a[0] + gap, y = a[1] - th / 2 - (W < 360 ? { t1: 6, t2: 8, t3: th * 0.62 }[k] : 0);   /* 14.12. (blinde Prüfer 320 x 568: „Finger“ lag auf dem Mittelfinger): auf schmalen Handys Schilder etwas höher, Linie schräg zum Punkt */
    if (k === 't3' && x + tw > rh - 4) x = Math.max(a[0] + 8, rh - 4 - tw);   /* nicht auf die rechte Hand */
    if (x + tw > W - 4) x = W - 4 - tw;
    if (y < lastB + 4) y = lastB + 4;   /* Schilder überlappen sich nie */
    lastB = y + th;
    el.style.left = Math.round(x) + 'px'; el.style.top = Math.round(y) + 'px';
    var ty = Math.min(Math.max(a[1], y + 6), y + th - 6);
    out += '<line x1="' + (a[0] + 3).toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + ty.toFixed(1) + '" stroke="rgba(255,255,255,.9)" stroke-width="1.2"/>' +
      '<circle cx="' + a[0].toFixed(1) + '" cy="' + a[1].toFixed(1) + '" r="2.6" fill="#fff" stroke="rgba(20,10,40,.55)" stroke-width="1"/>';   /* Paket D: kleine Punkte, damit die Fingerkuppe sichtbar bleibt */
  });
  svg.innerHTML = out;
}
(function () {
  var img = document.querySelector('#onb .onb-map img'); if (img) img.addEventListener('load', onbAnn);
  var tm = 0; window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(function () { if ($('onb').hidden) return; var tr = $('onbtrack'); tr.scrollTo({ left: ONB.i * tr.clientWidth, behavior: 'auto' }); onbAnn(); }, 60); });   /* 14.12.: Drehen oder Fenstergröße: Seite bleibt, Hinweise neu verankern */
  if (window.ResizeObserver) { var sc = document.querySelector('#onb .onb-map'); if (sc) new ResizeObserver(function () { onbAnn(); }).observe(sc); }
})();

/* ============ Import: Vorschau vor der Analyse ============ */
var IMP = { f: null, url: null };
function songCached(f) { try { return !!localStorage.getItem('kt:song:v7:' + f.name + ':' + f.size); } catch (e) { return false; } }
function showImport(f) {
  if (!f.size) { toast('Diese Datei ist leer. Wähle eine andere.'); return; }   /* 13.12. */
  IMP.f = f; if (IMP.url) URL.revokeObjectURL(IMP.url); IMP.url = URL.createObjectURL(f);
  var iv = $('iv'); iv.src = IMP.url; $('idur').textContent = '';
  iv.onloadedmetadata = function () { if (IMP.f === f && isVideoFile(f) && !iv.videoWidth && isFinite(iv.duration) && iv.duration > 0) { f.ktNurTon = true; texte(); }   /* 26.12. (F28): .webm oder .mp4 nur mit Ton hieß „Video“ */
    if (IMP.f === f && !isVideoFile(f)) ivWelle(f, iv.duration); $('idur').textContent = isFinite(iv.duration) ? fmt(iv.duration, 0) : ''; try { iv.currentTime = Math.min(iv.duration * 0.33, Math.max(0, iv.duration - 0.5)); } catch (e) {} };
  IMP.midi = null; IMP.ruf = 0; IMP.handNeu = false; $('igo').disabled = false; $('ihand').hidden = $('ihandl').hidden = true;
  $('iname').value = prettyName(f.name);
  if (midiOn(f)) { midiBlatt(f); return; }
  igoText('Analyse starten');
  function texte() {
    var ton = !isVideoFile(f); $('isheet').classList.toggle('ton', ton);
    $('ititle').textContent = ton ? 'Tonaufnahme importieren' : 'Video importieren';
    $('ihint').textContent = ton ? 'Am besten klappt reines Klavier ohne andere Instrumente und ohne Gesang. Hände und Finger sind geschätzt.' : 'Am besten klappen Videos mit fallenden Noten. Andere Videos gehen auch: Dann hört die App nur zu, Hände und Finger sind geschätzt.';
    if (ton) ivWelle(f, 0);
    $('imeta').textContent = (f.size < 1048576 ? Math.max(1, Math.round(f.size / 1024)) + ' KB' : (f.size / 1048576).toFixed(f.size > 1e8 ? 0 : 1).replace('.', ',') + ' MB') + (isVideoFile(f) ? ', Video' : ', Tonaufnahme');   /* 13.12.: kleine Dateien zeigten „0,0 MB“ */
  }
  texte();
  $('isheet').hidden = false; setTimeout(function () { try { $('igo').focus({ focusVisible: false }); } catch (e) { $('igo').focus(); } }, 50);   /* Runde 6 (Prüfer): kein Fokusrahmen als doppelter Rand */
}
function igoText(t) { var b = $('igo'); [].slice.call(b.childNodes).forEach(function (n) { if (n.nodeType === 3) b.removeChild(n); }); b.appendChild(document.createTextNode(t)); }   /* alle Textstücke: Auf Englisch steht beim Start auch eins vor dem Zeichen */
/* 28.12.: Import-Blatt für eine Noten-Datei: Vorschau der Noten statt Bild, kein Hinweis auf Erkennung */
function midiBlatt(f) {
  $('isheet').classList.add('ton'); $('iv').removeAttribute('src'); $('ititle').textContent = 'Noten-Datei (MIDI) importieren'; $('imeta').textContent = ''; $('ihint').textContent = 'Datei wird gelesen …'; igoText('Stück laden'); $('igo').disabled = true;
  $('iwelle').getContext('2d').clearRect(0, 0, $('iwelle').width, $('iwelle').height); $('isheet').hidden = false;
  var l = new FileReader(); l.onerror = function () { nein(); };
  function nein(e) { if (IMP.f === f) $('ihint').textContent = (e && e.klar) || 'Die Datei lässt sich nicht lesen. Versuch es mit einer anderen.'; }
  l.onload = function () {
    if (IMP.f !== f) return; var M; try { M = KTMidiDatei.lies(l.result); } catch (e) { nein(e); return; }
    IMP.midi = M; $('idur').textContent = fmt(M.dauer, 0); $('ihand').hidden = $('ihandl').hidden = !M.moeglich; midiZeigen();
    var alt = libList().filter(function (x) { return x.id === midiKennung(f).id; })[0]; if (alt) $('iname').value = alt.name;   /* schon da: der eigene Name bleibt stehen */
    $('igo').disabled = false; try { $('igo').focus({ focusVisible: false }); } catch (e2) {}
  };
  l.readAsArrayBuffer(f);
}
/* Name und Größe der Aufnahme stehen fest, bevor sie erzeugt ist */
function midiKennung(f) { var n = KTMidiDatei.wavName(f.name), g = KTMidiDatei.groesse(IMP.midi); return { name: n, size: g, type: 'audio/wav', id: n + ':' + g }; }
function midiZeigen() {
  var M = IMP.midi, css = getComputedStyle(document.body), n = M.noten.length, z = { L: 0, R: 0 }, h = $('ihint'), W = M.wahl; M.noten.forEach(function (x) { if (x.h) z[x.h]++; });
  KTMidiDatei.malen($('iwelle'), M, css.getPropertyValue('--left').trim() || '#FFA04C', css.getPropertyValue('--right').trim() || '#5DB9FF');
  $('imeta').textContent = n === 1 ? '1 Ton' : n + ' Töne' + (z.L + z.R ? ', links ' + z.L + ', rechts ' + z.R : '');
  $('ihand').querySelectorAll('button').forEach(function (b) { var an = b.dataset.w === W; b.classList.toggle('on', an); b.setAttribute('aria-checked', an ? 'true' : 'false'); });
  var T = ['Die Töne stehen genau in der Datei.', W === 'tausch' ? 'Links und rechts sind vertauscht.' : W === 'datei' ? (M.name ? 'Die Hände auch.' : 'Die Hände kommen aus ihren zwei Spuren.') : M.moeglich ? 'Die Hände schätzt die App, du kannst auch die Spuren der Datei nehmen.' : 'Welche Hand spielt, steht nicht drin, das schätzt die App.'];
  if (W !== 'schaetzen' && M.offen) T.push(M.offen === 1 ? 'Bei 1 Ton fehlt die Hand, die schätzt die App.' : 'Bei ' + M.offen + ' Tönen fehlt die Hand, die schätzt die App.');
  if (M.weg) T.push(M.weg === 1 ? '1 anderes Instrument ist weggelassen.' : M.weg + ' andere Instrumente sind weggelassen.');
  h.textContent = ''; T.forEach(function (t, i) { if (i) h.appendChild(document.createTextNode(' ')); var s = document.createElement('span'); s.textContent = t; h.appendChild(s); });
}
if ($('ihand')) $('ihand').onclick = function (e) { var b = e.target.closest('button'); if (!b || !IMP.midi || $('igo').disabled) return; KTMidiDatei.stelle(IMP.midi, b.dataset.w); IMP.handNeu = true; midiZeigen(); };
function midiLos(f) {
  var k = midiKennung(f), nochmal = function () { if (IMP.f === f && IMP.midi) midiLos(f); };
  if (!songCached(k) && aboSperre(k, false)) { ABO.f = f; return; }   /* nach dem Kauf geht es mit der Noten-Datei weiter */
  if (libVollFrage(k, nochmal)) return;
  var ruf = ++IMP.ruf, da = function () { return IMP.f === f && IMP.ruf === ruf && !$('isheet').hidden; }; $('igo').disabled = true; igoText('Klavierklang wird erzeugt …');
  KTMidiDatei.aufnehmen(IMP.midi, f.name, function (p) { if (da()) igoText('Klavierklang wird erzeugt … ' + Math.round(p * 100) + ' %'); }, da).then(function (w) {
    if (!da()) return; var nm = $('iname').value.trim(); w.ktFrisch = IMP.handNeu; closeImport(); IMP.f = null; IMP.midi = null; S.nameOverride = nm || null; openFileGo(w);
  }).catch(function (e) { if (!da()) return; $('igo').disabled = false; igoText('Nochmal versuchen'); $('ihint').textContent = (e && e.klar) || 'Der Klavierklang ließ sich auf diesem Gerät nicht erzeugen.'; });
}
if (midiDateiAn()) { ['file', 'file2'].forEach(function (i) { $(i).accept += ',.mid,.midi,.kar,.rmi'; }); var qs = document.querySelector('#addbig .qs1'); if (qs) qs.textContent = 'Video, Ton oder Noten-Datei (MIDI)'; }
/* 24.12.: Tonaufnahme statt schwarzem Videofeld: echter Pegelverlauf der Datei, bis er fertig ist eine ruhige Linie */
function ivWelle(f, dauer) {
  var c = $('iwelle'), g = c.getContext('2d'), n = 56, W = c.width, H = c.height;
  function malen(v) {
    g.clearRect(0, 0, W, H);
    var b = W / n, gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#59C8FF'); gr.addColorStop(1, '#D77BFF'); g.fillStyle = gr;
    for (var i = 0; i < n; i++) { var h = Math.max(6, (v ? v[i] : 0) * H * 0.86), x = i * b + b * 0.24, w = b * 0.52; g.beginPath(); if (g.roundRect) g.roundRect(x, (H - h) / 2, w, h, w / 2); else g.rect(x, (H - h) / 2, w, h); g.fill(); }
  }
  malen(null);
  var OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!OC || !dauer || dauer > 300 || f.size > 15e6) return;   /* lange Dateien nicht extra entschlüsseln (Speicher) */
  (f.arrayBuffer ? f.arrayBuffer() : new Promise(function (ok, nein) { var l = new FileReader(); l.onload = function () { ok(l.result); }; l.onerror = nein; l.readAsArrayBuffer(f); })).then(function (ab) { return new OC(1, 1, 8000).decodeAudioData(ab); }).then(function (buf) {
    if (IMP.f !== f) return;
    var d = buf.getChannelData(0), s = d.length / n, v = [], mx = 1e-6;
    for (var i = 0; i < n; i++) { var q = 0, m = 0; for (var k = Math.floor(i * s); k < (i + 1) * s; k += 4) { q += d[k] * d[k]; m++; } v[i] = Math.sqrt(q / Math.max(1, m)); if (v[i] > mx) mx = v[i]; }
    malen(v.map(function (x) { return Math.pow(x / mx, 0.8); }));
  }).catch(function () {});
}
function closeImport() { $('isheet').hidden = true; var iv = $('iv'); iv.removeAttribute('src'); try { iv.load(); } catch (e) {} if (IMP.url) { URL.revokeObjectURL(IMP.url); IMP.url = null; } }
$('igo').onclick = function () { if (IMP.midi && IMP.f) { midiLos(IMP.f); return; } var f = IMP.f, nm = $('iname').value.trim(); closeImport(); if (f) { S.nameOverride = nm || null; openFileGo(f); } };
$('ino').onclick = function () { closeImport(); IMP.f = null; LIBWEG = null; };
$('isheet').onclick = function (e) { if (e.target === this) { closeImport(); IMP.f = null; LIBWEG = null; } };

/* ============ Abo (13.12. vorbereitet, 26.12. fertig gemacht) ============
   SCHALTER AUS, bis Marvin Ja sagt. Solange ABO.an false ist, ändert sich für niemanden etwas.
   Fest (17.12. und 21.12.): nur Android über Google Play Billing, 7,99 € im Monat oder 49,99 € im Jahr, 7 Tage gratis nur beim Jahresabo,
   2 eigene Videos dauerhaft gratis, Sammlung und Lektionen immer gratis. Die Android-Hülle (ab 1.2) bringt die Brücke KTNative.abo*.
   Vorschau ohne Kauf: Adresse mit ?abo=vorschau öffnen (zweite Form der Kaufseite: zusätzlich &aboform=b).

   ABO.zaehlung, die EINE Stelle für die Zählweise der Gratis-Grenze (Entscheidung des Inhabers):
     'plaetze'  wie bisher: es zählen die eigenen Videos, die gerade in der Bibliothek stehen. Wer eines löscht, hat wieder einen Platz frei.
     'importe'  es zählt jedes eigene Video, das je importiert wurde. Löschen macht keinen Platz frei. Dasselbe Video nochmal zählt nicht doppelt.
   Wer auf 'importe' stellt, passt in ktrecht-de.js und ktrecht-en.js die Abschnitte 3.1 und 5 der Nutzungsbedingungen an.
   ABO.form: Aussehen der Preise, 'a' zwei Karten nebeneinander, 'b' zwei Zeilen untereinander. */
var ABO = { an: false, frei: 2, zaehlung: 'plaetze', form: 'a', produkt: 'kt_premium',
  preis: { monat: '7,99 €', jahr: '49,99 €', monatZahl: 7.99, jahrZahl: 49.99, probeTage: 7 },   /* geplante Preise für Browser und Vorschau. In der Android-App gilt nur, was Google Play meldet */
  st: null, plan: 'jahr', f: null, fd: false, kauf: 0, rest: 0,
  vorschau: /[?&]abo=vorschau\b/.test(location.search) };
if (ABO.vorschau && /[?&]aboform=b\b/.test(location.search)) ABO.form = 'b';
/* Alle Texte rund ums Abo an einer Stelle, ganze Sätze. {n} {m} {t} {p} {q} {x} {v} werden eingesetzt */
var ABO_T = {
  titel: 'Mehr eigene Videos',
  subVoll: 'Deine {m} Gratis-Videos sind belegt. Mit Premium importierst du weitere.',
  subVollImp: 'Deine {m} Gratis-Videos sind aufgebraucht. Mit Premium importierst du weitere.',
  subEnde: 'Dein Premium ist beendet. Deine Stücke bleiben. Für weitere eigene Videos brauchst du wieder Premium.',
  subFrei: 'Mit Premium importierst du mehr als {m} eigene Videos.',
  freiVid: '{m} eigene Videos',
  max: 'Bis deine Bibliothek voll ist: {x} Stücke, davon {v} mit Video',
  spart: 'Spart {n} %',
  jahrProbe: '{t} Tage gratis testen', jahrOhne: 'jährlich im Voraus', monatOhne: 'ohne Testtage',
  umgerechnet: 'entspricht {q} im Monat',
  preisLaedt: 'Preis wird geladen', preisFehlt: 'Preis gerade nicht abrufbar',
  knopfProbe: '{t} Tage gratis testen', knopfKauf: 'Kostenpflichtig abonnieren', knopfLaden: 'Preise neu laden', knopfBrowser: 'In der Android-App holen',
  feinJahrProbe: '{t} Tage gratis, danach {p} pro Jahr. Das Abo verlängert sich jedes Jahr automatisch, bis du kündigst. Kündigen kannst du jederzeit in Google Play. Kündigst du in den Testtagen, zahlst du nichts.',
  feinJahr: '{p} pro Jahr. Das Abo verlängert sich jedes Jahr automatisch, bis du kündigst. Kündigen kannst du jederzeit in Google Play.',
  feinMonat: '{p} pro Monat, ohne Testtage. Das Abo verlängert sich jeden Monat automatisch, bis du kündigst. Kündigen kannst du jederzeit in Google Play.',
  feinFehlt: 'Google Play antwortet gerade nicht. Prüf deine Internetverbindung und tippe auf „Preise neu laden“.',
  feinLaedt: 'Die Preise kommen von Google Play. Dafür braucht die App kurz Internet.',
  feinBrowser: 'Premium gibt es nur in der Android-App aus Google Play. Dort siehst du den Preis, der für dich gilt, bevor du etwas kaufst.',
  vorschau: 'Vorschau: Hier öffnet sich später der Kauf in Google Play.',
  nurApp: 'Premium gibt es in der Android-App aus Google Play.',
  appAlt: 'Bitte aktualisiere zuerst die App in Google Play.',
  laedt: 'Preise werden geladen …',
  keinNetz: 'Google Play antwortet gerade nicht. Prüf deine Internetverbindung und versuch es nochmal.',
  abbruch: 'Kauf abgebrochen. Es wurde nichts abgebucht.',
  aktiv: 'Premium ist aktiv. Viel Spaß beim Üben!',
  restLaeuft: 'Käufe werden geprüft …',
  restJa: 'Premium ist wieder aktiv.',
  restNein: 'Für dein Google-Konto gibt es kein laufendes Abo.',
  wartet: 'Deine Zahlung ist noch nicht abgeschlossen. Premium startet, sobald Google Play sie bestätigt.',
  zeileAktiv: 'Premium ist aktiv. Verwalten und kündigen kannst du in Google Play.',
  zeileGratis: 'Gratis: {m} eigene Videos, Sammlung und Lektionen immer',
  zeileEnde: 'Premium ist beendet. Deine Stücke bleiben. Gratis: {m} eigene Videos, Sammlung und Lektionen immer',
  zeileWartet: 'Deine Zahlung ist noch offen. Premium startet, sobald Google Play sie bestätigt.',
  knopfVerwalten: 'Verwalten oder kündigen', knopfAnsehen: 'Premium ansehen',
  ank: 'Gratis-Video {n} von {m}. Sammlung und Lektionen bleiben immer gratis.',
  ankLetzt: 'Gratis-Video {n} von {m}. Für weitere eigene Videos brauchst du danach Premium.',
  ankTon: 'Gratis-Import {n} von {m}. Tonaufnahmen zählen wie Videos.',
  ankTonLetzt: 'Gratis-Import {n} von {m}. Für weitere eigene Videos und Tonaufnahmen brauchst du danach Premium.',
  hostCloudflare: 'Die App selbst wird von Cloudflare geladen. Dabei sieht Cloudflare wie jede Webseite deine Internetadresse.'
};
function aboT(k, w) { return String(ABO_T[k] || '').replace(/\{([a-z])\}/g, function (_, x) { return w && w[x] != null ? w[x] : ''; }); }
function aboNative() { return !!(window.KTNative && KTNative.aboStatus); }
function aboSpeicher() { try { return JSON.parse(localStorage.getItem('kt:abo') || 'null') || {}; } catch (e) { return {}; } }
/* letzten bekannten Stand merken: a aktiv, t wann, w war schon einmal aktiv (für den ehrlichen Satz „Premium ist beendet“) */
function aboMerk(aktiv) { try { var c = aboSpeicher(); localStorage.setItem('kt:abo', JSON.stringify({ a: !!aktiv, t: Date.now(), w: !!(aktiv || c.w || c.a) })); } catch (e) {} }
function aboLies() {
  if (aboNative()) { try { var j = JSON.parse(KTNative.aboStatus() || '{}'); if (j && j.bereit) { ABO.st = j; aboMerk(j.aktiv); } } catch (e) {} }
  return ABO.st;
}
/* Premium aktiv? Ohne Verbindung zu Google gilt der letzte bekannte Stand bis zu 7 Tage (offline üben soll nicht plötzlich gesperrt sein).
   Ein Zeitstempel aus der Zukunft gilt nicht (verstellte Uhr). */
function aboAktiv() {
  var st = aboLies(); if (st && st.bereit) return !!st.aktiv;
  var c = aboSpeicher(), alter = c.t ? Date.now() - c.t : -1;
  return !!c.a && alter >= 0 && alter < 7 * 864e5;
}
function aboWar() { return !!aboSpeicher().w; }
/* ---- Gratis-Grenze ---- */
function aboListe(k) { try { var l = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
function aboListeSetz(k, l) { try { localStorage.setItem(k, JSON.stringify(l.slice(-200))); } catch (e) {} }
/* Die Vorschau zählt in eigenen Fächern, damit Ausprobieren später niemandem echte Gratis-Videos nimmt */
function aboFach(n) { return 'kt:abo:' + n + (ABO.an ? '' : ':v'); }
/* Eingebaut sind nur Für Elise und die Stücke der Sammlung, wie die App sie selbst lädt. Sie kommen nie durch aboSperre.
   26.12. (Befund Startreife 2.4): Vorher war jede Datei frei, deren Name mit „Beispiel - “ beginnt. Jetzt zählt eine Datei, die nur so heißt
   wie ein eingebautes Stück, trotzdem: aboSperre merkt sich ihre Kennung im Fach „eig“. */
function aboEingebaut(id) { return id.indexOf(BSP_FILE + ':') === 0 || !!smVon(id).id; }
function aboIstEigen(id) { return !aboEingebaut(id) || aboListe(aboFach('eig')).indexOf(id) >= 0; }
function aboEigenListe(L) { return (L || libList()).map(function (x) { return x.id || ''; }).filter(function (id) { return id && aboIstEigen(id); }); }
/* Zählweise „importe“: alle eigenen Videos, die je in der Bibliothek standen. Die Liste wächst nur. */
function aboGezaehlt(L) {
  var alt = aboListe(aboFach('imp')), neu = alt.slice();
  aboEigenListe(L).forEach(function (id) { if (neu.indexOf(id) < 0) neu.push(id); });
  if (neu.length !== alt.length) aboListeSetz(aboFach('imp'), neu);
  return neu;
}
function aboEigene() { return ABO.zaehlung === 'importe' ? aboGezaehlt().length : aboEigenListe().length; }
function aboSperre(f, direct) {
  if (!ABO.an && !ABO.vorschau) return false;
  var id = f.name + ':' + f.size; if (libList().some(function (x) { return x.id === id; })) return false;   /* schon in der Bibliothek */
  if (ABO.zaehlung === 'importe' && aboGezaehlt().indexOf(id) >= 0) return false;   /* dieses Video ist schon gezählt, nochmal laden kostet keinen zweiten Platz */
  if (aboAktiv() || aboEigene() < ABO.frei) {
    if (aboEingebaut(id)) { var e = aboListe(aboFach('eig')); if (e.indexOf(id) < 0) { e.push(id); aboListeSetz(aboFach('eig'), e); } }   /* heißt nur wie ein eingebautes Stück */
    return false;
  }
  aboZeige(f, direct); return true;
}
/* Zählweise „importe“: jedes Speichern der Bibliothek zählt mit, sonst ginge „importieren, gleich löschen, nächstes“ durch.
   Bewusst hier und nicht in libSave selbst, damit der Abo-Teil an einer Stelle bleibt. */
if ((ABO.an || ABO.vorschau) && ABO.zaehlung === 'importe') {
  var aboLibSave = libSave;
  libSave = function (L) { try { aboGezaehlt(); aboGezaehlt(L); } catch (e) {} return aboLibSave(L); };   /* erst der alte Stand (was gleich gelöscht wird), dann der neue */
  try { aboGezaehlt(); } catch (e) {}   /* beim Start: was schon in der Bibliothek steht, zählt von Anfang an */
}
/* ---- Preise ---- */
/* In der Android-App zählen nur die Preise und Testtage, die Google für genau diesen Nutzer meldet. Im Browser und in der Vorschau stehen die geplanten Werte. */
function aboWarte() { return aboNative() && !(ABO.st && ABO.st.preisJahr && ABO.st.preisMonat); }   /* Google hat noch keine Preise geliefert: nichts versprechen, nichts verkaufen */
function aboProbe() { return aboNative() ? Math.max(0, +(ABO.st && ABO.st.probeTage) || 0) : ABO.preis.probeTage; }
/* Preise als Zahl, um Ersparnis und Monatswert auszurechnen. null, wenn die Hülle sie nicht liefert (ältere Hülle): dann steht beides nicht da */
function aboZahl() {
  var st = ABO.st || {};
  if (aboNative()) return st.mikroJahr > 0 && st.mikroMonat > 0 ? { j: st.mikroJahr / 1e6, m: st.mikroMonat / 1e6, w: st.waehrung || 'EUR' } : null;
  return { j: ABO.preis.jahrZahl, m: ABO.preis.monatZahl, w: 'EUR' };
}
function aboGeld(x, w) { try { return new Intl.NumberFormat(document.documentElement.lang || 'de', { style: 'currency', currency: w }).format(x); } catch (e) { return ''; } }
function aboSetz(id, t) { var el = $(id); if (el) el.textContent = t; return el; }
function aboPreise() {
  var st = ABO.st || {}, nat = aboNative(), w = aboWarte(), leer = ABO.stumm ? '–' : '…', pj = nat ? st.preisJahr || leer : ABO.preis.jahr, pm = nat ? st.preisMonat || leer : ABO.preis.monat, t = aboProbe(), z = w ? null : aboZahl();
  var spart = z ? Math.round((1 - z.j / (12 * z.m)) * 100) : 0, um = z ? aboGeld(z.j / 12, z.w) : '';
  aboSetz('aprj', pj); aboSetz('aprm', pm);
  aboSetz('aprjm', w ? aboT(ABO.stumm ? 'preisFehlt' : 'preisLaedt') : t ? aboT('jahrProbe', { t: t }) : aboT('jahrOhne'));
  aboSetz('aprmm', w ? '' : aboT('monatOhne'));
  aboSetz('aprjq', um ? aboT('umgerechnet', { q: um }) : '');
  var tag = aboSetz('atag', spart >= 5 ? aboT('spart', { n: spart }) : ''); if (tag) tag.style.display = spart >= 5 ? '' : 'none';
  aboSetz('afine', w ? aboT(ABO.stumm ? 'feinFehlt' : 'feinLaedt') : !nat && !ABO.vorschau ? aboT('feinBrowser')
    : ABO.plan === 'jahr' ? (t ? aboT('feinJahrProbe', { t: t, p: pj }) : aboT('feinJahr', { p: pj })) : aboT('feinMonat', { p: pm }));
}
function aboPlan(p) {
  ABO.plan = p;
  [['apjahr', 'jahr'], ['apmonat', 'monat']].forEach(function (a) { var b = $(a[0]), on = a[1] === p; b.classList.toggle('on', on); b.setAttribute('aria-checked', on ? 'true' : 'false'); });
  var t = p === 'jahr' ? aboProbe() : 0;
  $('agot').textContent = !aboNative() && !ABO.vorschau ? aboT('knopfBrowser') : aboWarte() ? aboT('knopfLaden') : t ? aboT('knopfProbe', { t: t }) : aboT('knopfKauf');
  aboPreise();
}
function aboZeige(f, direct) {
  ABO.f = f || null; ABO.fd = !!direct; aboLies();
  if (aboWarte()) { if (ABO.an && KTNative.aboStart) try { KTNative.aboStart(); } catch (e) {} aboPreisFrist(); }
  $('asheet').classList.toggle('avb', ABO.form === 'b');
  aboSetz('atitle', aboT('titel'));
  aboSetz('asub', !f ? aboT(aboWar() && !aboAktiv() ? 'subEnde' : 'subFrei', { m: ABO.frei }) : aboWar() ? aboT('subEnde') : aboT(ABO.zaehlung === 'importe' ? 'subVollImp' : 'subVoll', { m: ABO.frei }));
  aboSetz('afreiv', aboT('freiVid', { m: ABO.frei })); aboSetz('amax', aboT('max', { x: LIBMAX, v: VIDMAX }));
  aboPlan(ABO.plan); rechtUI();
  $('arest').style.display = aboNative() ? '' : 'none';
  $('asheet').hidden = false; setTimeout(function () { try { $('ago').focus({ preventScroll: true, focusVisible: false }); } catch (e) {} }, 50);
}
function aboZu() { $('asheet').hidden = true; ABO.f = null; }
/* nach 8 Sekunden ohne Antwort von Google etwas sagen, statt ewig zu warten */
function aboFrist() { clearTimeout(ABO.frist); ABO.frist = setTimeout(function () { if (ABO.rest) { ABO.rest = 0; toast(aboT('keinNetz')); } }, 8000); }
/* 29.12.: dasselbe für die Preise, mit eigener Uhr: Bisher stand „Preis wird geladen“ für immer da, wenn Google beim Öffnen nicht antwortete. laut = nach einem Tipp auf „Preise neu laden“ */
function aboPreisFrist(laut) {
  clearTimeout(ABO.preisUhr); aboStumm(0);
  ABO.preisUhr = setTimeout(function () { if (!aboWarte()) return; aboStumm(1); if (laut && !$('asheet').hidden) toast(aboT('keinNetz')); }, 8000);
}
function aboStumm(x) { if ((ABO.stumm || 0) === x) return; ABO.stumm = x; if (!$('asheet').hidden) aboPlan(ABO.plan); }
window.ktAbo = function (j) {   /* ruft die Android-Hülle, wenn sich der Abo-Stand ändert */
  var st; try { st = typeof j === 'string' ? JSON.parse(j) : j; } catch (e) { return; }
  if (!st) return;
  var rest = ABO.rest; ABO.rest = 0; ABO.kauf = 0; clearTimeout(ABO.frist);
  ABO.st = st; if (st.bereit) aboMerk(st.aktiv);
  aboUI(); ABO.st = st;   /* aboUI liest den Stand neu, die Meldung dieser einen Antwort soll dabei nicht verloren gehen */
  if (!aboWarte()) { clearTimeout(ABO.preisUhr); ABO.stumm = 0; } else if (st.fehler || st.ok === false) { clearTimeout(ABO.preisUhr); ABO.stumm = 1; }   /* Antwort ohne Preise: die Uhr läuft weiter, ein Fehler steht sofort da */
  if (!$('asheet').hidden) aboPlan(ABO.plan);   /* Preise sind da: offenes Blatt nachziehen */
  var offen = st.aktiv && !$('asheet').hidden;
  if (st.fehler) toast(st.fehler);
  else if (st.abbruch) toast(aboT('abbruch'));
  else if (rest) toast(st.ok === false ? aboT('keinNetz') : st.aktiv ? aboT('restJa') : st.wartet ? aboT('wartet') : aboT('restNein'));
  else if (offen) toast(aboT('aktiv'));
  if (offen) { var f = ABO.f, d = ABO.fd; aboZu(); if (f) openFile(f, d); }
};
$('apjahr').onclick = function () { aboPlan('jahr'); };
$('apmonat').onclick = function () { aboPlan('monat'); };
$('ago').onclick = function () {
  if (ABO.vorschau && !ABO.an) { toast(aboT('vorschau')); return; }
  if (!aboNative()) { toast(aboT(window.KTNative ? 'appAlt' : 'nurApp')); return; }
  if (aboWarte()) { toast(aboT('laedt')); try { KTNative.aboStart(); } catch (e) {} aboPreisFrist(true); return; }
  if (Date.now() - ABO.kauf < 4000) return;   /* Doppeltippen öffnet Googles Kaufblatt nicht zweimal */
  ABO.kauf = Date.now();
  try { KTNative.aboKaufen(ABO.plan); } catch (e) { ABO.kauf = 0; toast(aboT('keinNetz')); }
};
$('arest').onclick = function () {
  if (!aboNative() || !KTNative.aboPruefen) return;
  try { ABO.rest = Date.now(); KTNative.aboPruefen(); toast(aboT('restLaeuft')); aboFrist(); } catch (e) { ABO.rest = 0; toast(aboT('keinNetz')); }
};
$('ano').onclick = aboZu;
$('asheet').onclick = function (e) { if (e.target === this) aboZu(); };
/* Einstellungen: Stand und „Verwalten oder kündigen“ (öffnet Googles Abo-Verwaltung, dort ist der Kündigungsknopf) */
function aboUI() {
  var row = $('rowabo'); if (!row) return;
  if (!ABO.an && !ABO.vorschau) { row.style.display = 'none'; return; }
  row.style.display = ''; var akt = aboAktiv(), wartet = !akt && ABO.st && ABO.st.wartet;
  $('abost').textContent = akt ? aboT('zeileAktiv') : wartet ? aboT('zeileWartet') : aboT(aboWar() ? 'zeileEnde' : 'zeileGratis', { m: ABO.frei });
  $('abobtn').textContent = aboT(akt ? 'knopfVerwalten' : 'knopfAnsehen');
}
$('abobtn').onclick = function () {
  if (!aboAktiv()) { aboZeige(null); return; }
  if (aboNative() && KTNative.aboVerwalten) { try { KTNative.aboVerwalten(); return; } catch (e) {} }
  window.open('https://play.google.com/store/account/subscriptions?sku=' + ABO.produkt + '&package=de.fidg0.klaviertrainer', '_blank', 'noopener');
};
/* 26.12. (N21): vor der Schranke fair ankündigen. Im Import-Blatt steht „Gratis-Video 1 von 2“, nur wenn das Abo an ist und kein Premium läuft.
   Die Zeile wird hier angelegt und beim Öffnen des Blatts gefüllt, damit der Abo-Teil an einer Stelle bleibt. */
function aboAnkuendigung() {
  var sh = $('isheet'), go = $('igo'), el = $('iabo'), f = IMP.f; if (!sh || !go) return;
  var zeigen = (ABO.an || ABO.vorschau) && !sh.hidden && f && !aboAktiv(), n = 0;
  if (zeigen) {
    var id = f.name + ':' + f.size, schon = libList().some(function (x) { return x.id === id; }) || (ABO.zaehlung === 'importe' && aboGezaehlt().indexOf(id) >= 0);
    n = aboEigene() + 1; zeigen = !schon && n <= ABO.frei;
  }
  if (!zeigen) { if (el) el.hidden = true; return; }
  if (!el) { el = document.createElement('p'); el.id = 'iabo'; el.className = 'iabo'; go.parentNode.insertBefore(el, go); }
  el.textContent = aboT((isVideoFile(f) ? 'ank' : 'ankTon') + (n >= ABO.frei ? 'Letzt' : ''), { n: n, m: ABO.frei }); el.hidden = false;
}
if ((ABO.an || ABO.vorschau) && window.MutationObserver && $('isheet')) new MutationObserver(aboAnkuendigung).observe($('isheet'), { attributes: true, attributeFilter: ['hidden'] });
/* ---- Rechtsseiten (ktrecht.js, Angaben aus ktanbieter.js): Links nur zeigen, wenn die Seite fertig ist. Alles nur, wenn die Elemente da sind
   (eine ältere index.html aus dem Zwischenspeicher kennt sie noch nicht) ---- */
function rechtUI() {
  var R = window.KTRecht;
  Array.prototype.forEach.call(document.querySelectorAll('[data-recht]'), function (b) { b.hidden = !(R && R.fertig(b.getAttribute('data-recht'))); });
  var law = $('alaw'); if (law) law.hidden = !law.querySelector('[data-recht]:not([hidden])');
  var host = $('uebhost'), wa = window.KT_ANBIETER && KT_ANBIETER.webanbieter; if (host && wa === 'cloudflare') host.textContent = aboT('hostCloudflare');
}
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('[data-recht]') : null; if (!b || !window.KTRecht) return;
  e.preventDefault(); KTRecht.zeige(b.getAttribute('data-recht'));
});
rechtUI();
/* 26.12. (T21): Ist das Abo an, ist Google Play der Weg zur Android-App. Die Zeile mit der alten Datei zum Selbstladen verschwindet dann auch im Browser.
   In der Hülle selbst war sie schon immer aus. */
if (ABO.an && $('rowapk')) $('rowapk').style.display = 'none';
if (ABO.an && aboNative() && KTNative.aboStart) try { KTNative.aboStart(); } catch (e) {}
aboUI();

/* ============ Import: echte Schritte, Fortschritt, Abbrechen ============ */
var BK = { steps: [], ld: null, gen: 0, dead: false };
/* 26.12. (N29, F28): feste Schrittliste von Anfang an, passend zur Dateiart. Vorher tauschte die Liste mittendrin ihre Zeilen (vom Weg „Bild lesen“
   zum Weg „zuhören“), und Tondateien zeigten „Tastatur im Video wird gesucht“. Je Meldung: Muster, Schritt beim Video, Schritt bei Ton, Zusatz darunter */
var BK_PV = ['Datei wird gelesen', 'Ton wird gelesen', 'Tastatur im Video wird gesucht', 'Noten werden erkannt', 'Hände werden zugeordnet'],
  BK_PA = ['Datei wird gelesen', 'Ton wird gelesen', 'Töne werden erkannt', 'Hände werden zugeordnet'];
var STEPMAP = [[/^Datei wird gelesen/, 0, 0, ''], [/^Ton wird entschlüsselt/, 1, 1, ''], [/^Tastatur wird gesucht/, 2, 1, ''],
  [/^Fallende Noten werden gelesen/, 3, 2, 'Die fallenden Noten werden gelesen.'], [/^Lücken werden nachgelesen/, 3, 2, 'Lücken werden nachgelesen.'], [/^Video wird Bild für Bild gelesen/, 3, 2, 'Das Video wird Bild für Bild gelesen.'],
  [/^Abgleich mit der Tonspur/, 3, 2, 'Die Noten werden mit dem Ton abgeglichen.'], [/^Ton wird vorbereitet/, 3, 2, 'Die App hört sich den Ton an.'], [/^KI-Modell wird (geladen|gestartet)/, 3, 2, 'Die Tonerkennung wird geladen.'],
  [/^Tonerkennung wird geladen/, 3, 2, 'Die Tonerkennung wird geladen, beim ersten Mal sind das 17 MB.'], [/^Bild und Ton werden verglichen/, 3, 2, 'Jeder Ton aus dem Bild wird mit dem Ton verglichen.'],
  [/^Klavier-KI wird geladen/, 3, 2, 'Die Tonerkennung wird geladen, beim ersten Mal sind das 11 MB.'], [/^Töne werden erkannt/, 3, 2, 'Die App hört sich den Ton an.'], [/^Hände und Finger/, 4, 3, '']];
function bkHome() { var bx = document.querySelector('#busy .box'), pg = BK.pg || document.querySelector('#busy .bk-prog'), bt = BK.bt || document.getElementById('busytxt'), er = document.getElementById('busyerr'); if (bx && pg && er) { bx.insertBefore(pg, er); bx.insertBefore(bt, er); } if (BK.pl && BK.pl.parentNode) BK.pl.parentNode.removeChild(BK.pl); }
function bkReset() { bkHome(); $('busy').classList.remove('bkfail'); BK.steps = []; BK.at = -1; BK.praw = BK.von = BK.auf = null; BK.pz = 0; $('bksteps').innerHTML = ''; $('bkpct').textContent = ''; }
function bkPlan() { return BK.vid ? BK_PV : BK_PA; }
function bkStep(txt) {
  for (var i = 0; i < STEPMAP.length; i++) {
    var m = STEPMAP[i][0].exec(txt); if (!m) continue;
    var plan = bkPlan(), k = STEPMAP[i][BK.vid ? 1 : 2];
    if (k > BK.at) {   /* nie rückwärts: wechselt der Weg vom Bild zum Ton, bleibt der Schritt „Noten werden erkannt“ stehen */
      BK.at = k; BK.steps = plan.slice(0, k + 1);
      if (BK.pl && BK.pl.parentNode) BK.pl.parentNode.removeChild(BK.pl);
      /* 14.12.: laufende und offene Schritte mit „…“ wie in der Referenz, erledigte ohne */
      $('bksteps').innerHTML = plan.map(function (x, q) { return '<li class="' + (q < k ? 'ok' : q === k ? 'run' : 'todo') + '"><i></i>' + x + (q < k ? '' : '\u00A0…') + '</li>'; }).join('');
      /* Fortschritt sitzt unter dem aktiven Schritt (Referenz) */
      var runLi = $('bksteps').querySelector('li.run'), pl = BK.pl || (BK.pl = document.createElement('li'));
      pl.className = 'bkprogli'; BK.pg = BK.pg || document.querySelector('#busy .bk-prog'); BK.bt = BK.bt || $('busytxt'); pl.appendChild(BK.pg); pl.appendChild(BK.bt);
      if (runLi) runLi.parentNode.insertBefore(pl, runLi.nextSibling); else $('bksteps').appendChild(pl);
    }
    /* ehrliche Restzeit, wo der Schritt sie messen kann (Bild lesen, Töne erkennen). Sonst der Satz, was gerade geschieht */
    var mb = /: (\d+ von \d+ MB)$/.exec(txt); if (mb) return 'Die Tonerkennung wird geladen: ' + mb[1] + '.';
    var rest = /noch etwa (\d+) s/.exec(txt), sek = rest ? +rest[1] : 0, zu = STEPMAP[i][3];
    if (!BK.vid && k === 2 && !/geladen/.test(zu)) zu = '';   /* bei Tondateien sagt der Schritt selbst schon alles */
    var rt = !sek ? '' : sek >= 90 ? 'Noch etwa ' + Math.round(sek / 60) + ' Minuten.' : 'Noch etwa ' + sek + ' Sekunden.';
    return zu && rt ? zu + ' ' + rt : zu || rt;
  }
  return txt;
}
function busy(on, head, txt, p) {
  if (on && BK.dead) return;
  var el = $('busy'), was = el.style.display === 'flex';
  el.style.display = on ? 'flex' : 'none';
  if (on && !was) { BK.t0 = performance.now(); BK.p = 0; }   /* 26.12. (F3): ab hier zählt die Schonfrist von „Abbrechen“ */
  if (!on) bkFrageZu();
  if (on && !was) { if (!BK.ld && window.KTLoad) BK.ld = window.KTLoad($('bkcv')); if (BK.ld) { BK.ld.start(); BK.ld.resize(); } bkPreview(); $('busy').classList.remove('bkok'); }
  if (!on && BK.ld) BK.ld.stop();
  if (!on && was) setTimeout(awakeSync, 0);
  if (head) $('busyh').textContent = head;
  if (txt != null) $('busytxt').textContent = bkStep(txt);
  if (p != null) {
    /* 26.12. (N29): wechselt der Weg (das Bild ließ sich nicht lesen, jetzt hört die App zu), sprang die Anzeige von bis zu 90 auf 14 % zurück.
       Jetzt wird der Rest neu eingeteilt, die Anzeige läuft nur vorwärts */
    if (BK.praw != null && p > 0 && p < BK.praw - 0.001) { BK.von = p; BK.auf = BK.pz || 0; }
    BK.praw = p;
    if (BK.auf != null && p > 0) p = BK.auf + (1 - BK.auf) * Math.max(0, p - BK.von) / Math.max(1e-6, 1 - BK.von);
    BK.p = BK.pz = p; $('barfill').style.width = Math.round(p * 100) + '%'; $('bkpct').textContent = Math.round(p * 100) + ' %';
  }
  if (on) { $('busyerr').style.display = 'none'; $('busybtns').style.display = 'none'; $('bar').parentNode.style.display = 'flex'; $('busycancel').style.display = ''; }
}
/* 14.12. (Masterprompt Import: „Vorschau zeigen“): links im Umwandlungsbild steht ein Bild aus dem eigenen Video statt nur eines Play-Zeichens.
   Das Bild kommt von captureThumb (läuft beim Öffnen der Datei), darum kurz darauf warten. Tonaufnahmen zeigen eine Tonwelle. */
function bkPreview() {
  var el = document.querySelector('#busy .bk-v'); if (!el) return;
  var id = S.songId, vid = isVideoFile(S.file), n = 0;
  el.style.removeProperty('--bkimg'); el.classList.remove('has'); el.innerHTML = vid ? ICO.play : ICO.wave; el.classList.toggle('aud', !vid);
  if (!vid || !id) return;
  (function poll() {
    var u = thumbOf(id); if (S.songId !== id) return;
    if (u) { el.style.setProperty('--bkimg', 'url(' + u + ')'); el.classList.add('has'); return; }
    if (++n < 40) setTimeout(poll, 250);
  })();
}
/* 14.12. (Masterprompt Import: „danach verständlich sagen, was erkannt wurde und wo man es korrigiert“): Ergebniskarte statt nach 0,9 s
   wortlos ins Stück zu springen. Zahlen sind echt (Töne je Hand, Weg der Erkennung, Hände). Beim eingebauten Beispiel nicht (dort führen die Hinweise). */
function bkResult(msg) {
  var n = S.notes.length, hL = 0, hR = 0; S.notes.forEach(function (q) { if (q.h === 'L') hL++; else if (q.h === 'R') hR++; });
  var D = S.diag || {}, weg = S.backend === 'video' ? 'Fallende Noten im Video gelesen' : S.backend === 'liste' ? 'Aus der geprüften Notenliste' : 'Am Klang erkannt';
  var hd = D.haende === 'aus dem Video' ? 'aus den Händen im Video' : D.haende === 'nach Farbe' ? 'nach der Farbe der Noten' : 'von der App geschätzt';
  var dur = S.notes.length ? fmt(S.notes[S.notes.length - 1].e - S.notes[0].s, 0) : '';
  /* 26.12. (N31): wurde ein Video nur nach Gehör erkannt, sagt die Karte in einem Satz warum (vorher stand das nur als Fachtext im Erkennungsbericht) */
  var grund = String(D.grund || ''), warum = !isVideoFile(S.file) || S.backend === 'video' || S.backend === 'liste' ? ''
    : /fallende/.test(grund) ? 'Im Video fallen keine Noten auf die Tasten, deshalb hat die App nur zugehört.'
      : /Tast/.test(grund) ? 'Im Bild war keine Tastatur zu erkennen, deshalb hat die App nur zugehört.'
        : 'Das Bild ließ sich nicht lesen, deshalb hat die App nur zugehört.';
  var box = $('bkdone'); if (!box) { box = document.createElement('div'); box.id = 'bkdone'; var bx = document.querySelector('#busy .box'); bx.insertBefore(box, $('busycancel')); }
  box.innerHTML = '<div class="bkd-n"><b>' + n + '</b><span>' + (n === 1 ? 'Ton' : 'Töne') + ' erkannt' + (dur ? ', Länge ' + dur : '') + '</span></div>' +
    (hL + hR ? '<div class="bkd-h"><span class="l"><i></i>Links <b>' + hL + '</b></span><span class="r"><i></i>Rechts <b>' + hR + '</b></span></div>' : '') +
    '<ul class="bkd-l"><li>' + ICO.sparkle + '<span><b>Noten:</b> ' + esc(weg) + '</span></li><li>' + ICO.hands2 + '<span><b>Hände und Finger:</b> ' + esc(hd) + '</span></li></ul>' +
    (warum ? '<p class="bkd-why">' + warum + '</p>' : '') +
    '<div class="bkd-b"><button class="key" id="bkgo" type="button">' + ICO.play + 'Erst anhören</button><button class="ghost" id="bkprac" type="button">' + ICO.target + 'Teil 1 üben</button></div>' +
    '<p class="bkd-tip">Stimmt etwas nicht? Das passt du hier an:</p>' +
    '<button class="link" id="bkfix" type="button">' + ICO.sliders + 'Analyse korrigieren</button>';
  $('busy').classList.add('bkok'); var kk = document.querySelector('#busy .bk-kick'); if (kk) kk.textContent = 'Dein Stück ist bereit';
  var shut = BK.zu = function () { BK.zu = null; $('busy').classList.remove('bkok'); if (kk) kk.textContent = BK.kick || 'Video importieren'; busy(false); erfolgNachImport(); };
  /* 26.12. (N14): „Jetzt üben“ schloss nur die Karte, man stand pausiert bei 0:00. Jetzt zwei Knöpfe, die tun, was sie sagen */
  $('bkgo').onclick = function () { shut(); setTimeout(function () { if (!S.demo && v.paused) play(); }, 60); };
  $('bkprac').onclick = function () { shut(); setTimeout(openPractice, 60); };
  $('bkfix').onclick = function () { shut(); setTimeout(function () { if (window.ktSheet && ktSheet.open) ktSheet.open('stueck'); else $('setbtn').click(); }, 60); };
  try { $('bkgo').focus({ preventScroll: true }); } catch (e) {}
}
function bkFrageZu() { if (BK.frage && $('cyes').onclick === BK.frageFn) $('cdlg').hidden = true; BK.frage = false; }   /* offene Rückfrage nicht stehen lassen, wenn die Analyse inzwischen fertig ist */
function busyDone(msg) {
  erkFertig();
  bkFrageZu(); impMarkOff(); bkHome();
  if (BK.later) { var lt = BK.later; BK.later = null; setTimeout(function () { toast(lt); }, 1300); }
  BK.steps.length && ($('bksteps').innerHTML = bkPlan().map(function (s) { return '<li class="ok"><i></i>' + s + '</li>'; }).join(''));
  $('busyh').textContent = 'Fertig'; $('busytxt').textContent = msg || ''; $('barfill').style.width = '100%'; $('bkpct').textContent = '100 %'; $('busycancel').style.display = 'none';
  /* Karte nur bei eigenen Importen und selbst angestoßener Neu-Analyse; nicht beim Beispiel, nicht bei der automatischen Neu-Erkennung alter Stücke
     (wer nur üben will, soll nicht aufgehalten werden). Automatische Testläufe (navigator.webdriver) überspringen sie, außer kt:test:bkcard ist 1. */
  var auto = BK.auto, tst = false; BK.auto = false; try { tst = navigator.webdriver && localStorage.getItem('kt:test:bkcard') !== '1'; } catch (e) {}
  if (!auto && !tst && S.songId && S.songId.indexOf('Beispiel - ') !== 0 && S.notes.length) { $('busyh').textContent = 'Dein Stück ist bereit'; setTimeout(function () { bkResult(msg); }, document.body.classList.contains('rm') ? 0 : 450); return; }
  setTimeout(function () { busy(false); erfolgNachImport(); }, document.body.classList.contains('rm') ? 300 : 900);
}
/* 26.12. (F53): der Erfolg „Eigenes Lied“ kam erst beim nächsten Besuch der Startseite. Jetzt gleich, sobald das Import-Fenster zu ist */
function erfolgNachImport() { setTimeout(function () { try { if (window.KTSammlung && !S.demo && S.notes.length) KTSammlung.pruefen(); } catch (e) {} }, 400); }
/* 12.12. (Import härten): Fehler in Klartext. Vorher stand „schick mir den Text unten“, englische Technik und die Version da.
   Jetzt: was passiert ist und was man tun kann; die Technik nur aufklappbar. Der Eintrag eines gescheiterten neuen Stücks verschwindet wieder. */
function impErrText(e) {
  var c = e && typeof e.code === 'string' ? e.code : '', m = String((e && e.message) || e || ''), min = Math.round(KTAudio_LIM('maxSec') / 60), vid = isVideoFile(S.file);
  if (!c && e && (e.name === 'NotFoundError' || e.name === 'NotReadableError')) c = 'lesen';
  if (!c) {
    if (/allocation|out of memory|Array buffer|RangeError/i.test(m)) c = 'speicher';
    else if (/network: /.test(m)) c = 'netz';
    else if (/Konnte .* nicht laden|Laden im Hintergrund|Failed to fetch|NetworkError/i.test(m)) c = 'laden';
    else if (/Tonerkennung nicht m/i.test(m)) c = 'ki';
    else if (/Ton dieses Videos|decodeAudioData|Unable to decode|EncodingError/i.test(m)) c = 'tonUnlesbar';
  }
  var T = {
    zuLang: ['Das Stück ist zu lang', 'Die App schafft Stücke bis ' + min + ' Minuten' + (e && e.sec ? ', dieses hat ' + (e.sec / 60).toFixed(1).replace('.', ',') + ' Minuten' : '') + '. ' + (vid ? 'Kürze das Video in deiner Galerie und lade es dann neu.' : 'Kürze die Aufnahme und lade sie dann neu.')],
    zuGrossAnders: ['Die Datei ist zu groß', 'Diese Datei ist so gespeichert, dass die App sie nur bis ' + Math.round(KTAudio_LIM('maxOtherBytes') / 1e6) + ' MB lesen kann. Videos direkt aus der Handykamera gehen in jeder Größe.'],
    speicher: ['Zu wenig Arbeitsspeicher', 'Dem Handy ist beim Lesen der Speicher ausgegangen. Schließe andere Apps und versuche es nochmal. Hilft das nicht, kürze das Video.'],
    keinTon: ['Dieses Video hat keinen Ton', 'In dem Video ist kein Ton gespeichert. Die App braucht den Klang des Klaviers, um die Noten zu erkennen. Wähle ein Video, in dem man das Klavier hört.'],
    zuKurz: ['Zu wenig Ton', 'Die Aufnahme ist kürzer als eine Sekunde. Wähle eine längere.'],
    keineToene: ['Keine Töne gefunden', 'In ' + (vid ? 'diesem Video' : 'dieser Aufnahme') + ' hat die App kein Klavier gehört.' + (S.raw && S.set.sens < 100 ? ' Ist es sehr leise, tippe auf „Empfindlicher suchen“.' : ' Nimm eine Aufnahme, in der man das Klavier deutlich hört.')],
    keinVideo: ['Das ist kein Video', 'Diese Datei ist ein Bild, Text oder Dokument. Wähle ein Video oder eine Tonaufnahme, zum Beispiel aus deiner Galerie.'],
    kaputt: ['Die Datei ist beschädigt', 'Das Video ist unvollständig oder kaputt. Lade es nochmal herunter oder nimm eine andere Datei.'],
    leer: ['Die Datei ist leer', 'Wähle eine andere Datei.'],
    tonUnlesbar: ['Ton nicht lesbar', 'Den Ton dieser Datei kann die App nicht lesen. Vielleicht ist sie beschädigt. Am sichersten sind Videos direkt aus der Handykamera.'],
    andersTon: ['Ton nicht lesbar', 'Den Ton dieser Datei kann die App nicht lesen. Am sichersten sind Videos direkt aus der Handykamera.'],
    lesen: ['Datei nicht lesbar', 'Die Datei konnte nicht gelesen werden. Liegt sie nur in einer Cloud, lade sie erst aufs Handy und wähle sie dann nochmal.'],
    netz: ['Das Netz antwortet nicht', 'Für die erste Analyse lädt die App einmal die Tonerkennung, dabei kam lange nichts an. Versuche es nochmal, sobald das Netz besser ist. Danach geht es auch offline.'],
    laden: ['Einmal Internet nötig', 'Für die erste Analyse lädt die App einmal die Tonerkennung. Verbinde dich mit dem Internet und versuche es nochmal. Danach geht es auch offline.'],
    ki: ['Tonerkennung gestört', 'Die Tonerkennung ist auf diesem Gerät gerade ausgestiegen. Schließe die App ganz, öffne sie neu und versuche es nochmal.'],
    altBrowser: ['Gerät zu alt', 'Dieses Gerät kann Ton nicht so lesen, wie die App es braucht. Aktualisiere Android System WebView oder Chrome im Play Store.']
  };
  return { code: c || 'unbekannt', t: T[c] || ['Das hat nicht geklappt', 'Etwas ist beim Lesen schiefgegangen. Versuche es nochmal. Klappt es wieder nicht, nimm eine andere Datei.'], tech: m };
}
function KTAudio_LIM(k) { return window.KTAudio ? KTAudio.LIM[k] : { maxSec: 900, maxOtherBytes: 250e6 }[k]; }
function busyFail(e) {
  erkFertig();
  bkFrageZu();
  var x = impErrText(e);
  busy(true, x.t[0], x.t[1], 0);
  $('bar').parentNode.style.display = 'none'; $('busycancel').style.display = 'none';
  $('busyerr').innerHTML = '<details><summary>Technische Details</summary><p>' + esc(x.code + ': ' + x.tech) + ' · Version ' + esc(VERSION) + '</p></details>';
  $('busyerr').style.display = 'block'; $('busybtns').style.display = 'grid';
  /* nochmal versuchen nur, wenn es etwas bringen kann */
  $('busyretry').style.display = /^(zuLang|zuGrossAnders|keinTon|zuKurz|keinVideo|kaputt|leer|tonUnlesbar|andersTon)$/.test(x.code) ? 'none' : '';
  /* keine Töne: Rohdaten behalten und direkt empfindlicher suchen lassen (ohne die KI nochmal laufen zu lassen) */
  BK.sens = x.code === 'keineToene' && !!S.raw && S.set.sens < 100;
  $('busyretry').textContent = BK.sens ? 'Empfindlicher suchen' : 'Nochmal versuchen';
  bkHome(); $('busy').classList.add('bkfail'); if (BK.ld) BK.ld.stop();
  if (x.code === 'keineToene' && BK.steps[BK.steps.length - 1] === 'Hände werden zugeordnet') BK.steps.pop();   /* gescheitert ist die Erkennung, nicht die Hände */
  /* 13.12.: der gescheiterte Schritt steht in der Vergangenheit da, vorher las sich „Ton wird gelesen“ in Rot wie „läuft noch“ */
  var FAILT = { 'Datei wird gelesen': 'Datei ließ sich nicht lesen', 'Ton wird gelesen': 'Ton ließ sich nicht lesen', 'Tastatur im Video wird gesucht': 'Keine Tastatur im Video gefunden', 'Fallende Noten werden gelesen': 'Fallende Noten nicht lesbar', 'Lücken werden nachgelesen': 'Lücken nicht lesbar', 'Abgleich mit der Tonspur': 'Abgleich mit der Tonspur ging nicht', 'Ton wird vorbereitet': 'Ton ließ sich nicht vorbereiten', 'Tonerkennung wird geladen': 'Tonerkennung ließ sich nicht laden', 'Töne werden erkannt': 'Keine Töne erkannt', 'Noten werden erkannt': 'Keine Noten erkannt', 'Hände werden zugeordnet': 'Hände ließen sich nicht zuordnen' };
  BK.steps.length && ($('bksteps').innerHTML = BK.steps.map(function (s, k) { var last = k === BK.steps.length - 1; return '<li class="' + (last ? 'fail' : 'ok') + '"><i></i>' + (last && x.code === 'keinTon' ? 'Kein Ton im Video' : last && FAILT[s] ? FAILT[s] : s) + '</li>'; }).join(''));
  impMarkOff(); BK.later = null; if (!BK.sens) S.raw = null;
  /* neues Stück ohne gespeicherte Noten: nicht als kaputten Eintrag in der Bibliothek lassen. Stücke, die schon in der Bibliothek waren, bleiben. */
  if (S.songId && S.isNew && !songHasNotes()) { var fid = S.songId; libRemove(fid); BK.failId = fid; setTimeout(function () { if (!libList().some(function (q) { return q.id === fid; })) libPurge(fid); }, 3000); } else BK.failId = null;   /* zweites Aufräumen: das Vorschaubild kann noch nachkommen */
  setTimeout(awakeSync, 0);
}
function songHasNotes() { try { var d = JSON.parse(localStorage.getItem(S.key) || 'null'); return !!(d && d.n && d.n.length); } catch (e) { return false; } }
function impMarkOff() { try { localStorage.removeItem('kt:importing'); } catch (e) {} }
function busyLeave() {
  /* nach einem Fehler nicht in einer leeren Spielansicht landen */
  busy(false); bpStop(); S.raw = null;
  if (BK.failId) LIBWEG = null;
  if (BK.failId || !S.notes.length) { S.file = null; S.demo = true; S.songId = null; S.notes = makeDemo(); finishNotes(true); showHome(); }
}
$('busyretry').onclick = function () {
  if (BK.sens && S.raw) {
    S.set.sens = Math.min(100, S.set.sens + 25); saveSettings(); try { $('sens').value = S.set.sens; } catch (e) {}
    buildFromRaw();
    if (!S.notes.length) { busyFail(impErr('keineToene', 'auch mit Empfindlichkeit ' + S.set.sens + ' nichts')); return; }
    if (BK.failId && S.file) { libAdd(S.file); S.isNew = false; saveSong(); BK.failId = null; }
    BK.sens = false; bkReset(); busy(false); toast(S.notes.length + (S.notes.length === 1 ? ' Ton' : ' Töne') + ' mit höherer Empfindlichkeit gefunden'); return;
  }
  if (BK.failId && S.file) { libAdd(S.file); S.isNew = true; } analyze();
};
$('busyclose').onclick = busyLeave;
$('busyother').onclick = function () { busyLeave(); setTimeout(function () { $('file2').click(); }, 50); };
/* 26.12. (F3, N30): „Abbrechen“ erscheint genau dort, wo eben noch „Analyse starten“ stand. Der zweite Tipp eines Doppeltipps brach den
   Import sofort ab. Darum tut der Knopf in den ersten 800 ms nichts. Ab der Hälfte fragt er kurz nach, weil dann viel Wartezeit verloren ginge. */
$('busycancel').onclick = function () {
  if (performance.now() - (BK.t0 || 0) < 800) return;
  /* 29.12.: Die Noten aus dem Bild sind fertig, nur der Vergleich mit dem Ton fehlt noch (17 MB über ein langsames Netz dauern lange). Abbrechen warf sie weg.
     Jetzt bleiben sie. Hatte das Stück schon Noten („Neu analysieren“), gilt weiter: Abbrechen behält die bisherigen */
  if (S.scan && BPW.ohne && !songHasNotes()) {
    BK.frage = true;
    confirmDlg('Vergleich überspringen?', 'Die Noten aus dem Bild sind fertig und bleiben. Nur der Vergleich mit dem Ton fehlt dann. Nachholen kannst du ihn mit „Neu analysieren“.', 'Überspringen', function () {
      var lief = BK.frage; BK.frage = false; if (!lief || !BPW.ohne) return;
      if (S.diag && !S.diag.ohraus) S.diag.ohraus = 'übersprungen'; BPW.ohne();
    }, 'Weiter warten', 'Import verwerfen', function () { var lief = BK.frage; BK.frage = false; if (lief && $('busy').style.display === 'flex' && !$('busy').classList.contains('bkok') && !$('busy').classList.contains('bkfail')) busyAbbruch(); });
    BK.frageFn = $('cyes').onclick; return;
  }
  if ((BK.p || 0) >= 0.5) {
    BK.frage = true;
    confirmDlg('Analyse abbrechen?', 'Die Analyse ist schon über die Hälfte. Wenn du abbrichst, fängt sie beim nächsten Mal von vorn an.', 'Abbrechen', function () { var lief = BK.frage; BK.frage = false; if (lief && $('busy').style.display === 'flex' && !$('busy').classList.contains('bkok') && !$('busy').classList.contains('bkfail')) busyAbbruch(); }, 'Weiter analysieren');
    BK.frageFn = $('cyes').onclick;   /* daran erkennt bkFrageZu seine eigene Rückfrage, der Titel ist auf Englisch ein anderer */
    return;
  }
  busyAbbruch();
};
function busyAbbruch(still) {
  erkFertig();
  BK.frage = false; LIBWEG = null;
  BK.auto = false; BK.gen++; BK.dead = true; bpStop(); if (window.__ktScanFail) try { window.__ktScanFail(); } catch (e) {}
  busy(false); impMarkOff(); BK.later = null; S.raw = null; S.scan = null; S.preset = null;
  /* Stück hatte schon Noten (z. B. „Neu analysieren“): im Stück bleiben, alte Noten wieder laden */
  if (songHasNotes() && loadSong()) { finishNotes(false); if (still !== true) toast('Neu analysieren abgebrochen, die bisherigen Noten bleiben'); return; }
  if (S.isNew) libRemove(S.songId); S.file = null; S.demo = true; S.songId = null; S.notes = makeDemo(); finishNotes(true);
  showHome(); toast('Import abgebrochen');
}
/* ============ RESONANCE: weitere Einstellungen ============ */
function applyRM() {
  var sys = false; try { sys = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var on = S.set.rm === 'on' || (S.set.rm !== 'off' && sys); document.body.classList.toggle('rm', on); RMON = on;
}
function thPrev() {
  var k = $('sTheme').value === 'auto' ? themeKeyFor(S.demo ? '' : S.songId) : $('sTheme').value, T = KTT.THEMES[k]; if (!T) return;
  /* Runde 13 (Prüfer r18: Weiß auf Hellblau 2,1:1): Schrift dunkel auf hellen Feldern, hell auf dunklen, jeweils mindestens 4,5:1 */
  var sw = function (c, lab) { var a = KTT.rgb(c).map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }), L = 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
    return '<i style="background:' + c + (L > 0.2 ? ';color:#1A1230;text-shadow:none' : '') + '">' + lab + '</i>'; };
  $('thprev').innerHTML = sw(T.bg, 'Bühne') + sw(T.L, 'Links') + sw(T.R, 'Rechts') + sw(T.sp || T.ui, 'Leiste');
  var tc = $('thcap'); if (tc) tc.hidden = false;   /* 26.12. (N37): ein Satz, was die vier Farbfelder zeigen */
}
function applyNameStyle() { NAMES = S.set.nameStyle === 'en' ? NAMES_EN : NAMES_DE; window.KTNoten = NAMES; if (window.KTStage3D && KTStage3D.namen) KTStage3D.namen(NAMES); }   /* KTNoten: die Bühne (ktstage3d.js) baut daraus ihre Buchstaben */
function syncExtraUI() {
  [['tCam', 'cam'], ['tSplit', 'split'], ['tBloom', 'bloom'], ['tPart', 'part'], ['tVeil', 'veil'], ['tRefl', 'refl'], ['tBgMove', 'bgm'], ['tMicFb', 'micfb'], ['tHThru', 'hthru']].forEach(function (p) { $(p[0]).classList.toggle('on', S.set[p[1]] !== false); });
  $('sRM').value = S.set.rm || 'auto'; $('sNameStyle').value = S.set.nameStyle === 'en' ? 'en' : 'de'; $('sMode').value = PS.mode || 'wait';
  $('tMetro2').classList.toggle('on', !!PS.metro); $('tCount2').classList.toggle('on', !!PS.count); thPrev();
}
[['tCam', 'cam'], ['tSplit', 'split'], ['tBloom', 'bloom'], ['tPart', 'part'], ['tVeil', 'veil'], ['tRefl', 'refl'], ['tBgMove', 'bgm'], ['tMicFb', 'micfb'], ['tHThru', 'hthru']].forEach(function (p) {
  $(p[0]).onclick = function () { S.set[p[1]] = S.set[p[1]] === false; saveSettings(); syncExtraUI(); if (p[1] === 'cam' || p[1] === 'split') { AV.s = null; AV.split = false; } dirty(); };
});
/* 13.12. Bühne auf Video-Niveau: Schalter für Kamera-Zoom, Oktavzahlen und Sternenhimmel (Standard an, aus = wie 6.6.3) */
function syncStageUI() { [['tCZoom', 'czoom'], ['tOctN', 'octn'], ['tStars', 'stars'], ['tVCol', 'vcol'], ['tVStar', 'vstar'], ['tVWet', 'vwet'], ['tKV2', 'kv2'], ['tNT2', 'nt2']].forEach(function (p) { var el = $(p[0]); if (el) el.classList.toggle('on', S.set[p[1]] !== false); }); }
[['tCZoom', 'czoom'], ['tOctN', 'octn'], ['tStars', 'stars'], ['tVCol', 'vcol'], ['tVStar', 'vstar'], ['tVWet', 'vwet'], ['tKV2', 'kv2'], ['tNT2', 'nt2']].forEach(function (p) {
  var el = $(p[0]); if (!el) return;
  el.onclick = function () { S.set[p[1]] = S.set[p[1]] === false; saveSettings(); syncStageUI(); if (p[1] === 'czoom') { AV.zw = null; AV.zwT = null; } dirty(); };
});
syncStageUI();
/* Paket B 17.12.: nahe Kamera (Standard aus, an erst nach Marvins Okay) */
var KGL_DEF = true;   /* Paket B Runde 6 (17.12.): Kristall-Noten als klares Glas; Standard an, weil Blindrunde 5 besser war (2 von 2 frischen Prüfern, Material 62,5 statt 50 %); aus = Bild von 6.6.17 */
/* 22.12. Seidenglas-Noten (nb22): von Marvin gewählt und am 22.12. für alle eingeschaltet (6.6.30). Rückfall auf die alten Noten: nb22 = false, für einen Aufruf ?noten=0 */
var NB_AUS = /[?&]noten=0\b/.test(location.search);
function nbOn() { return !NB_AUS && S.set.nb22 !== false; }
if (nbOn() && $('tNT2')) $('tNT2').parentNode.style.display = 'none';   /* „Kurze Noten kürzer“ wirkt nur bei den alten Noten, Seidenglas zeigt immer die echte Länge */
function kglOn() { return S.set.kgl === undefined ? KGL_DEF : S.set.kgl === true; }
(function () { var el = $('tKGl'); if (!el) return; var sy = function () { el.classList.toggle('on', kglOn()); }; el.onclick = function () { S.set.kgl = !kglOn(); saveSettings(); sy(); dirty(); }; sy(); })();
(function () { var el = $('tCNah'); if (!el) return; var sy = function () { el.classList.toggle('on', S.set.cnah === true); }; el.onclick = function () { S.set.cnah = S.set.cnah !== true; AV.near = false; AV.nearT = null; saveSettings(); sy(); dirty(); }; sy(); })();
/* 14.12. Referenz-Bühne (große Klaviatur in Perspektive): Schalter Standard aus, an nur nach Marvins Okay */
/* Paket U 17.12. (Handy-Messung Planer: Ladebild 20 Bilder pro Sekunde, ein 581-ms-Bild, davon 278 ms Fingergewichte aus ktrefh.js): die Handbilder und ihre Vorarbeit
   erst nach dem Ladebild im Leerlauf anstoßen, nicht während der Ladeanimation. Bis zum ersten Lied ist reichlich Zeit (Startseite oder Einführung liegen dazwischen). */
function refHStart() { if (weichOn()) KTHandWeich.start();   /* das Blatt der Hand davor lädt nur noch, wenn die weiche Hand auf diesem Gerät nicht geht (drawWholeHand) */
  else if (S.set.hspr === true && window.KTRefH) { if (S.set.hpart !== 'D') KTRefH.start(); /* 22.12.: das alte Sammelbild (344 KB, 32 Stellungen) braucht Hand D nur, wenn ihr Blatt fehlt */ if (S.set.hpart === 'A' || S.set.hpart === 'B' || S.set.hpart === 'C') KTRefH.parts.start(S.set.hpart); if (S.set.hpart === 'D' && KTRefH.whole) KTRefH.whole.start(); }
  /* 22.12.: das Programm der Bühne (950 KB) schon auf der Startseite im Leerlauf laden, nicht erst beim Antippen eines Stücks */
  if (S.set.stage3d && !window.KTStage3D) st3Load(); setTimeout(warmStep, 600); }
/* 22.12. (Marvin: „extrem flüssig und smooth“): das erste Öffnen eines Stücks hing kurz, weil Bühne, Grafikprogramme und Handteile erst in diesem Moment entstanden.
   Jetzt in kleinen Schritten vorher auf der Startseite, unsichtbar hinter ihr und nur, wenn gerade niemand tippt. Wer schneller ist als das Vorwärmen, öffnet wie bisher. */
var WARM = { i: 0, tap: 0, n: 0, on: false };
/* 26.12. (Hänger kurz nach dem Start, am S24 Ultra gemessen): Beim ersten Anschlag eines Stücks dauerte ein einzelnes Bild 22 bis 26 ms statt rund 6, genau
   ein Bild fehlte. Ursache: Alles, was erst ein Anschlag braucht (Aufblitzen der Taste, Funken, Ringe, gedrückte Taste samt Leuchten), entstand in diesem Bild
   zum ersten Mal. Jetzt zeichnet die App dieses Bild einmal vorab, solange das Stück noch steht: gleich nach dem Öffnen und spätestens beim Tipp auf Abspielen.
   Danach kommt sofort wieder das richtige Bild, zu sehen ist davon nichts. Einmal je Stück, Thema und Effektstufe. */
function stueckWarm() {
  try {
    if (S.demo || !v.paused || !S.set.stage3d || ST3.fail || PERF.test || P.active || !S.vnotes || !S.vnotes.length) return false;
    var id = S.songId + '|' + THM.key + '|' + ST3.lvl + '|' + (S.set.fxq || 0); if (WARM.st === id) return false;   /* schon geschehen: kostet bei jedem weiteren Abspielen nichts */
    if (stageCovered() || !st3Ready()) return false; WARM.st = id;
    var t0 = performance.now(), n1 = S.vnotes[0], vis0 = Object.assign({}, vis), nP = parts.length, fl = flashT.slice(), pT = prevT;
    try { WARM.hit = 1; prevT = n1.s - 0.02; TOV = n1.s + 0.03; frame(0.0001); }   /* fast ohne Zeitschritt: Hände und Kamera rücken dabei nicht merklich weiter */
    finally { WARM.hit = 0; TOV = null; prevT = pT; parts.length = Math.min(parts.length, nP); flashT.length = 0; for (var q = 0; q < fl.length; q++) if (fl[q] !== undefined) flashT[q] = fl[q]; for (var vk in vis) if (!(vk in vis0)) delete vis[vk]; Object.assign(vis, vis0); HL.force = true; }
    frame(0.0001); prevT = pT; dirty();
    (WARM.sms = WARM.sms || []).push(Math.round(performance.now() - t0));
    return true;
  } catch (e) { WARM.hit = 0; TOV = null; return false; }
}
['pointerdown', 'scroll', 'wheel', 'touchmove'].forEach(function (e) { window.addEventListener(e, function () { WARM.tap = performance.now(); }, { passive: true, capture: true }); });
function warmStep() {
  if (WARM.i > 6 || !S.set.stage3d || ST3.fail || /[?&]warm=0\b/.test(location.search)) return;
  if (!S.demo || !v.paused || PERF.test) return;   /* schon in einem Stück: dort zeichnet die Hauptschleife selbst */
  var Q = weichOn() ? { ok: KTHandWeich.ready() } : window.KTRefH && KTRefH.whole && S.set.hpart === 'D' ? KTRefH.whole.Q : null;
  if (document.hidden || !stageCovered() || $('sheet').style.display === 'block' || !$('isheet').hidden || !$('asheet').hidden || !$('cdlg').hidden || document.getElementById('splash') || !$('onb').hidden || performance.now() - WARM.tap < 900 || !window.KTStage3D || (Q && !Q.ok && !Q.fail)) { if (++WARM.n < 400) setTimeout(warmStep, 300); return; }
  var h = S.set.hands, vis0 = Object.assign({}, vis), t0 = performance.now(), tk = THM.key, lv0 = ST3.lvl, L0 = libList()[0], k1 = L0 ? themeKeyFor(L0.id) : 'glut';
  if (!KTT.THEMES[k1]) k1 = tk;
  try {
    WARM.on = true; THM.key = k1; setCols(themeColors(k1));   /* gleich in den Farben des Stücks, das am wahrscheinlichsten als Nächstes aufgeht (zuletzt gespielt, sonst das Beispiel) */
    if (WARM.i === 0) { if (st3Ready()) st3Hide(); }
    else { if (WARM.i === 1) S.set.hands = false; if (WARM.i === 6) ST3.lvl = 1; frame(0.016); st3Hide(); }   /* 25.12.: auch die sparsame Stufe ohne Leuchten einmal zeichnen. Sonst stand das Bild (im Testbrowser 2,7 s) genau dann, wenn das Handy schon kämpft und die App Effekte wegnimmt */
  } catch (e) { WARM.i = 99; } finally { WARM.on = false; ST3.lvl = lv0; HL.force = true; for (var vk in vis) if (!(vk in vis0)) delete vis[vk]; Object.assign(vis, vis0); S.set.hands = h; TOV = null; THM.key = tk; setCols(THM.cur || themeColors(tk)); }
  (WARM.ms = WARM.ms || []).push(Math.round(performance.now() - t0)); WARM.i++;
  setTimeout(function () { if (window.requestIdleCallback) requestIdleCallback(warmStep, { timeout: 1500 }); else warmStep(); }, 250);
}
(function refHLater() { if (document.getElementById('splash')) { setTimeout(refHLater, 250); return; } if (window.requestIdleCallback) requestIdleCallback(refHStart, { timeout: 2500 }); else setTimeout(refHStart, 600); })();
(function () { var el = $('tHSpr'); if (!el) return; el.classList.toggle('on', S.set.hspr === true); el.onclick = function () { S.set.hspr = S.set.hspr !== true; saveSettings(); el.classList.toggle('on', S.set.hspr); if (S.set.hspr && window.KTRefH) KTRefH.start(); dirty(); }; })();   /* echte Hände: Bilder früh laden, sonst zeigt der erste Takt die gezeichnete Hand */
/* Paket U 17.12. (Planer, Blindset 9: die Referenz hat volle Leisten): Schalter „Volle Bedienleiste“, seit 6.6.18 Standard an (Rückfall: Schalter in den Einstellungen). An: Tempo-Reihe, A-B-Schleife, Beenden und Beschriftungen
   unter den Knöpfen immer sichtbar, Zeit in der Schrift der Vorbilder, die Bühne wird dafür kürzer. Aus: genau die Leiste von 6.6.17. */
/* Planer 17.12.: die volle Leiste kürzt die Bühne nur oben (Himmel). Kamera, Tastenbreite, Handgröße und alle Hochformat-Grenzen rechnen mit der Bühnenhöhe ohne Leiste (FBAR.x = Mehrhöhe der Leiste),
   sonst fiel die Bühne unter die Hochformat-Schwelle und die Kamera zoomte auf etwa 13 Tasten. FBAR.on wird jedes Bild mit S.set.fullbar verglichen, damit ein Setzen zur Laufzeit sofort wirkt. */
var FBAR = { on: null, x: 0 };
function fbMeasure() { var r3 = document.querySelector('#controls .row3'); FBAR.x = FBAR.on && r3 && getComputedStyle(r3).display !== 'none' ? 76 : 0; }
function applyFullbar() { FBAR.on = S.set.fullbar !== false; document.body.classList.toggle('fullbar', FBAR.on); var el = $('tFullbar'); if (el) el.classList.toggle('on', FBAR.on); fbMeasure(); if (typeof AV !== 'undefined') AV.s = null; }
window.addEventListener('resize', function () { fbMeasure(); });
(function () { applyFullbar(); var el = $('tFullbar'); if (el) el.onclick = function () { S.set.fullbar = S.set.fullbar === false; saveSettings(); applyFullbar(); setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 30); };
  var eb = $('endbtn'); if (eb) eb.onclick = heimSanft; })();
(function () { var el = $('tRStage'); if (!el) return; el.classList.toggle('on', S.set.rstage === true); el.onclick = function () { S.set.rstage = S.set.rstage !== true; saveSettings(); el.classList.toggle('on', S.set.rstage); AV.s = null; dirty(); }; })();
$('sRM').onchange = function () { S.set.rm = this.value; saveSettings(); applyRM(); dirty(); };
$('sNameStyle').onchange = function () { S.set.nameStyle = this.value; saveSettings(); applyNameStyle(); renderTimelineLayer(); dirty(); };
$('sMode').onchange = function () { PS.mode = this.value; savePS(); };
$('tMetro2').onclick = function () { PS.metro = !PS.metro; savePS(); syncExtraUI(); };
$('tCount2').onclick = function () { PS.count = !PS.count; savePS(); syncExtraUI(); };
Array.prototype.forEach.call(document.querySelectorAll('.scats a'), function (a) { a.onclick = function (e) { e.preventDefault(); var t = document.querySelector(this.getAttribute('href')); if (t) t.scrollIntoView({ behavior: document.body.classList.contains('rm') ? 'auto' : 'smooth', block: 'start' }); }; });
(function () { var o = $('sTheme').onchange; $('sTheme').onchange = function () { o.call(this); thPrev(); }; var o2 = $('setbtn').onclick; $('setbtn').onclick = function () { o2.call(this); syncExtraUI(); }; })();
/* 14.12. (Masterprompt Referenzniveau, Abschnitt 1): Einstellungen in Ebenen. Erste Seite nur Thema, Grafik, Hände, Notennamen,
   Bedienungshilfen und Einstiege. Alle alten Zeilen und Schalter bleiben (gleiche ids), sie stehen nur auf Unterseiten.
   Grafikwahl Automatisch, Sparsam, Volle Effekte setzt nur die vorhandenen Schalter, keine Grafikwerte geändert. */
var GFXP = {
  auto: { fxq: 0, bloom: true, part: true, veil: true, refl: true, bgm: true, stars: true, vcol: true, vstar: true, vwet: true, fx: true },
  spar: { fxq: 1, bloom: true, part: false, veil: false, refl: false, bgm: false, stars: false, vcol: true, vstar: false, vwet: false, fx: true },
  voll: { fxq: 3, bloom: true, part: true, veil: true, refl: true, bgm: true, stars: true, vcol: true, vstar: true, vwet: true, fx: true }
};
function gfxNow() {
  for (var k in GFXP) { var p = GFXP[k], ok = true;
    for (var q in p) { var cur = q === 'fxq' ? (S.set.fxq || 0) : q === 'fx' ? !!S.set.fx : S.set[q] !== false; if (cur !== p[q]) { ok = false; break; } }
    if (ok) return k; }
  return '';
}
function gfxSet(k) {
  var p = GFXP[k]; if (!p) return;
  for (var q in p) S.set[q] = p[q];
  if (!S.set.fxq) ST3.lvl = 3; saveSettings(); syncExtraUI(); syncStageUI(); applySettingsUI(); syncSheetPages(); dirty();
}
function syncSheetPages() {
  var g = gfxNow();
  Array.prototype.forEach.call(document.querySelectorAll('#sGfx button'), function (b) { var on = b.dataset.g === g; b.classList.toggle('on', on); b.setAttribute('aria-checked', on ? 'true' : 'false'); });
  $('gfxinfo').textContent = g === 'auto' ? 'Passt die Effekte deinem Handy an' : g === 'spar' ? 'Weniger Funken, Schleier und Spiegelung, schont den Akku' : g === 'voll' ? 'Alle Effekte immer an' : 'Eigene Auswahl, einzeln unter „Weitere Anzeigeoptionen“';
  /* Dieses Stück: nur, wenn ein Stück geladen ist, und darin nur, was bei diesem Stück geht */
  var song = !S.demo && S.notes.length > 0, own = song && (!S.presetRev || !!S.presetWeg), vid = !!(v && v.videoWidth);
  $('navstueckw').style.display = song ? '' : 'none';
  var nm = songName().trim();
  $('navstueckt').textContent = nm ? nm : 'Erkennung, Video, Thema für dieses Lied';
  $('stkname').textContent = nm ? 'Gilt nur für „' + nm + '“.' : 'Gilt nur für das geladene Stück.';
  var show = function (id, on) { var el = $(id); if (el) { el = el.closest('.set'); if (el) el.style.display = on ? '' : 'none'; } };
  var pl = own ? pruefListe() : []; show('pruefen', own && !!S.file && pruefOn()); if ($('pruefinfo')) $('pruefinfo').textContent = !pl.length ? 'Jeden Ton antippen, Hand ändern, löschen oder neu setzen' : pl.length === 1 ? 'Bei 1 Stelle ist sich die App nicht sicher' : 'Bei ' + pl.length + ' Stellen ist sich die App nicht sicher';
  tonZeilen();
  if (window.KTMidiAus) KTMidiAus.zeile(song);   /* 30.12. Noten als Datei speichern (ktmidiaus.js, Schalter midi30) */
  show('sens', own && !!S.raw); show('reanalyze', own && !!S.file && S.erk !== 'm1'); show('vornoten', own && !!S.file && vorDa()); show('erkcopy', own); show('tVideo', vid); show('sSync', vid || (!!S.file && (parseInt(S.set.sync, 10) || 0) !== 0));   /* 26.12. (F37): ohne Video nur, solange noch ein Versatz steht (damit man ihn zurücknehmen kann) */ show('xopen', song);
  /* Alte Handstile nur, wenn sie in der aktiven Ansicht wirken */
  var spr = S.set.rstage === true && S.set.hspr === true, hon = !!S.set.hands;
  show('tHSpr', hon && S.set.rstage === true); show('rowhpart', hon && spr); show('sHandStyle', hon && !spr); show('tHThru', hon && !spr); show('t3dh', hon && !spr && !!S.set.stage3d);
  if ($('rowskin')) $('rowskin').style.display = hon && !spr && S.set.handStyle !== 'crystal' ? '' : 'none';
  show('tGhost', hon);
}
function sheetPage(pg) {
  var t = 'Einstellungen';
  Array.prototype.forEach.call(document.querySelectorAll('#sheet .spg'), function (el) { var on = el.dataset.pg === pg; el.hidden = !on; if (on) t = el.dataset.t; });
  $('stitle').textContent = t; $('sheet').dataset.pg = pg; syncSheetPages();
  if (pg === 'diag') beiseiteZeile();   /* 26.12. (Endprüfung 5): Zeile nur, wenn Lieder beiseiteliegen */
  var p = document.querySelector('#sheet .p'); if (p) p.scrollTop = 0;
}
Array.prototype.forEach.call(document.querySelectorAll('#sheet .snav'), function (b) { b.onclick = function () { sheetPage(this.dataset.go); }; });
Array.prototype.forEach.call(document.querySelectorAll('#sGfx button'), function (b) { b.onclick = function () { gfxSet(this.dataset.g); }; });
/* Über die App: Namensnennungen und die Lizenztexte im Wortlaut (die Dateien liegen neben der App, geladen beim Antippen) */
$('uebliz').addEventListener('toggle', function () {
  if (!this.open || $('uebl').children.length) return;
  $('ueblnoten').innerHTML = '<p><b>Notensätze</b>Mutopia-Projekt, bearbeitet und in Stufen gesetzt. ' + (window.KTSammlung ? KTSammlung.nennung() : '') + '. Diese fünf bearbeiteten Sätze stehen unter derselben Lizenz.</p>';
  [['Apache 2.0', 'LIZENZ-Apache-2.0'], ['Tonerkennung', 'LIZENZ-KlavierOhr'], ['Klavier-KI', 'LIZENZ-KlavierKI'], ['Hör-KI', 'LIZENZ-HoerKI'], ['Klavierklang', 'piano/LIZENZ'], ['Notensätze', 'beispiel/LIZENZEN'], ['three.js', 'LIZENZ-three'], ['Handmodell', 'LIZENZ-Handmodell'], ['Outfit', 'LIZENZ-Outfit'], ['Cormorant', 'LIZENZ-Cormorant'], ['Playfair', 'LIZENZ-Schrift-Playfair'], ['Bodoni', 'LIZENZ-Schrift-Bodoni'], ['Schibsted', 'LIZENZ-Schrift-Schibsted']].forEach(function (q) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = q[0]; b.setAttribute('aria-pressed', 'false'); $('uebl').appendChild(b);
    b.onclick = function () {
      var zu = b.classList.contains('on'), t = $('uebtxt'); Array.prototype.forEach.call($('uebl').children, function (x) { x.classList.toggle('on', x === b && !zu); x.setAttribute('aria-pressed', x === b && !zu ? 'true' : 'false'); });
      t.hidden = zu; if (zu) return; t.textContent = 'Wird geladen …'; t.scrollTop = 0;
      KTNetz.hol(q[1] + '.txt').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }).then(function (x) { if (b.classList.contains('on')) t.textContent = x; }).catch(function () { if (b.classList.contains('on')) t.textContent = 'Dafür braucht die App kurz Internet.'; });
    };
  });
});
$('gfxspar').onclick = function () { gfxSet('spar'); toast('Grafik steht auf Sparsam'); };
$('sclose').onclick = function () { if ($('sheet').dataset.pg && $('sheet').dataset.pg !== 'main') { sheetPage('main'); return; } $('sheet').style.display = 'none'; };
(function () { var o3 = $('setbtn').onclick; $('setbtn').onclick = function () { o3.call(this); sheetPage('main'); }; })();
/* Einstieg für andere Bildschirme (z. B. Lieder-Menü): Einstellungsblatt direkt auf einer Unterseite öffnen, ktSheet.open('stueck'). Seiten: main, stueck, ueben, anz, diag, about */
window.ktSheet = { open: function (pg) { $('setbtn').click(); sheetPage(pg || 'main'); } };
/* Schalter, die die Sichtbarkeit anderer Zeilen ändern, frischen die Seite auf */
(function () { var el = $('sHPart'); if (!el) return; el.value = S.set.hpart === 'A' || S.set.hpart === 'B' || S.set.hpart === 'C' || S.set.hpart === 'D' ? S.set.hpart : ''; el.onchange = function () { S.set.hpart = this.value; saveSettings(); if (this.value === 'D' && window.KTRefH && KTRefH.whole) KTRefH.whole.start(); else if (this.value && window.KTRefH && KTRefH.parts) KTRefH.parts.start(this.value); dirty(); }; })();   /* 14.12. Hände aus Teilen: Probe, Standard aus bis Marvins Okay */
['tHands', 'tRStage', 'tHSpr', 't3d', 'sHandStyle'].forEach(function (id) { var el = $(id); if (!el) return; el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'click', function () { setTimeout(syncSheetPages, 0); }); });
['tBloom', 'tPart', 'tVeil', 'tRefl', 'tBgMove', 'tStars', 'tVCol', 'tVStar', 'tVWet', 'tFx', 'sFxq'].forEach(function (id) { var el = $(id); if (!el) return; el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'click', function () { setTimeout(syncSheetPages, 0); }); });
try { matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', applyRM); } catch (e) {}
applyRM(); applyNameStyle(); syncExtraUI();

/* ============ RESONANCE: Startzustände ============ */
var RESTORE = null, IMPCRASH = false;
function saveLast() {
  try {
    localStorage.setItem('kt:lastActive', String(Date.now()));
    var home = $('empty').style.display !== 'none';
    localStorage.setItem('kt:lastView', JSON.stringify(home || S.demo || !S.songId ? { home: 1, at: Date.now() } : { id: S.songId, t: +T().toFixed(2), at: Date.now() }));
  } catch (e) {}
}
/* 12.12. (Import härten, Akku): Beim Verlassen der App liefen Video, Ton und Mikrofon weiter und der Bildschirm blieb an.
   Jetzt: anhalten, Mikrofon aus, Bildschirm darf wieder ausgehen. Zurück in der App tippt man selbst wieder auf Abspielen. */
function bgPause() { try { countInStop(); if (!v.paused) v.pause(); if (M.on) micStop(); if (P.active) pracStop(); if (MET.ctx && MET.ctx.state === 'running') MET.ctx.suspend(); } catch (e) {} awakeSet(false); }
/* 13.12.: beim Anhalten und Springen keine schon geplanten Metronom-Klicks mehr nachklingen lassen (Einzählen ausgenommen, das läuft bei angehaltenem Video) */
v.addEventListener('pause', function () { if (!MET.cnt) clicksStop(); });
v.addEventListener('seeking', function () { if (!MET.cnt) clicksStop(); });
/* Bildschirm nur wach halten, solange gespielt wird oder das Mikrofon hört; nach 2 Minuten Pause darf er ausgehen */
function awakeSync() {
  AWK = AWK || { on: null, t: 0 }; clearTimeout(AWK.t);
  if (document.hidden) { awakeSet(false); return; }
  /* während eines Imports immer wach (sonst geht der Bildschirm bei langen Stücken aus und Android hält die Analyse an) */
  if ($('busy').style.display === 'flex' && !$('busy').classList.contains('bkfail')) { awakeSet(true); return; }
  if ($('empty').style.display !== 'none') { awakeSet(false); return; }
  if (!v.paused || M.on) { awakeSet(true); return; }
  AWK.t = setTimeout(function () { if (v.paused && !M.on) awakeSet(false); }, 120000);
}
['play', 'playing', 'pause', 'ended'].forEach(function (ev) { v.addEventListener(ev, awakeSync); });
document.addEventListener('visibilitychange', function () { if (document.hidden) { saveLast(); if (BK.ld) BK.ld.stop(); bgPause(); } else { awakeSync(); try { localStorage.setItem('kt:lastActive', String(Date.now())); } catch (e) {} if ($('busy').style.display === 'flex' && BK.ld) BK.ld.start(); } });
window.addEventListener('pagehide', saveLast);
setInterval(function () { if (!document.hidden) saveLast(); }, 20000);
/* 6.5.8 (Marvin 12.12., Handy im WLAN mit VPN: „wieso bin ich angeblich offline“): Hauptursache war die Gestaltung (.offl[hidden] fehlte, Meldung stand immer da). Dazu: navigator.onLine und die online/offline-Ereignisse
   sind in der Android-WebView unzuverlässig (mit VPN meldet Android der WebView teils „kein Netz“, obwohl alles geht). Die Meldung kommt
   deshalb nur noch, wenn ein echter kleiner Abruf vom eigenen Server zweimal hintereinander scheitert. Läuft am Start, beim Zurückkehren
   in die App und bei jedem Netzwechsel; solange „offline“ gilt, alle 15 s erneut, damit die Meldung von selbst verschwindet. */
var NET = { off: false, busy: null, timer: 0 };
function netProbe() {
  return new Promise(function (res) {
    var done = false, ac = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { if (done) return; done = true; if (ac) ac.abort(); res(false); }, 5000);
    /* HEAD geht am Service Worker vorbei (der nimmt nur GET) und lädt keinen Inhalt; jede Antwort des Servers heißt: erreichbar */
    fetch('manifest.webmanifest?net=' + Date.now(), { method: 'HEAD', cache: 'no-store', signal: ac ? ac.signal : undefined })
      .then(function () { if (!done) { done = true; clearTimeout(to); res(true); } }, function () { if (!done) { done = true; clearTimeout(to); res(false); } });
  });
}
function netSet(off) {
  NET.off = off; window.ktNetOff = off;
  var o = $('offl'); if (o) o.hidden = !off;
  clearTimeout(NET.timer); if (off) NET.timer = setTimeout(function () { if (!document.hidden) netCheck(); else NET.timer = 0; }, 15000);
}
function netCheck() {
  if (!/^https?:$/.test(location.protocol)) return Promise.resolve();
  if (NET.busy) return NET.busy;
  NET.busy = netProbe().then(function (ok) {
    return ok ? true : new Promise(function (r) { setTimeout(r, 1500); }).then(netProbe);
  }).then(function (ok) { NET.busy = null; netSet(!ok); }, function () { NET.busy = null; });
  return NET.busy;
}
window.ktNetCheck = netCheck;
window.addEventListener('online', function () { netSet(false); netCheck(); });
window.addEventListener('offline', function () { netCheck(); });
document.addEventListener('visibilitychange', function () { if (!document.hidden) netCheck(); });
netCheck();
/* 30.12. (Paket Start, Schalter start30 an, Rückfall ?start30=0): der erste Ton zuerst, ktstart.js bekommt hier, was es braucht */
if (window.KTStart) KTStart.start({ el: $('onb'), an: function () { return S.set.start30 !== false; }, ico: ICO, zeile: $('onbagain').parentNode.querySelector('small'),
  neu: (function () { try { return !localStorage.getItem('kt:onb'); } catch (e) { return true; } })(), schliessen: onbClose, elise: openBeispiel, erklaert: function () { merk('kt:mikerkl', '1'); merk('kt:ohnemik', null); if (midiAn()) { S.set.midi = false; saveSettings(); } },
  stufe: function (l) { var st = null; try { st = localStorage.getItem('kt:level'); } catch (e) {} if (!st || l > 1) document.querySelector('#onblvl button[data-l="' + l + '"]').click(); },
  lektion: function (wie) { if (window.KTLektion && KTLektion.an()) KTLektion.oeffnen(0, wie); else openBeispiel(); },
  kabelDa: midiAn, kabel: function () { if (!window.KTMidi || !KTMidi.da()) return Promise.reject(new Error('kein MIDI')); S.set.midi = true; saveSettings(); return KTMidi.verbinden().then(function (N) { midiZeile(); return N.length; }); }
});
(function startFlow() {
  if (window.KTSplash) KTSplash.status('Spielumgebung wird vorbereitet …');
  var prevVer = null, onbSeen = true, lv = null, hasData = false;
  try {
    prevVer = localStorage.getItem('kt:ver'); localStorage.setItem('kt:ver', VERSION);
    hasData = libList().length > 0 || !!localStorage.getItem(SKEY) || !!localStorage.getItem('kt:days');
    onbSeen = !!localStorage.getItem('kt:onb') || hasData; if (onbSeen) localStorage.setItem('kt:onb', '1');
    lv = readObj('kt:lastView');
    /* 12.12.: Import wurde unterbrochen (Seite abgestürzt oder App beendet): nicht automatisch wieder öffnen, sonst droht eine Absturzschleife */
    if (/[?&]neustart=1/.test(location.search)) lv = null;   /* nach Absturz der Seite nichts automatisch wieder öffnen */
    var imp = readObj('kt:importing');
    if (imp && imp.id) {
      localStorage.removeItem('kt:importing');
      var hasN = false; try { var dd = JSON.parse(localStorage.getItem('kt:song:v7:' + imp.id) || 'null'); hasN = !!(dd && dd.n && dd.n.length); } catch (e2) {}
      if (lv && lv.id === imp.id) lv = null;
      if (imp.neu && !hasN) { libSave(libList().filter(function (x) { return x.id !== imp.id; })); libPurge(imp.id); }
      IMPCRASH = true;
    }
  } catch (e) {}
  var warm = !!(window.KTSplash && KTSplash.warm);
  homeOn(true); homeView('home');
  var hm = document.querySelector('#hbrand .rmark');
  var after = function () {
    if (hm) hm.style.visibility = '';
    if (!onbSeen) { if ($('onb').hidden) onbOpen(); return; }
    setTimeout(speicherProbe, 2600);
    libProbeGut();   /* der Start mit wieder aufgenommenen Liedern kam durch */
    if (IMPCRASH) setTimeout(function () { toast('Der letzte Import wurde nicht fertig. Wähle das Video nochmal. Bricht er wieder ab, ist das Video zu groß für den freien Speicher, nimm dann ein kürzeres.', 'OK'); }, 600);
    if (OHNEBIB) {
      var ohneN = ohneFest(), ohneT = OHNEBIB === 2 ? 'Gestartet ohne deine Lieder. Sie sind weiter gespeichert.' : ohneN === 1 ? 'Gestartet ohne ein Lied, bei dem etwas nicht stimmt. Es ist weiter gespeichert, deine anderen Lieder sind da.' : ohneN > 1 ? 'Gestartet ohne ' + ohneN + ' Lieder, bei denen etwas nicht stimmt. Sie sind weiter gespeichert, deine anderen Lieder sind da.' : '';
      try { history.replaceState(history.state, '', location.pathname + location.search.replace(/([?&])ohnebib=\d&?/, '$1').replace(/[?&]$/, '') + location.hash); } catch (e) {}   /* gilt nur für diesen einen Start */
      if (ohneT) setTimeout(function () { toast(ohneT); }, 1200);
    }
    else if (prevVer && prevVer !== VERSION) setTimeout(function () { toast('Aktualisiert auf ' + VERSION + '. Deine Stücke, Sterne und Einstellungen sind erhalten.'); }, 300);
    if (warm && !(window.KTTeilen && KTTeilen.wartet) && lv && lv.id && Date.now() - lv.at < 30 * 60e3 && libList().some(function (x) { return x.id === lv.id; })) { RESTORE = { id: lv.id, t: typeof lv.t === 'number' && isFinite(lv.t) && lv.t > 0 ? lv.t : 0 };   /* 26.12.: Unsinn in kt:lastView (Zeit kein Zahlenwert) warf beim Spulen einen Fehler */ libOpen(lv.id); }
  };
  if (window.KTSplash) KTSplash.done({
    markTo: function () { return onbSeen ? hm : null; }, wordTo: function () { return onbSeen ? $('hword') : null; },
    before: function () { if (hm && onbSeen) hm.style.visibility = 'hidden'; if (!onbSeen) onbOpen(); },
    after: after
  });
  else after();
})();
/* 12.12. (Verkaufsreife Punkt 9): Mikrofon-Test und einfache Ansicht sind Werkzeuge zum Fehlersuchen und stehen nicht offen in den Einstellungen.
   Freischalten: 7 Mal schnell auf die Versionszeile tippen (nochmal 7 Mal blendet sie aus).
   13.12. (6.6.1, Marvin): Leistungstest und Leistungsanzeige stehen wieder offen in den Einstellungen, Marvin misst damit am Handy. */
(function () {
  var n = 0, t = 0, row = $('ver') && $('ver').parentNode, sh = $('sheet');
  try { if (localStorage.getItem('kt:dev') === '1') sh.classList.add('devon'); } catch (e) {}
  if (!row) return;
  row.addEventListener('click', function () {
    var now = Date.now(); n = now - t < 900 ? n + 1 : 1; t = now;
    if (n < 7) return; n = 0;
    var on = !sh.classList.contains('devon'); sh.classList.toggle('devon', on);
    try { if (on) localStorage.setItem('kt:dev', '1'); else localStorage.removeItem('kt:dev'); } catch (e) {}
    toast(on ? 'Entwicklerbereich eingeblendet' : 'Entwicklerbereich ausgeblendet');
  });
})();
/* 12.12. (Import härten): Android-Hülle ruft ktBg beim Verlassen der App und lädt nach einem Speicher-Absturz mit ?neustart=1 neu */
window.ktBg = bgPause;
/* 30.12. (Paket Teilen): geteilte Dateien gehen denselben Weg wie die Dateiauswahl. ktteilen.js bekommt hier nur, was es dafür braucht */
if (window.KTTeilen) KTTeilen.start({
  auf: function (f) { openFile(f); }, toast: function (t) { toast(t); }, midi: midiDateiAn,
  frage: confirmDlg, frageRuf: function () { return $('cyes').onclick; }, frageOffen: function (r) { return !$('cdlg').hidden && $('cyes').onclick === r; },
  frei: function () { return !document.getElementById('splash') && $('onb').hidden && $('cdlg').hidden && !(BLAETTER.some(function (b) { return b.id === 'xsheet' && b.da(); })); },
  laeuft: function () {
    var b = $('busy');
    if ((window.KTExport && KTExport.state.busy) || MR.on) return 'aufnahme';
    if ((b.style.display === 'flex' && !b.classList.contains('bkok') && !b.classList.contains('bkfail')) || (IMP.f && IMP.midi && $('igo').disabled)) return 'import';
    return P.active || M.on || MET.cnt ? 'ueben' : '';
  },
  beenden: function () {
    var b = $('busy');
    if (window.KTExport && KTExport.state.busy && KTExport.state.stop) KTExport.stop(false);
    if (b.style.display === 'flex') { if (b.classList.contains('bkok')) { if (BK.zu) BK.zu(); } else if (b.classList.contains('bkfail')) busyLeave(); else busyAbbruch(true); }
    countInStop(); if (M.on) micStop(); if (P.active) pracStop(); if (!S.demo && !v.paused) v.pause();
    if (IMP.f) { closeImport(); IMP.f = null; LIBWEG = null; }
    BLAETTER.forEach(function (x) { if (!x.frei && !/^(cdlg|busy|onb|xsheet|isheet)$/.test(x.id || '')) for (var i = 0; i < 3 && (x.da ? x.da() : blattSicht(x)); i++) x.zu(); });
  }
});
/* Prüfhilfe für die Testskripte (wie window.__kt) */
window.__ktImp = { buildFromRaw: buildFromRaw, awake: function () { return AWK.on; }, libRemove: libRemove, saveSong: saveSong, showHome: showHome, play: play, analyze: analyze, libOpen: libOpen };
/* Neustart nach Absturz der Seite: Adresse aufräumen; die Meldung kommt nur, wenn wirklich ein Import lief (Merkzeichen kt:importing) */
if (/[?&]neustart=1/.test(location.search)) { try { history.replaceState(null, '', location.pathname); } catch (e) {} }
window.__hzb = HZB;
if (window.KTKlang) KTKlang.start({ v: v, T: T, an: function () { return klangAn() && !TONAUS; }, noten: function () { return S.notes; }, ped: function () { return S.ped; }, sagen: function (t) { toast(t); }, stueck: function () { return S.file; }, da: function () { return !document.hidden && !document.body.classList.contains('home-on'); }, ton: function () { tonAus(TONAUS); } });
window.KTCore = { progUm: progUm, ton: function (m) { if (m === undefined) return TONAUS; tonAus(m); }, stufe: stufeSetzen, songName: songName, S: S, v: v, cv: cv, T: T, seekDisp: seekDisp, setFocus: setFocus, toast: toast, dirty: dirty, pracStop: pracStop, libNeu: function () { renderLib(); if (HV !== 'home') homeView(HV); }, libLies: libLies,
  /* Videoaufnahme (ktexport.js): Ebenen der Bühne, feste Pixeldichte und ein Aufruf direkt nach jedem gezeichneten Bild (dann ist das Bild der Grafikchip-Bühne noch lesbar) */
  layers: function () { return [ST3.on && ST3.cv, HL.gap, cv].concat(window.KTAkkord ? KTAkkord.flaechen() : []); }, stagePr: function (pr) { HL.xpr = pr || 0; HL.force = true; if (window.KTStage3D) KTStage3D.probe({ pr: pr ? pr / Math.min(pr, 2) : 1 }); dirty(); }, post: function (fn) { POSTF = fn || null; } };
window.__kt = { libList: libList, libSave: libSave, warm: WARM, takt: TAKT, taktSkip: taktSkip, uhr: function () { return UHR.off || UHR.t == null ? v.currentTime : UHR.t; }, applyVP20: applyVP20, VP20: VP20, RSTP: RSTP, RSTV: RSTV, RSTW: RSTW, RSTG: RSTG, keyU: keyU, gpHL: gpHL, gpCls: gpCls, hw: HW, lr: LR, hwDecide: hwDecide, hands: function () { return hands; }, REFH: REFH, setNotes: function (n) { S.notes = n; finishNotes(true); dirty(); }, set3d: function (on) { S.set.stage3d = !!on; dirty(); }, st3: ST3, setTheme: function (k) { S.set.theme = k; applyTheme(true); }, themeKey: function () { return THM.key; }, perf: PERF, setShd: function (x, y) { SHD = x == null ? null : [x, y]; }, dbgPlan: function (hk, t0, t1) { var B = handPlans()[hk]; return B.filter(function (b) { return b.t1 >= t0 && b.t0 <= t1; }).map(function (b) { return { t0: b.t0, t1: b.t1, P: +b.P.toFixed(2), j0: +b.j0.toFixed(2), j1: +b.j1.toFixed(2), oct: b.oct, dep: +b.dep.toFixed(2), arr: +b.arr.toFixed(2), n: b.ev.length }; }); }, dbgPose: function (hk, T) { var sd = hk === 'R' ? 1 : -1; var tg = T.map(function (q) { var yr = keyYR(q[1], q[0] - 1); return { i: q[0] - 1, w: 1, x: keyU(q[1]), xb: keyXb(q[1]), ya: yr[0], yb: yr[1], n: { p: q[1] } }; }); var Xp = tg.reduce(function (s, g) { return s + g.x; }, 0) / tg.length; var so = poseFor(tg, Xp, sd, 1.5, true); return { so: so, f: tg.map(function (g) { var r = fingerTo(g.i, g.x, g.ya, g.yb, so.X, so.Y, so.a, sd, null, g.xb); return [g.i + 1, +r.r.toFixed(2), +r.th.toFixed(2), HAND.thA[g.i].toFixed(2) + '..' + HAND.thB[g.i].toFixed(2), +(r.ln / HAND.L[g.i]).toFixed(2), +r.y.toFixed(2)]; }) }; }, av: function (t) { return { v: autoView(t), AV: JSON.parse(JSON.stringify(AV)), fall: S.set.fall, vn: (S.vnotes || []).filter(function (n) { return n.s < t + 5; }).map(function (n) { return [n.s, n.p, n.h]; }).slice(0, 8) }; }, FP: FP, refinger: function (o) { for (var k in o) FP[k] = o[k]; HPL.sig = ''; handPlans(); return S.notes.map(function (n) { return n.hf || 0; }); }, handStyle: function (st) { HSTY = st; HAND = buildHand(st); HPL.sig = ''; ['L', 'R'].forEach(function (k) { var o = hands[k]; o.X = null; o.fg = null; o.sol = null; o.optKey = null; }); dirty(); }, plans: function () { return handPlans(); }, hf: function () { return { HAND: HAND }; }, ui: { busy: busy, showRes: showRes, showHome: showHome, toast: toast, hitFx: hitFx, openPractice: openPractice, micShow: micShow }, P: P, SEC: function () { return SEC; }, pracStart: pracStart, pracFinish: pracFinish, beatGrid: beatGrid, libList: libList, fixHands: fixHands, M: M, S: S, openFile: openFile, dirty: dirty, setFocus: setFocus, vis: vis, setFade: function (f) { FADE = f; }, stepAt: function (t, dt) { TOV = t; nowS += dt; frame(dt); TOV = null; }, cam: function () { return AV; } };
window.__kt.bk = BK; window.__kt.sperre = hintergrundSperre; window.__kt.hh = HH; window.__kt.lektFalsch = lektFalsch; window.__kt.hhZeigen = hhZeigen; window.__kt.hero = HERO; window.__kt.heroSpaet = heroSpaet; window.__kt.heroZeit = heroZeit; window.__kt.blaetter = BLAETTER;   /* 26.12.: Stand des Import-Fensters für tests/rundum (Schonfrist und Rückfrage von „Abbrechen“) */
})();

/* 24.12. In den Einstellungen und im Üben-Blatt schaltet die ganze Zeile, nicht nur der kleine Schalter am Rand */
['sheet', 'psheet'].forEach(function (id) {
  var b = document.getElementById(id); if (!b) return;
  b.addEventListener('click', function (e) {
    var r = e.target.closest && e.target.closest('.set'); if (!r || e.target.closest('button,a,input,select')) return;
    var w = r.querySelectorAll('.sw'); if (w.length === 1 && r.querySelectorAll('button,a,input,select').length === 1) w[0].click();
  });
});

/* Regler zeigen ihren Füllstand (für die leuchtende Spur in den Einstellungen) */
(function () {
  function fill(r) { var mn = +r.min || 0, mx = +r.max || 100; r.style.setProperty('--fill', ((+r.value - mn) / Math.max(1e-9, mx - mn) * 100) + '%'); }
  Array.prototype.forEach.call(document.querySelectorAll('#sheet input[type=range]'), function (r) { fill(r); r.addEventListener('input', function () { fill(r); }); });
  var sh = document.getElementById('sheet'); if (sh) new MutationObserver(function () { Array.prototype.forEach.call(sh.querySelectorAll('input[type=range]'), fill); }).observe(sh, { attributes: true, attributeFilter: ['class', 'style'] });
})();

/* Lieder: Suche und Sortierung erst auf Tipp auf die Lupe (Kopf wie im Referenzbild) */
(function () {
  var b = document.getElementById('lsearchbtn'), sec = document.getElementById('v-lib'); if (!b || !sec) return;
  b.onclick = function () {
    var on = !sec.classList.contains('lsearch'), q = document.getElementById('lq'); sec.classList.toggle('lsearch', on); b.setAttribute('aria-expanded', on);
    if (on) setTimeout(function () { if (q) q.focus(); }, 60);
    else if (q && q.value) { q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); }   /* 26.12.: beim Schließen der Suche blieb die Liste gefiltert, ohne dass man sah warum */
  };
})();
