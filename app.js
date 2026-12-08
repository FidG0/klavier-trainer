(function () {
'use strict';
var VERSION = '3.5.9';
var $ = function (id) { return document.getElementById(id); };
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
  step: svg('<circle cx="12" cy="12" r="8.5"/><path d="M10 9v6M14 9v6"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/>'),
  back: svg('<path d="M15 5l-7 7 7 7"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  handR: svg('<path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'),
  handL: svg('<g transform="translate(24 0) scale(-1 1)"><path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>'),
  hands: svg('<g stroke-width="3.6" transform="translate(12 5.5) scale(-.5 .5)"><path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g><g stroke-width="3.6" transform="translate(12 5.5) scale(.5)"><path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>'),
  star: '<svg viewBox="0 0 24 24"><path d="M12 2.6l2.85 5.9 6.45.86-4.72 4.48 1.2 6.4L12 17.1l-5.78 3.14 1.2-6.4L2.7 9.36l6.45-.86z" fill="currentColor"/></svg>',
  loop: svg('<path d="M17 3l3 3-3 3"/><path d="M20 6H9a5 5 0 0 0-5 5"/><path d="M7 21l-3-3 3-3"/><path d="M4 18h11a5 5 0 0 0 5-5"/>')
};
Array.prototype.forEach.call(document.querySelectorAll('[data-i]'), function (el) { el.insertAdjacentHTML('afterbegin', ICO[el.dataset.i] || ''); });
function setPlayIcon(paused) { $('play').innerHTML = paused ? ICO.play : ICO.pause; }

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
var NAMES = ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'B', 'H'];
function mixc(a, b, t) { return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)]; }
function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
var WHITE = [255, 255, 255], BLACK = [0, 0, 0];
var COLS = {
  R: { rgb: [93, 185, 255] }, L: { rgb: [255, 160, 76] }
};
['R', 'L'].forEach(function (k) {
  var c = COLS[k]; c.light = mixc(c.rgb, WHITE, 0.55); c.dark = mixc(c.rgb, BLACK, 0.45); c.mid = mixc(c.rgb, BLACK, 0.2);
});

/* ============ Zustand ============ */
var S = {
  notes: [], events: [], vnotes: [], vevents: [], range: { lo: 14, hi: 34 }, raw: null, file: null, key: '', name: '',
  maxDur: 1, A: null, B: null, loopOn: false, stepOn: false, stopAt: null, speed: 1, focus: 'B', demo: true, backend: '',
  set: { sens: 50, fall: 2.2, hands: true, fing: false, names: true, fx: true, ghost: false, video: false, width: 'auto', sync: 0 }
};
var SKEY = 'kt:settings:v3';
try { var ss = JSON.parse(localStorage.getItem(SKEY) || 'null'); if (ss) for (var k in ss) S.set[k] = ss[k]; } catch (e) {}
S.set.fing = false;
function saveSettings() { try { localStorage.setItem(SKEY, JSON.stringify(S.set)); } catch (e) {} }
function fmt(t, d) {
  if (t == null || isNaN(t)) return '-';
  var m = Math.floor(t / 60), s = t - m * 60;
  return m + ':' + (s < 10 ? '0' : '') + s.toFixed(d == null ? 1 : d);
}
var toastT = null;
function toast(msg, action, fn) {
  var el = $('toast'); el.textContent = msg;
  if (action) { var b = document.createElement('button'); b.textContent = action; b.onclick = function () { el.style.display = 'none'; if (fn) fn(); }; el.appendChild(b); }
  el.style.display = 'block'; clearTimeout(toastT);
  toastT = setTimeout(function () { el.style.display = 'none'; }, action ? 9000 : 3600);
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

/* ============ Datei laden ============ */
var objUrl = null;
function openFile(f) {
  if (!f) return;
  if (objUrl) URL.revokeObjectURL(objUrl);
  objUrl = URL.createObjectURL(f);
  v.src = objUrl; v.playbackRate = 1; S.speed = 1;
  S.noPreset = false; S.demo = false; S.file = f; S.name = f.name; S.key = 'kt:song:v7:' + f.name + ':' + f.size;
  S.notes = []; S.raw = null; S.A = S.B = null; S.loopOn = false; S.stepOn = false; S.stopAt = null; S.focus = 'B';
  $('fname').textContent = prettyName(f.name); S.songId = f.name + ':' + f.size; SEC = []; if (P.active) pracStop(); libAdd(f);
  $('empty').style.display = 'none'; stopDemo(); ktAwake(true);
  captureThumb(objUrl, S.songId);
  syncSpeedUI(); applyFocusUI();
  if (loadSong()) { toast('Gespeicherte Noten geladen'); finishNotes(false); }
  else { finishNotes(false); analyze(); }
  dirty();
}
function saveSong() {
  if (S.demo) return;
  try {
    localStorage.setItem(S.key, JSON.stringify({
      v: 2, n: S.notes.map(function (n) { return [+n.s.toFixed(3), +n.e.toFixed(3), n.p, +n.a.toFixed(2), n.h, n.f, n.hx ? 1 : 0]; }), A: S.A, B: S.B
    }));
  } catch (e) {}
}
function loadSong() {
  try {
    var d = JSON.parse(localStorage.getItem(S.key) || 'null');
    if (!d || !d.n || !d.n.length) return false;
    S.notes = d.n.map(function (r) { return { s: r[0], e: r[1], p: r[2], a: r[3], h: r[4], f: r[5], hx: !!r[6] }; });
    S.A = d.A; S.B = d.B; return true;
  } catch (e) { return false; }
}

/* ============ Analyse (KI-Tonerkennung) ============ */
var BACKEND_TXT = { video: 'aus den Video-Blöcken', wasm: 'schneller Rechenweg', gpu: 'Grafikchip', gpu2: 'Grafikchip (sicherer Modus)', cpu: 'Prozessor (langsam)' };
function busy(on, head, txt, p) {
  $('busy').style.display = on ? 'flex' : 'none';
  if (head) $('busyh').textContent = head;
  if (txt != null) $('busytxt').textContent = txt;
  if (p != null) $('barfill').style.width = Math.round(p * 100) + '%';
  if (on) { $('busyerr').style.display = 'none'; $('busybtns').style.display = 'none'; $('bar').style.display = 'block'; }
}
function busyFail(msg) {
  busy(true, 'Das hat nicht geklappt', 'Du kannst es nochmal versuchen. Falls es wieder scheitert, schick mir den Text unten.', 0);
  $('bar').style.display = 'none'; $('busyerr').textContent = msg; $('busyerr').style.display = 'block'; $('busybtns').style.display = 'flex';
}
$('busyretry').onclick = function () { analyze(); };
$('busyclose').onclick = function () { busy(false); };
function loadScript(src) {
  return new Promise(function (res, rej) {
    var s = document.createElement('script'); s.src = src; s.onload = res;
    s.onerror = function () { rej(new Error('Konnte ' + src + ' nicht laden')); };
    document.head.appendChild(s);
  });
}
function ensureEngine() {
  if (window.BP) return Promise.resolve();
  return loadScript('model-data.js').then(function () { return loadScript('bp.bundle.js'); });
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
  songsP = songsP || loadScript('songs.js').catch(function () {});
  return songsP.then(function () {
    var L = window.KT_SONGS || [];
    for (var i = 0; i < L.length; i++) if (Math.abs(L[i].dur - dur) < 0.35) return L[i];
    return null;
  });
}
function analyze() {
  var f = S.file; if (!f) return;
  busy(true, 'Die KI hört zu', 'Datei wird gelesen …', 0.02);
  var t0 = Date.now();
  f.arrayBuffer().then(function (ab) {
    busy(true, null, 'Ton wird entschlüsselt …', 0.08);
    return decode(ab);
  }).then(function (buf) {
    return findPreset(buf.duration).then(function (p) {
      if (p) { S.preset = p; return null; }
      if (!isVideoFile(S.file)) return buf;
      /* Falling-Notes-Video? Dann Noten direkt aus den Bildern lesen */
      return scanVideo(buf).then(function (r) {
        if (r && r.notes.length >= 30) { S.scan = r; return null; }
        return buf;
      });
    });
  }).then(function (buf) {
    if (!buf) return null;
    busy(true, null, 'Ton wird vorbereitet …', 0.14);
    var len = Math.max(1, Math.ceil(buf.duration * 22050));
    var oc = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, len, 22050);
    var src = oc.createBufferSource(); src.buffer = buf; src.connect(oc.destination); src.start();
    return new Promise(function (res, rej) {
      var p = oc.startRendering(); if (p && p.then) p.then(res, rej); else oc.oncomplete = function (e) { res(e.renderedBuffer); };
    });
  }).then(function (out) {
    if (!out) return null;
    busy(true, null, 'KI-Modell wird geladen …', 0.18);
    return ensureEngine().then(function () {
      var bk = '';
      return window.BP.transcribe(out.getChannelData(0), {}, function (p) {
        var left = p > 0.06 ? Math.round((Date.now() - t0) / 1000 * (1 - p) / p) : null;
        busy(true, null, 'Töne werden erkannt: ' + Math.round(p * 100) + '%' + (left != null && left > 4 ? ' (noch etwa ' + left + ' s)' : '') + (bk ? '\n' + bk : ''), 0.2 + 0.72 * p);
      }, function (id) { S.backend = id; bk = 'Rechenweg: ' + (BACKEND_TXT[id] || id); busy(true, null, 'KI-Modell wird gestartet …\n' + bk); });
    });
  }).then(function (res) {
    if (!res && S.scan) {
      var sc = S.scan; S.scan = null; S.raw = null; S.backend = 'video';
      S.notes = sc.notes.map(function (n) { return { s: n.s, e: n.e, p: n.p, a: 0.9, h: n.h || null }; });
      finishNotes(true); saveSong(); busy(false);
      toast(S.notes.length + ' Töne aus dem Video gelesen' + (sc.hands === 'video' ? ', Hände aus dem Video' : sc.hands === 'color' ? ', Hände nach Farbe' : ''));
      return 'done';
    }
    if (!res && S.preset) {
      var p = S.preset; S.preset = null; S.raw = null; S.backend = 'video'; $('fname').textContent = p.name;
      S.notes = p.n.map(function (r) { return { s: r[0], e: r[1], p: r[2], a: 0.9, h: r[3] || null, fe: r[4] || 0, hx: !!r[5] }; });
      finishNotes(true); saveSong(); busy(false);
      toast(S.notes.length + ' Töne exakt aus den Video-Blöcken gelesen'); return 'done';
    }
    S.raw = res; S.backend = res.backend;
    busy(true, null, 'Hände und Finger werden zugeordnet …', 0.95);
    return new Promise(function (r) { setTimeout(r, 30); });
  }).then(function (r) {
    if (r === 'done') return;
    buildFromRaw(); busy(false);
    if (!S.notes.length) toast('Keine Töne gefunden. Erhöhe die Empfindlichkeit in den Einstellungen.');
    else toast(S.notes.length + ' Töne erkannt' + (window.innerHeight > window.innerWidth ? '. Tipp: Quer halten für größere Tasten' : ''));
  }).catch(function (err) {
    busyFail((err && err.message ? err.message : String(err)) + '\n(Version ' + VERSION + ')');
  });
}

/* ============ Noten direkt aus dem Video lesen (Falling-Notes-Stil) ============ */
function prettyName(n) {
  n = String(n || '').replace(/\.[a-z0-9]{2,4}$/i, '').replace(/^[0-9a-f]{6,}[-_ ]+/i, '').replace(/_+/g, ' ').replace(/\s+-\s+|\s*-\s*-\s*/g, ' – ').replace(/\s{2,}/g, ' ').trim();
  return n || 'Klavierstück';
}
function isVideoFile(f) { return !!f && (/^video\//.test(f.type || '') || /\.(mp4|m4v|mov|webm|mkv)$/i.test(f.name || '')); }
function scanVideo(buf) {
  return new Promise(function (resolve) {
    if (!window.KTVideo) { resolve(null); return; }
    var url = URL.createObjectURL(S.file), vid = document.createElement('video'), holder = $('scanv'), done = false, timer = null;
    vid.muted = true; vid.defaultMuted = true; vid.playsInline = true; vid.setAttribute('playsinline', ''); vid.setAttribute('muted', ''); vid.preload = 'auto';
    holder.innerHTML = ''; holder.appendChild(vid); holder.style.display = 'block';
    var cv = document.createElement('canvas'), ctx = null, W = 640, H = 360;
    function cleanup() { clearInterval(timer); try { vid.pause(); } catch (e) {} vid.removeAttribute('src'); try { vid.load(); } catch (e) {} holder.style.display = 'none'; holder.innerHTML = ''; URL.revokeObjectURL(url); }
    function fail() { if (done) return; done = true; cleanup(); resolve(null); }
    function grab() { ctx.drawImage(vid, 0, 0, W, H); return ctx.getImageData(0, 0, W, H); }
    function seekTo(t) {
      return new Promise(function (res) {
        var ok = false, to = setTimeout(function () { if (!ok) { ok = true; res(false); } }, 4000);
        vid.onseeked = function () { vid.onseeked = null; if (ok) return; ok = true; clearTimeout(to); setTimeout(function () { res(true); }, 30); };
        vid.currentTime = t;
      });
    }
    vid.onerror = fail;
    vid.onloadedmetadata = function () {
      var vw = vid.videoWidth, vh = vid.videoHeight, dur = vid.duration;
      if (!vw || !vh || !(dur > 5)) { fail(); return; }
      H = Math.round(W * vh / vw); if (H < 200 || H > 1200) { fail(); return; }
      cv.width = W; cv.height = H; ctx = cv.getContext('2d', { willReadFrequently: true });
      busy(true, 'Video wird ausgelesen', 'Tastatur wird gesucht …', 0.1);
      var frames = [], i = 0;
      (function next() {
        if (i >= 12) return calib();
        seekTo(dur * (0.1 + 0.8 * i / 11)).then(function (ok) { if (ok) frames.push(grab()); i++; next(); });
      })();
      function calib() {
        if (frames.length < 6) { fail(); return; }
        var cal = window.KTVideo.calibrate(frames);
        frames = null;
        if (!cal.ok) { fail(); return; }
        window.__scanT = [];
        var ex = window.__ex = new window.KTVideo.Extractor(cal), lastT = -1, lastProg = Date.now(), t0 = Date.now();
        busy(true, null, 'Fallende Noten werden gelesen …', 0.14);
        function onFrame(t) {
          if (done) return;
          if (t > lastT + 0.001) { var q0 = performance.now(), im = grab(), q1 = performance.now(); ex.add(t, im); var q2 = performance.now(); window.__perf = window.__perf || [0, 0, 0]; window.__perf[0] += q1 - q0; window.__perf[1] += q2 - q1; window.__perf[2]++; lastT = t; lastProg = Date.now(); (window.__scanT = window.__scanT || []).push(t); }
          var p = Math.min(1, t / dur), left = p > 0.05 ? Math.round((Date.now() - t0) / 1000 * (1 - p) / p) : null;
          busy(true, null, 'Fallende Noten werden gelesen: ' + Math.round(p * 100) + '%' + (left != null && left > 3 ? ' (noch etwa ' + left + ' s)' : ''), 0.14 + 0.78 * p);
        }
        function finish() {
          if (done) return; done = true;
          var r = ex.finish();
          cleanup();
          if (!r.notes.length) { resolve(null); return; }
          busy(true, null, 'Abgleich mit der Tonspur …', 0.94);
          setTimeout(function () {
            try {
              var x = buf.getChannelData(0), sr = buf.sampleRate;
              if (buf.numberOfChannels > 1) { var x2 = buf.getChannelData(1), m = new Float32Array(x.length); for (var q = 0; q < x.length; q++) m[q] = 0.5 * (x[q] + x2[q]); x = m; }
              var al = window.KTVideo.alignAudio(r.notes, x, sr); window.KTVideo.applyAlign(r.notes, al);
              var pc = window.KTVideo.pitchCheck(r.notes, x, sr);
              if (pc.shift) r.notes.forEach(function (n) { n.p += pc.shift; });
              r.notes = r.notes.filter(function (n) { return n.p >= 21 && n.p <= 108 && n.e > n.s; });
              r.align = al; r.shift = pc.shift;
            } catch (e) { /* ohne Tonspur-Abgleich weiter */ }
            r.hands = ex.handMode;
            resolve(r);
          }, 30);
        }
        /* Lücken (Ruckler beim schnellen Abspielen) gezielt nachholen */
        function fillGaps() {
          if (done) return;
          var T = (window.__scanT || []).slice().sort(function (p, q) { return p - q; }), want = [], prev = 0;
          T.concat([dur]).forEach(function (t) { if (t - prev > 0.34) for (var q = prev + 0.2; q < t - 0.1; q += 0.2) want.push(q); prev = t; });
          if (!want.length || want.length > 400) { finish(); return; }
          vid.pause(); var k = 0;
          busy(true, null, 'Lücken werden nachgelesen …', 0.9);
          (function nx() {
            if (done) return;
            if (k >= want.length) { finish(); return; }
            seekTo(want[k]).then(function (ok) { if (ok) { ex.add(vid.currentTime, grab()); } k++; nx(); });
          })();
        }
        vid.onended = fillGaps;
        seekTo(0).then(function () {
          vid.playbackRate = 4;
          var pr = vid.play(); if (pr && pr.catch) pr.catch(function () { fail(); });
          if (vid.requestVideoFrameCallback) {
            var cb = function (now, meta) { onFrame(meta.mediaTime); if (!done) vid.requestVideoFrameCallback(cb); };
            vid.requestVideoFrameCallback(cb);
          } else {
            (function loop() { if (done) return; onFrame(vid.currentTime); requestAnimationFrame(loop); })();
          }
          var lastFrames = 0, lastVT = 0;
          timer = setInterval(function () {
            if (done) return;
            /* Tempo anpassen: genug Bilder pro Videosekunde, aber so schnell wie möglich */
            var nf = ex.frames - lastFrames, dv = vid.currentTime - lastVT; lastFrames = ex.frames; lastVT = vid.currentTime;
            if (dv > 0.2) { var fps = nf / dv; if (fps < 9 && vid.playbackRate > 1.5) vid.playbackRate = Math.max(1.5, vid.playbackRate * 0.75); else if (fps > 16 && vid.playbackRate < 8) vid.playbackRate = Math.min(8, vid.playbackRate * 1.25); }
            if (vid.paused && !vid.ended) { var p2 = vid.play(); if (p2 && p2.catch) p2.catch(function () {}); }
            if (Date.now() - lastProg > 9000) fillGaps();
          }, 1000);
        });
      }
    };
    vid.src = url;
  });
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
  if (!S.raw) return;
  var sv = S.set.sens / 100;
  var th = { onset: 0.7 - 0.4 * sv, frame: 0.4 - 0.2 * sv, minLen: 5 };
  var amin = 0.6 - 0.3 * sv, dmin = 0.16 - 0.08 * sv;
  S.notes = dedupe(window.BP.extract(S.raw, th), 0.12).filter(function (n) { return n.a >= amin && n.e - n.s >= dmin; });
  finishNotes(true); saveSong();
}

/* Handregeln: keine Hand spannt mehr als eine Oktave, und eine Hand springt nicht blitzschnell weit.
   Nur wenn ein Ton dadurch klar besser zur anderen Hand passt, wechselt er die Hand. */
function fixHands() {
  var N = S.notes, nn = N.length, changed = [];
  function span(l) { var lo = 1e9, hi = -1; l.forEach(function (m) { if (m.p < lo) lo = m.p; if (m.p > hi) hi = m.p; }); return l.length ? hi - lo : 0; }
  function held(h, n) { var r = []; for (var j = 0; j < nn; j++) { var m = N[j]; if (m.s > n.e - 0.04) break; if (m !== n && m.h === h && m.e > n.s + 0.04) r.push(m); } return r; }
  function lastOf(h, n, ex) { for (var j = N.indexOf(n) - 1; j >= 0; j--) { var m = N[j]; if (m.h === h && m.s < n.s - 0.02 && m !== ex) return m; if (n.s - m.s > 1.2) break; } return null; }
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
      if (!why && S.backend !== 'video') {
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
function finishNotes(fresh) {
  S.notes.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
  buildEvents();
  var needH = S.notes.some(function (n) { return !n.h; }), needF = S.notes.some(function (n) { return n.f == null; });
  S.notes.forEach(function (n) { if (n.h0 === undefined) n.h0 = n.h || ''; });   /* Hinweis aus dem Video merken */
  if (needH) { var keepH = S.notes.map(function (n) { return n.h; }); assignHands(); S.notes.forEach(function (n, i) { if (keepH[i]) n.h = keepH[i]; }); }
  if (!S.demo && splitHands()) needF = true;
  var fx = fixHands(); if (fx) needF = true;
  /* mit dem Originalvideo geprüft (echte Hände des Pianisten): diese Zuteilung steht fest */
  S.notes.forEach(function (n) { if (n.hx && n.h0 && n.h !== n.h0) { n.h = n.h0; needF = true; } });
  if (fresh || needH || needF) { S.notes.forEach(function (n) { n.f = null; }); fingering('L'); fingering('R'); }
  applyView(); updateUI(); dirty();
  buildSections(); renderTimelineLayer();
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
  else { chip.style.display = 'flex'; chip.querySelector('span').textContent = FOCUS_TXT[S.focus]; chip.querySelector('i').style.background = S.focus === 'L' ? '#FFA04C' : '#5DB9FF'; }
}
function setFocus(f) {
  if (S.focus === f) return;
  S.focus = f; applyFocusUI(); applyView(); armStop(); updateUI(); if (M.on) { $('chip').style.display = 'none'; micResync(); }
  hands.L.x = hands.R.x = null; hands.L.tips = []; hands.R.tips = []; AV.s = null;
  if (S.demo) return;
}
Array.prototype.forEach.call(document.querySelectorAll('#focus button'), function (b) { b.onclick = function () { setFocus(this.dataset.f); }; });

/* ============ Wiedergabe-Steuerung ============ */
var demoT = 0;
function T() { return S.demo ? demoT : v.currentTime + S.set.sync / 1000; }
function seekDisp(t) { v.currentTime = clamp(t - S.set.sync / 1000, 0, v.duration || 0); dirty(); }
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
function play() { if (S.demo) return; armStop(); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
$('play').onclick = function () { if (S.demo) { $('file').click(); return; } if (v.paused) play(); else v.pause(); };
$('next').onclick = function () {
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
  if (was) play(); else if (M.on) setTimeout(micResync, 60);
  toast('Von vorne');
};
$('stepmode').onclick = function () { S.stepOn = !S.stepOn; armStop(); updateUI(); toast(S.stepOn ? 'Warten an: stoppt nach jedem Ton, du tippst auf Play' : 'Warten aus'); };
var spBtns = document.querySelectorAll('#speeds button');
function syncSpeedUI() { Array.prototype.forEach.call(spBtns, function (b) { b.classList.toggle('on', parseFloat(b.dataset.s) === S.speed); }); var sc2 = $('spdc'); if (sc2) sc2.textContent = (S.speed || 1) + 'x'; }
Array.prototype.forEach.call(spBtns, function (b) { b.onclick = function () { S.speed = parseFloat(this.dataset.s); v.playbackRate = S.speed; syncSpeedUI(); }; });
$('setA').onclick = function () { S.A = v.currentTime; if (S.B != null && S.B <= S.A) S.B = null; saveSong(); updateUI(); renderTimelineLayer(); };
$('setB').onclick = function () {
  if (S.A == null) S.A = Math.max(0, v.currentTime - 4);
  S.B = v.currentTime; if (S.B <= S.A) S.A = Math.max(0, S.B - 3);
  S.loopOn = true; saveSong(); updateUI(); renderTimelineLayer();
};
$('loopT').onclick = function () { S.loopOn = !S.loopOn; updateUI(); };
$('spdc').onclick = function () {
  var L = [1, 0.75, 0.5, 0.25], cur = S.speed || 1, k = L.indexOf(cur), nx = L[(k + 1) % L.length];
  var b = document.querySelector('#speeds button[data-s="' + nx + '"]'); if (b) b.click();
};
$('abc').onclick = function () {
  if (S.A == null) $('setA').click(); else if (S.B == null) $('setB').click(); else $('clrAB').click();
};
$('clrAB').onclick = function () { S.A = S.B = null; S.loopOn = false; saveSong(); updateUI(); renderTimelineLayer(); };
v.onplay = v.onpause = v.onseeked = function () { updateUI(); renderTimelineLayer(); dirty(); };
v.addEventListener('pause', function () { if (M.on) setTimeout(function () { if (v.paused) micResync(); }, 120); });
v.onloadedmetadata = function () { $('vidbtn').style.display = v.videoWidth ? 'grid' : 'none'; $('pracbtn').style.display = 'grid'; applySettingsUI(); updateUI(); renderTimelineLayer(); dirty(); };
$('vidbtn').onclick = function () { S.set.video = !S.set.video; saveSettings(); applySettingsUI(); };

document.addEventListener('keydown', function (e) {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
  if (e.code === 'Space') { e.preventDefault(); $('play').click(); }
  else if (e.code === 'ArrowRight') $('next').click();
  else if (e.code === 'ArrowLeft') $('prev').click();
  else if (e.code === 'KeyR') $('repeat').click();
});
function updateUI() {
  updateSub();
  $('ntot').textContent = S.vevents.length;
  $('ncur').textContent = Math.max(0, evIdx(T()) + 1);
  $('tcur').textContent = fmt(S.demo ? 0 : v.currentTime);
  $('tdur').textContent = fmt(v.duration || 0, 0);
  setPlayIcon(S.demo ? true : v.paused);
  $('stepmode').classList.toggle('on', S.stepOn);
  $('loopT').classList.toggle('on', S.loopOn);
  $('setA').textContent = S.A != null ? 'A ' + fmt(S.A, 0) : 'A';
  $('setB').textContent = S.B != null ? 'B ' + fmt(S.B, 0) : 'B';
  $('spdc').textContent = (S.speed || 1) + 'x';
  $('abc').textContent = S.A == null ? 'A' : S.B == null ? 'B' : 'A·B ✕'; $('abc').classList.toggle('on', S.A != null && S.B != null);
}

/* ============ Zeitleiste ============ */
var tlLayer = document.createElement('canvas'), tlDims = { w: 0, h: 0 };
function sizeCanvas(c) {
  var r = c.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 3);
  var w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  return { w: r.width, h: r.height, dpr: dpr };
}
function renderTimelineLayer() {
  var d = sizeCanvas(tl), W = tl.width, H = tl.height;
  tlLayer.width = W; tlLayer.height = H;
  var c = tlLayer.getContext('2d'); c.clearRect(0, 0, W, H);
  var dur = v.duration || (S.notes.length ? S.notes[S.notes.length - 1].e : 1);
  if (S.A != null && S.B != null && S.B > S.A) {
    c.fillStyle = 'rgba(246,239,227,.10)'; c.fillRect(S.A / dur * W, 0, (S.B - S.A) / dur * W, H);
  }
  if (S.notes.length) {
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
  if (SEC.length > 1) {
    /* Abschnitte: feine Trenner, oben ein Messingstrich je nach Sternen */
    c.fillStyle = 'rgba(246,239,227,.16)';
    SEC.forEach(function (s, i) { if (i) c.fillRect(s.s / dur * W, 0, Math.max(1, d.dpr), H); });
    c.font = '600 ' + 9.5 * d.dpr + 'px Schibsted, system-ui'; c.textBaseline = 'top'; c.textAlign = 'left';
    SEC.forEach(function (s, i) {
      var x0 = s.s / dur * W, x1 = s.e / dur * W, n = starsOf(i, 'R') + starsOf(i, 'L') + starsOf(i, 'B');
      if (n) { c.fillStyle = 'rgba(223,186,108,' + (0.35 + 0.65 * n / 9) + ')'; c.fillRect(x0 + d.dpr, 0, Math.max(1, (x1 - x0) * n / 9 - 2 * d.dpr), 2.5 * d.dpr); }
      if (x1 - x0 > 14 * d.dpr) { c.fillStyle = n >= 6 ? '#DFBA6C' : 'rgba(246,239,227,.42)'; c.fillText(String(i + 1), x0 + 4 * d.dpr, 5 * d.dpr); }
    });
  }
  if (S.A != null) flag(S.A / dur * W, 'A');
  if (S.B != null) flag(S.B / dur * W, 'B');
  tlDims = { w: W, h: H };
}
function drawTimeline() {
  if (tl.width !== tlDims.w || tl.height !== tlDims.h) renderTimelineLayer();
  tcx.clearRect(0, 0, tl.width, tl.height); tcx.drawImage(tlLayer, 0, 0);
  var dur = v.duration || 1, dpr = Math.min(window.devicePixelRatio || 1, 3), x = (S.demo ? 0 : v.currentTime) / dur * tl.width;
  var g = tcx.createLinearGradient(x - 12 * dpr, 0, x, 0); g.addColorStop(0, 'rgba(210,58,85,0)'); g.addColorStop(1, 'rgba(210,58,85,.28)');
  tcx.fillStyle = g; tcx.fillRect(x - 12 * dpr, 0, 12 * dpr, tl.height);
  tcx.fillStyle = '#E04A63'; tcx.fillRect(x - dpr, 0, 2 * dpr, tl.height);
  tcx.beginPath(); tcx.arc(x, 0, 3.5 * dpr, 0, 6.3); tcx.fill();
}
var drag = false;
function tlSeek(e) { if (S.demo) return; var r = tl.getBoundingClientRect(); v.currentTime = clamp((e.clientX - r.left) / r.width * (v.duration || 0), 0, v.duration || 0); dirty(); updateUI(); }
tl.onpointerdown = function (e) { drag = true; tl.setPointerCapture(e.pointerId); tlSeek(e); };
tl.onpointermove = function (e) { if (drag) tlSeek(e); };
tl.onpointerup = tl.onpointercancel = function () { drag = false; if (!v.paused) armStop(); if (M.on) setTimeout(micResync, 60); };

/* ============ Bühne ============ */
var vis = { s: 14, w: 20 }, followC = 34, autoLo = 14, autoHi = 34;
var hands = { L: { cx: null, dy: 0, tips: [] }, R: { cx: null, dy: 0, tips: [] } };
['L', 'R'].forEach(function (k) { for (var i = 0; i < 5; i++) hands[k].tips.push({ x: null, y: null, on: false, note: null }); });
var pa = [], padHand = [], flashT = [], parts = [], prevT = 0, lastTs = 0, nowS = 0;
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
var AV = { s: null, w: null, t: -9, shrink: null, split: false, a: {}, b: {}, off: null };
function fitSeg(st, lo, hi, minW, maxW, t) {
  lo -= 1.7; hi += 1.7;   /* Rand: gut eine Taste Luft links und rechts, damit Hand und Finger nicht am Rand kleben */
  maxW = Math.max(maxW, Math.min(maxW * 1.2, hi - lo));   /* lieber etwas kleiner als einen Ton am Rand abschneiden */
  var need = Math.max(minW, Math.min(maxW, hi - lo)), ctr = (lo + hi) / 2;
  if (st.s == null) { st.w = need; st.s = ctr - need / 2; st.shrink = null; }
  else if (lo < st.s || hi > st.s + st.w) {
    var nw = Math.max(st.w, Math.min(maxW, hi - lo)), ns = lo < st.s ? lo : hi - nw;
    if (hi - lo > nw) ns = ctr - nw / 2;
    st.w = nw; st.s = ns; st.shrink = null;
  } else if (st.w < need - 0.5) { st.w = need; st.s = ctr - need / 2; st.shrink = null;   /* Mindestbreite gestiegen (z. B. Handy gedreht) */
  } else if (st.w > need * 1.35 + 1) {
    if (st.shrink == null) st.shrink = t;
    if (t - st.shrink > 3.5) { st.w = need; st.s = ctr - need / 2; st.shrink = null; }
  } else st.shrink = null;
  st.s = clamp(st.s, 0, TW - st.w);
}
function autoView(t) {
  var Nn = S.vnotes, Wc = cv.clientWidth || 360, lo = 99, hi = -1, r = { L: [99, -1], R: [99, -1] };
  var one = S.focus !== 'B', minW = one ? clamp(Math.round(Wc / 38), 9, 20) : clamp(Math.round(Wc / 30), 11, 24), maxW = Math.max(minW, Math.min(TW, clamp(Math.round(Wc / 13), 18, 52)));
  /* flaches Querformat: Tasten nicht breiter, als die Höhe hergibt, sonst ragt die Hand aus dem Bild */
  var Hc = cv.clientHeight || 600; minW = Math.max(minW, Math.min(TW, Math.round(Wc * 4.2 / (Hc * 0.34)))); maxW = Math.max(maxW, minW);
  for (var q = lowerBound(Nn, t - S.maxDur - 0.1); q < Nn.length && Nn[q].s <= t + Math.max(2.4, (S.set.fall || 3) * 1.3); q++) {   /* nur Töne, die gleich auf dem Bildschirm erscheinen: so passt alles mit Rand hinein */
    var n = Nn[q]; if (n.e < t - 0.6) continue; if (one && n.h && n.h !== S.focus) continue;
    var u0 = wl[n.p], u1 = wl[n.p] + (isBlack[n.p] ? 0.58 : 1);
    lo = Math.min(lo, u0); hi = Math.max(hi, u1);
    var rr = r[n.h] || r.R; rr[0] = Math.min(rr[0], u0); rr[1] = Math.max(rr[1], u1);
  }
  if (Math.abs(t - AV.t) > 1.5) { AV.s = null; AV.a = {}; AV.b = {}; AV.split = false; AV.off = null; }
  AV.t = t;
  if (hi < 0) {
    if (AV.split) return { split: true, a: { s: AV.a.s, w: AV.a.w }, b: { s: AV.b.s, w: AV.b.w } };
    if (AV.s != null) return { s: AV.s, w: AV.w };
    lo = S.range.lo; hi = Math.min(S.range.hi, lo + minW);
  }
  /* geteilt, wenn beide Hände weit auseinander liegen und es im Hochformat sonst winzig würde */
  var portrait = (cv.clientHeight || 600) > Wc * 1.15, wide = hi - lo + 2.8 > clamp(Math.round(Wc / 19), 14, 30);
  var want = portrait && S.focus === 'B' && r.L[1] > 0 && r.R[1] > 0 && wide && r.R[0] - r.L[1] >= 4;
  if (want) AV.off = null;
  if (AV.split && !want) { if (AV.off == null) AV.off = t; if (t - AV.off > 2.5) { AV.split = false; AV.s = null; AV.off = null; } }
  if (!AV.split && want) { AV.split = true; AV.a = {}; AV.b = {}; }
  if (AV.split) {
    /* jede Hälfte zeigt alle Töne ihrer Hand (früher höchstens 12 Tasten: weite Griffe wie G1 bis G3 wurden abgeschnitten) */
    if (r.L[1] > 0) fitSeg(AV.a, r.L[0], r.L[1], 8, 15, t);
    if (r.R[1] > 0) fitSeg(AV.b, r.R[0], r.R[1], 8, 15, t);
    /* zu viel Rand zur Mitte hin: die beiden Hälften teilen sich die Lücke zwischen den Händen, statt die Teilung aufzugeben */
    if (AV.a.s != null && AV.b.s != null && AV.a.s + AV.a.w > AV.b.s - 1 && r.R[0] - r.L[1] >= 2) {
      var mid = (r.L[1] + r.R[0]) / 2;
      AV.a.w = Math.max(r.L[1] + 0.4 - AV.a.s, mid - 0.5 - AV.a.s);
      var be = AV.b.s + AV.b.w; AV.b.s = Math.min(r.R[0] - 0.4, mid + 0.5); AV.b.w = be - AV.b.s;
    }
    if (AV.a.s == null) { AV.a.s = AV.b.s - 8; AV.a.w = 7; }
    if (AV.b.s == null) { AV.b.s = AV.a.s + AV.a.w + 4; AV.b.w = 7; }
    if (AV.a.s + AV.a.w > AV.b.s - 1) { AV.split = false; AV.s = null; }
    else return { split: true, a: { s: AV.a.s, w: AV.a.w }, b: { s: AV.b.s, w: AV.b.w } };
  }
  var st = AV.s == null ? {} : { s: AV.s, w: AV.w, shrink: AV.shrink };
  fitSeg(st, lo, hi, minW, maxW, t);
  AV.s = st.s; AV.w = st.w; AV.shrink = st.shrink;
  return { s: AV.s, w: AV.w };
}
function viewTarget(t) {
  var m = S.set.width;
  if (m === 'all') return { s: 0, w: TW };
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

function emit(x, y, kw, hk) {
  if (!S.set.fx) return;
  var col = COLS[hk].rgb, n = 9, sc = Math.max(0.6, Math.min(1.6, kw / 22));
  for (var i = 0; i < n && parts.length < 260; i++) {
    var a = -Math.PI / 2 + (Math.random() - 0.5) * 1.7, sp = (50 + Math.random() * 130) * sc;
    parts.push({ x: x + (Math.random() - 0.5) * kw * 0.5, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.5 + Math.random() * 0.6, max: 1, r: (1.2 + Math.random() * 2.4) * sc, c: Math.random() < 0.5 ? col : COLS[hk].light });
  }
  if (parts.length < 280) parts.push({ ring: true, x: x, y: y, vx: 0, vy: 0, life: 0.55, max: 0.55, r: kw * 0.5, c: COLS[hk].light });
}

function frame(dt) {
  var d = sizeCanvas(cv), W = d.w, H = d.h, dpr = d.dpr, t = T(), N = S.vnotes, fall = S.set.fall, playing = S.demo || !v.paused;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);

  /* Sichtfenster, weich animiert */
  var vt = viewTarget(t), kf = 1 - Math.exp(-dt * 6.5);
  if (vt.split) {
    if (!vis.split) { vis.split = true; vis.a = { s: vt.a.s, w: vt.a.w }; vis.b = { s: vt.b.s, w: vt.b.w }; }
    spring(vis.a, 's', vt.a.s, 4.2, dt); spring(vis.a, 'w', vt.a.w, 3.6, dt); spring(vis.b, 's', vt.b.s, 4.2, dt); spring(vis.b, 'w', vt.b.w, 3.6, dt);
  } else {
    if (vis.split) { vis.split = false; vis.s = vt.s; vis.w = vt.w; }
    if (Math.abs(vt.s - vis.s) > 30 || dt > 0.3) { vis.s = vt.s; vis.w = vt.w; vis.sv = vis.wv = 0; }
    else { spring(vis, 's', vt.s, 4.2, dt); spring(vis, 'w', vt.w, 3.6, dt); }
  }
  var GAP = vis.split ? 14 : 0, start = vis.s, nW = vis.split ? vis.a.w + vis.b.w : vis.w, kw = (W - GAP) / nW;
  function PX(u0, du) {
    if (!vis.split) return (u0 + du - start) * kw;
    if (u0 >= vis.a.s - 0.3 && u0 < vis.a.s + vis.a.w - 0.3) return (u0 + du - vis.a.s) * kw;
    if (u0 >= vis.b.s - 0.3 && u0 < vis.b.s + vis.b.w + 0.3) return vis.a.w * kw + GAP + (u0 + du - vis.b.s) * kw;
    return -1e5;
  }
  var handsOn = S.set.hands;
  var keyH = clamp(kw * 4.7, 62, H * (H < 420 ? 0.3 : 0.34)), hz = handsOn ? clamp(kw * 3.1, 36, H * (H < 420 ? 0.22 : 0.24)) : 8;
  var keyBot = H - hz, keyTop = keyBot - keyH, hu = Math.min(kw, keyH / 3.7);
  function X(m) { return PX(wl[m], 0); }
  function Wd(m) { return (isBlack[m] ? 0.58 : 1) * kw; }
  function CX(m) { return PX(wl[m], isBlack[m] ? 0.29 : 0.5); }

  /* Hintergrund */
  var bg = cx.createLinearGradient(0, 0, 0, keyTop); bg.addColorStop(0, '#120F26'); bg.addColorStop(1, '#1B1735');
  cx.fillStyle = bg; cx.fillRect(0, 0, W, H);
  var spot = cx.createRadialGradient(W / 2, keyTop, 0, W / 2, keyTop, Math.max(W, keyTop) * 0.75);
  spot.addColorStop(0, 'rgba(246,239,227,.055)'); spot.addColorStop(1, 'rgba(246,239,227,0)'); cx.fillStyle = spot; cx.fillRect(0, 0, W, keyTop);
  var m;
  for (m = FIRST; m <= LAST; m++) {
    if (isBlack[m]) continue;
    var x0 = X(m); if (x0 + kw < 0 || x0 > W) continue;
    if (m % 12 === 0) { cx.fillStyle = 'rgba(246,239,227,.08)'; cx.fillRect(Math.round(x0), 0, 1, keyTop); }
    else if (m % 12 === 5) { cx.fillStyle = 'rgba(246,239,227,.035)'; cx.fillRect(Math.round(x0), 0, 1, keyTop); }
  }
  cx.strokeStyle = 'rgba(246,239,227,.03)'; cx.lineWidth = 1;
  for (var sec = Math.ceil(t); sec < t + fall; sec++) { var ys = Math.round(keyTop - (sec - t) / fall * keyTop) + 0.5; cx.beginPath(); cx.moveTo(0, ys); cx.lineTo(W, ys); cx.stroke(); }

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
  var active = {}, up = { L: [], R: [] }, nextN = { L: null, R: null }, i;
  var i1 = lowerBound(N, t - S.maxDur - 0.1), pad = Math.max(1, kw * 0.07);
  var bars = [];
  for (i = i1; i < N.length && N[i].s <= t + fall; i++) {
    var n = N[i]; if (n.e < t - 0.02) continue;
    if (playing && n.s > prevT && n.s <= t && t - prevT < 0.25) { flashT[n.p] = nowS; var ex = CX(n.p); if (ex > 0 && ex < W) emit(ex, keyTop, kw, n.h); }
    if (n.s <= t + 0.01 && n.e >= t) { active[n.p] = n; padHand[n.p] = n.h; }
    if (n.s <= t + 0.55 && n.e >= t - 0.02) up[n.h].push(n);
    var xx = X(n.p), ww = Wd(n.p); if (xx + ww < 0 || xx > W) continue;
    bars.push(n);
  }
  for (var hk2 in nextN) { var NNx = S.notes; for (var q = lowerBound(NNx, t + 0.55); q < NNx.length && q < lowerBound(NNx, t + 0.55) + 400; q++) { if (NNx[q].h === hk2 && (S.focus === 'B' || S.focus === hk2)) { nextN[hk2] = NNx[q]; break; } } }
  /* Leuchtstrahlen */
  cx.globalCompositeOperation = 'lighter';
  Object.keys(active).forEach(function (p) {
    var an = active[p], col = COLS[an.h].rgb, bx = X(+p), bw = Wd(+p), fl = clamp(1 - (nowS - (flashT[p] || -9)) / 0.5, 0, 1);
    var bm = cx.createLinearGradient(0, keyTop, 0, keyTop - Math.min(keyTop, 70 + kw * 3.5));
    bm.addColorStop(0, rgba(col, 0.34 + 0.25 * fl)); bm.addColorStop(1, rgba(col, 0));
    cx.fillStyle = bm; cx.fillRect(bx - kw * 0.1, keyTop - Math.min(keyTop, 70 + kw * 3.5), bw + kw * 0.2, Math.min(keyTop, 70 + kw * 3.5));
  });
  cx.globalCompositeOperation = 'source-over';
  /* Balken: kräftige, gefüllte Blöcke; Töne auf schwarzen Tasten etwas dunkler, Name unten am Block */
  bars.forEach(function (n) {
    var xx = X(n.p), blk = isBlack[n.p], ww = Wd(n.p) - pad * 2, col = COLS[n.h];
    var yB = Math.min(keyTop, keyTop - (n.s - t) / fall * keyTop) - 1, yT = Math.max(0, keyTop - (n.e - t) / fall * keyTop);
    var bh = Math.max(Math.min(ww * 1.1, 22), yB - yT), near = n.s <= t + 0.45, on = n.s <= t + 0.01 && n.e >= t;
    var c1 = blk ? mixc(col.rgb, BLACK, 0.28) : col.light, c2 = blk ? mixc(col.rgb, BLACK, 0.42) : col.rgb, c3 = blk ? mixc(col.rgb, BLACK, 0.55) : col.mid;
    /* Glas-Note: dunklere Kanten, helle Mitte, wie ein beleuchteter Glasstab */
    var gr = cx.createLinearGradient(xx, 0, xx + ww, 0), hi = mixc(c1, [255, 255, 255], blk ? 0.08 : 0.32);
    gr.addColorStop(0, rgba(c2, 1)); gr.addColorStop(0.46, rgba(hi, 1)); gr.addColorStop(1, rgba(c3, 1));
    var r = Math.min(8, ww * 0.38);
    if ((near || on) && S.set.fx) { cx.shadowColor = rgba(col.rgb, on ? 1 : 0.75); cx.shadowBlur = Math.min(20, kw * 0.6 + (on ? 10 : 4)); }
    rrect(cx, xx + pad, yB - bh, ww, bh, r); cx.fillStyle = gr; cx.fill();
    cx.shadowBlur = 0; cx.shadowColor = 'transparent';
    cx.lineWidth = 1; cx.strokeStyle = blk ? rgba(col.light, 0.75) : 'rgba(255,255,255,.55)'; cx.stroke();
    /* Lichtstreifen im Glas (senkrecht, leicht links) und Glanzkante oben */
    if (bh > 14 && ww >= 8) { var sw2 = Math.max(1.5, ww * 0.14), sy0 = yB - bh + Math.min(5, bh * 0.12), sh2 = Math.max(4, bh * 0.58 - 4); cx.fillStyle = 'rgba(255,255,255,' + (blk ? 0.18 : 0.42) + ')'; rrect(cx, xx + pad + ww * 0.24, sy0, sw2, sh2, sw2 / 2); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,' + (blk ? 0.12 : 0.28) + ')'; rrect(cx, xx + pad + 2, yB - bh + 1.5, Math.max(1, ww - 4), Math.min(3, bh * 0.14), 2); cx.fill();
    if (S.set.names && ww >= 9) {
      var nm = NAMES[n.p % 12], fs = clamp(ww * 0.5, 8, 16);
      cx.font = '800 ' + fs + 'px Schibsted, system-ui';
      var tw = cx.measureText(nm).width;
      if (tw > ww - 3) { fs = fs * (ww - 3) / tw; if (fs >= 7) cx.font = '800 ' + fs + 'px Schibsted, system-ui'; }
      if (fs >= 7 && bh >= fs + 4) {
        cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
        cx.fillStyle = blk ? 'rgba(255,255,255,.96)' : rgba(mixc(col.dark, BLACK, 0.25), 0.92);
        cx.fillText(nm, xx + pad + ww / 2, yB - Math.max(3, fs * 0.38));
      }
    }
  });

  /* Tastatur */
  var gW = cx.createLinearGradient(0, keyTop, 0, keyBot); gW.addColorStop(0, '#FBF6EC'); gW.addColorStop(0.62, '#F1E9DA'); gW.addColorStop(1, '#D3C7B0');
  var gB = cx.createLinearGradient(0, keyTop, 0, keyTop + keyH * 0.62); gB.addColorStop(0, '#3A3550'); gB.addColorStop(0.7, '#16132A'); gB.addColorStop(1, '#0B0918');
  for (m = FIRST; m <= LAST; m++) {
    /* Taste unten, solange ein Finger drauf ist; ist die Hand schon weiter (Pedal hält den Ton), bleibt sie nur schwach gefärbt */
    var tgt = active[m] ? (nowS - HDRAW > 0.2 || t - active[m].s < 0.14 || nowS - (FKEY[m] || -9) < 0.12 ? 1 : 0.4) : 0; pa[m] = (pa[m] || 0) + (tgt - (pa[m] || 0)) * (1 - Math.exp(-dt * (tgt > (pa[m] || 0) ? 45 : 14)));
  }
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
  /* Namen auf den Tasten */
  if (kw >= 15) {
    cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
    for (m = FIRST; m <= LAST; m++) {
      var lx = X(m); if (lx + kw < 0 || lx > W) continue;
      var act = active[m];
      if (act && S.set.names) {
        cx.fillStyle = 'rgba(8,10,14,.86)';
        if (isBlack[m]) { cx.font = '800 ' + clamp(kw * 0.3, 8, 12) + 'px Schibsted, system-ui'; cx.fillText(NAMES[m % 12], lx + Wd(m) / 2, keyTop + bkH - 7); }
        else { cx.font = '800 ' + clamp(kw * 0.42, 10, 18) + 'px Schibsted, system-ui'; cx.fillText(NAMES[m % 12], lx + kw / 2, keyBot - 9); }
      } else if (!isBlack[m] && m % 12 === 0) {
        cx.fillStyle = 'rgba(30,30,40,.4)'; cx.font = '700 ' + clamp(kw * 0.3, 8, 12) + 'px Schibsted, system-ui'; cx.fillText('C' + (Math.floor(m / 12) - 1), lx + kw / 2, keyBot - 8);
      }
    }
  }
  /* Filzleiste: der rote Filz über den Tasten, hier landen die Noten */
  var fz = Math.max(3, Math.min(7, keyH * 0.045)), fy = keyTop - fz;
  var fg = cx.createLinearGradient(0, fy, 0, keyTop); fg.addColorStop(0, '#E04A63'); fg.addColorStop(1, '#8E1D33');
  cx.fillStyle = fg; cx.fillRect(0, fy, W, fz);
  cx.fillStyle = 'rgba(255,255,255,.18)'; cx.fillRect(0, fy, W, 1);
  /* Leuchten auf den Tasten */
  cx.globalCompositeOperation = 'lighter';
  Object.keys(active).forEach(function (p) {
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
  var cs = cx.createLinearGradient(0, keyBot, 0, H); cs.addColorStop(0, '#221E40'); cs.addColorStop(1, '#141127');
  cx.fillStyle = cs; cx.fillRect(0, keyBot, W, H - keyBot);
  cx.fillStyle = 'rgba(223,186,108,.28)'; cx.fillRect(0, keyBot, W, 1);

  /* Trennfuge der geteilten Tastatur */
  if (vis.split) {
    var gx = vis.a.w * kw;
    var gg = cx.createLinearGradient(gx, 0, gx + GAP, 0); gg.addColorStop(0, '#0E0B20'); gg.addColorStop(0.5, '#1B1735'); gg.addColorStop(1, '#0E0B20');
    cx.fillStyle = gg; cx.fillRect(gx, 0, GAP, H);
    cx.strokeStyle = 'rgba(255,255,255,.14)'; cx.lineWidth = 1; cx.setLineDash([3, 4]);
    cx.beginPath(); cx.moveTo(gx + GAP / 2 + 0.5, 6); cx.lineTo(gx + GAP / 2 + 0.5, H - 6); cx.stroke(); cx.setLineDash([]);
  }
  drawFeedback(X, Wd, keyTop, keyH);
  /* Hände */
  function HXU(u, hk) { if (!vis.split) return (u - start) * kw; return hk === 'L' ? (u - vis.a.s) * kw : vis.a.w * kw + GAP + (u - vis.b.s) * kw; }
  if (handsOn) drawHands(t, dt, W, H, kw, hu, keyTop, keyH, keyBot, up, nextN, CX, dpr, HXU);
  else if (S.set.fing) {
    Object.keys(active).forEach(function (p) {
      var an = active[p]; if (!an.f) return;
      cx.fillStyle = 'rgba(8,10,14,.9)'; cx.font = '800 ' + clamp(kw * 0.5, 10, 20) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillText(an.f, CX(+p), keyTop + keyH * (isBlack[+p] ? 0.3 : 0.62));
    });
  }
  prevT = t;
}

/* ============ Hände (schlicht: Handballen + Finger als Linien zum Ton) ============ */
var KN = [-1.7, -0.95, -0.2, 0.55, 1.25];   /* Knöchel-Positionen in Tastenbreiten (rechte Hand) */
var KY = [0.9, 0.0, -0.1, 0.1, 0.55];
var FL = [2.3, 3.0, 3.3, 3.0, 2.3];
/* ============ Hände: aus dem Referenzbild ausgeschnitten, als Skelett bewegt ============
   Handrücken + 5 Finger (Daumen bis kleiner Finger). Jeder Finger dreht sich um seinen Knöchel
   und wird beim Krümmen nur kürzer (Draufsicht), nie länger als echt. */
var HM = {"thumb":{"tip":[53.8,149.1],"base":[114.3,333.4],"off":[35,151],"w":142,"h":224,"ax":0},"index":{"tip":[121.8,40.9],"base":[168.8,247.1],"off":[103,41],"w":101,"h":245,"ax":146},"middle":{"tip":[197.1,23.0],"base":[241.7,199.0],"off":[177,24],"w":82,"h":208,"ax":251},"ring":{"tip":[271.5,34.3],"base":[309.1,212.8],"off":[239,35],"w":86,"h":212,"ax":337},"pinky":{"tip":[363.8,71.0],"base":[358.2,263.5],"off":[315,71],"w":72,"h":244,"ax":427},"palm":{"off":[91,163],"w":276,"h":304,"ax":503}};
var FKEY = {}, HDRAW = -9;                        /* welche Tasten gerade ein Finger hält, wann zuletzt Hände gezeichnet */
var HKEY = 78.3;                                   /* Bildpunkte je weiße Taste im Referenzbild */
var HFN = ['thumb', 'index', 'middle', 'ring', 'pinky'];
var HA = [241.7, 230];                             /* Ankerpunkt der Hand (Mitte der Knöchel) */
var HIMG = new Image(), HOK = false;
HIMG.onload = function () { HOK = true; dirty(); };
HIMG.src = 'hand.webp';
HIMG.onerror = function () { if (HIMG.src.indexOf('hand.png') < 0) HIMG.src = 'hand.png'; };
var HF = HFN.map(function (n, i) {
  var m = HM[n], bx = m.base[0] - HA[0], by = m.base[1] - HA[1], tx = m.tip[0] - HA[0], ty = m.tip[1] - HA[1];
  var vx = tx - bx, vy = ty - by;
  return { n: n, m: m, bx: bx, by: by, tx: tx, ty: ty, L: Math.hypot(vx, vy), phi: Math.atan2(vy, vx), rot: [0.5, 0.3, 0.24, 0.24, 0.36][i], kmin: i === 0 ? 0.9 : 0.86, kmax: [1.1, 1.03, 1.03, 1.03, 1.06][i], rest: 1 };
});
/* Ruhe-Fingerspitzen (leicht gekrümmt) relativ zum Anker */
HF.forEach(function (f) { f.rx = f.bx + (f.tx - f.bx) * f.rest; f.ry = f.by + (f.ty - f.by) * f.rest; });
var HBOX = { x0: -HA[0] - 170, y0: -HA[1] - 150, x1: 420 - HA[0] + 170, y1: 470 - HA[1] };
function spring(o, k, target, w, dt) {          /* kritisch gedämpfte Feder: weich, ohne Überschwingen */
  var x = o[k], v = o[k + 'v'] || 0, f = 1 + 2 * dt * w, oo = w * w, hoo = dt * oo, hhoo = dt * hoo, det = 1 / (f + hhoo);
  o[k] = (f * x + dt * v + hhoo * target) * det; o[k + 'v'] = (v + hoo * (target - x)) * det;
}
function handCanvas(h, U, dpr) {
  var sc = U * dpr, w = Math.ceil((HBOX.x1 - HBOX.x0) * sc / 32) * 32, hh = Math.ceil((HBOX.y1 - HBOX.y0) * sc / 32) * 32;
  /* nur bei deutlich anderer Größe neu anlegen, sonst ruckelt jeder Zoom-Schritt */
  if (h.cA && w <= h.cA.width && hh <= h.cA.height && w > h.cA.width * 0.7) return sc;
  if (!h.cA || h.cA.width !== w || h.cA.height !== hh) {
    h.cA = document.createElement('canvas'); h.cA.width = w; h.cA.height = hh; h.xA = h.cA.getContext('2d');
    h.cB = document.createElement('canvas'); h.cB.width = w; h.cB.height = hh; h.xB = h.cB.getContext('2d');
  }
  return sc;
}
/* ---- Handplan: wo jede Hand wann liegt, für das ganze Stück im Voraus (ruhig, kein Hin und Her) ----
   Eine Handlage bleibt, solange alle Töne mit den fünf Fingern erreichbar sind. Erst wenn das nicht
   mehr geht, wechselt die Hand, und zwar so spät wie möglich und rechtzeitig vor dem nächsten Ton.
   Die Finger werden dann nach Lage verteilt: jeder Ton bekommt den Finger, der am nächsten liegt. */
var HPL = { sig: '', L: null, R: null };
/* wie weit jeder Finger bei gespreizter Hand seitlich ausgreifen kann (Vielfaches der Ruhe-Drehung): Daumen und kleiner Finger am meisten */
var SPRM = [1.5, 1.25, 1, 1.2, 1.7];
/* gespreizte Hand: der Daumen schwenkt im Grundgelenk nach außen (wie eine echte Hand bei Oktaven und weiten Griffen) */
/* Gespreizte Hand: jeder Finger samt Mittelhandknochen geht aus dem Handgelenk mit nach außen.
   Je Finger: Drehung um das Handgelenk und Verschiebung (Handbild-Pixel) bei voller Spreizung.
   Der Daumen wandert vor allem seitlich (sonst zeigt er nach unten), der Handballen geht mit (drawPalm). */
var FANT = [[-0.12, -76, -52], [-0.06, -10, 0], [0, 0, 0], [0.05, 5, -4], [0.22, 18, -24]];
function wristY() { return HM.palm.off[1] + HM.palm.h * 0.92 - HA[1]; }
function rotW(p, a) { var c = Math.cos(a), s = Math.sin(a), dy = p[1] - wristY(); return [p[0] * c - dy * s, wristY() + p[0] * s + dy * c]; }
function fanFwd(i, s, p) { var T = FANT[i], q = rotW(p, T[0] * s); return [q[0] + T[1] * s, q[1] + T[2] * s]; }
function fanInv(i, s, p) { var T = FANT[i]; return rotW([p[0] - T[1] * s, p[1] - T[2] * s], -T[0] * s); }
/* wie weit Daumen (i=0) bzw. kleiner Finger (i=4) für ein Ziel (Handkoordinaten) nach außen müssen: 0 bis 1 */
function fanNeed(i, x) { var out = i === 0 ? HF[0].rx - x : x - HF[4].rx; return clamp((out / HKEY - (i === 0 ? 0.45 : 0.35)) / (i === 0 ? 1.3 : 0.9), 0, 1); }
function fanAmt(i, spr, need) { return i === 0 ? Math.max(0.8 * spr, need || 0) : i === 4 ? Math.max(spr, need || 0) : spr; }
/* Handfläche verformt sich mit: jeder Punkt geht mit dem Mittelhandknochen mit, in dessen Richtung er vom Handgelenk aus liegt.
   Am Handgelenk bewegt sich nichts, an den Knöcheln voll. So bleiben Daumen und Ballen eine Hand (kein abgesetzter Daumen). */
var PW = null;
function palmWarpInit() {
  if (PW) return PW;
  var pm = HM.palm, NX = 4, NY = 5, ox = pm.off[0] - HA[0], oy = pm.off[1] - HA[1], vs = [];
  var bang = HF.map(function (f) { return Math.atan2(f.bx, -(f.by - wristY())); });
  for (var j = 0; j <= NY; j++) for (var i = 0; i <= NX; i++) {
    var sx = pm.w * i / NX, sy = pm.h * j / NY, x = ox + sx, y = oy + sy, r = Math.hypot(x, y - wristY()), th = Math.atan2(x, -(y - wristY()));
    var w = bang.map(function (b) { return Math.exp(-Math.pow((th - b) / 0.32, 2)); }), ws = w.reduce(function (s, v) { return s + v; }, 0) || 1;
    var rad = clamp((r - 35) / 150, 0, 1); rad = rad * rad * (3 - 2 * rad);
    vs.push({ sx: sx, sy: sy, x: x, y: y, w: w.map(function (v) { return v / ws * rad; }) });
  }
  var tri = [];
  for (var jj = 0; jj < NY; jj++) for (var ii = 0; ii < NX; ii++) { var k = jj * (NX + 1) + ii; tri.push([k, k + 1, k + NX + 1], [k + 1, k + NX + 2, k + NX + 1]); }
  PW = { v: vs, t: tri }; return PW;
}
function drawPalm(A, fan) {
  var pm = HM.palm;
  if (fan.every(function (v) { return Math.abs(v) < 0.01; })) { A.drawImage(HIMG, pm.ax, 0, pm.w, pm.h, pm.off[0] - HA[0], pm.off[1] - HA[1], pm.w, pm.h); return; }
  var W = palmWarpInit(), D = W.v.map(function (v) {
    var dx = 0, dy = 0;
    for (var i = 0; i < 5; i++) if (v.w[i] > 0.001 && fan[i]) { var q = fanFwd(i, fan[i], [v.x, v.y]); dx += v.w[i] * (q[0] - v.x); dy += v.w[i] * (q[1] - v.y); }
    return [v.x + dx, v.y + dy];
  });
  W.t.forEach(function (t) {
    var s0 = W.v[t[0]], s1 = W.v[t[1]], s2 = W.v[t[2]], d0 = D[t[0]], d1 = D[t[1]], d2 = D[t[2]];
    /* Dreieck leicht vergrößert ausschneiden, sonst sieht man feine Fugen */
    var cxm = (d0[0] + d1[0] + d2[0]) / 3, cym = (d0[1] + d1[1] + d2[1]) / 3, gr = function (d) { var ex = d[0] - cxm, ey = d[1] - cym, l = Math.hypot(ex, ey) || 1; return [d[0] + ex / l * 1.2, d[1] + ey / l * 1.2]; };
    var e0 = gr(d0), e1 = gr(d1), e2 = gr(d2);
    var ux = s1.sx - s0.sx, uy = s1.sy - s0.sy, vx = s2.sx - s0.sx, vy = s2.sy - s0.sy, det = ux * vy - uy * vx; if (!det) return;
    var px = d1[0] - d0[0], py = d1[1] - d0[1], qx = d2[0] - d0[0], qy = d2[1] - d0[1];
    var a = (px * vy - qx * uy) / det, b = (py * vy - qy * uy) / det, c = (qx * ux - px * vx) / det, dd = (qy * ux - py * vx) / det;
    A.save(); A.beginPath(); A.moveTo(e0[0], e0[1]); A.lineTo(e1[0], e1[1]); A.lineTo(e2[0], e2[1]); A.closePath(); A.clip();
    A.transform(a, b, c, dd, d0[0] - a * s0.sx - c * s0.sy, d0[1] - b * s0.sx - dd * s0.sy);
    A.drawImage(HIMG, pm.ax, 0, pm.w, pm.h, 0, 0, pm.w, pm.h);
    A.restore();
  });
}
function BX(i, s) { return HF[i].bx; }
/* gestreckter Daumen bei weitem Griff (nur dann, sonst wirkt er gummiartig) */
function KMX(i, s) { return HF[i].kmax; }
function BY(i, s) { return HF[i].by; }
function keyU(p) { return wl[p] + (isBlack[p] ? 0.29 : 0.5); }
/* ---- Fingersatz nach den Regeln, die Klavierlehrer und Parncutt et al. (1997) beschreiben ----
   Spannen zwischen zwei Fingern (Halbtöne, rechte Hand, tieferer Finger zuerst):
   [kleinste machbare, kleinste bequeme, kleinste entspannte, größte entspannte, größte bequeme, größte machbare] */
var FSPAN = { '12': [-5, -3, 1, 5, 8, 10], '13': [-4, -2, 3, 7, 9, 11], '14': [-3, -1, 5, 9, 10, 12], '15': [-1, 1, 7, 10, 13, 15],
  '23': [1, 1, 1, 2, 3, 5], '24': [1, 1, 3, 4, 5, 7], '25': [2, 2, 5, 6, 8, 10], '34': [1, 1, 1, 2, 2, 4], '35': [1, 1, 3, 4, 5, 7], '45': [1, 1, 1, 2, 3, 5] };
function spanCost(fa, pa, fb, pb, side, seq) {
  if (fa === fb) return pa === pb ? 0 : 4 + Math.abs(pa - pb) * 0.6;   /* derselbe Finger auf anderem Ton: nur zum Umsetzen */
  var f1 = Math.min(fa, fb), f2 = Math.max(fa, fb), p1 = fa < fb ? pa : pb, p2 = fa < fb ? pb : pa;
  var d = (p2 - p1) * side, T = FSPAN['' + f1 + f2], c = 0;
  if (d < T[1]) c += 2 * (T[1] - d); if (d > T[4]) c += 2 * (d - T[4]);                         /* Dehnung */
  if (d < T[2]) c += (T[2] - d) * (f1 === 1 ? 2 : 1); if (d > T[3]) c += (d - T[3]) * (f1 === 1 ? 1 : 2);   /* zu eng / zu weit */
  if (d < T[0] || d > T[5]) c += seq ? 6 : 14;                                                   /* geht nicht: Hand muss umsetzen */
  if (d >= 11 && !(f1 === 1 && f2 === 5)) c += seq ? 3 : 5;                                       /* Oktave greift man mit Daumen und kleinem Finger */
  /* Fünf-Finger-Lage: benachbarte Tasten mit benachbarten Fingern (Abstand der Finger passt zum Abstand der Tasten) */
  if (d > 0) { var wd = Math.abs(keyU(p2) - keyU(p1)); c += Math.min(2, Math.abs((f2 - f1) - wd) * (seq ? 0.35 : 0.25)); }
  if (seq && f1 === 1 && d < 0) c += 1 + (isBlack[fa === 1 ? pb : pa] && !isBlack[fa === 1 ? pa : pb] ? 2 : 0);   /* Daumen unter- oder übersetzen */
  if (seq && fa === 3 && fb === 4) c += 1 + (!isBlack[pa] && isBlack[pb] ? 1 : 0);
  return c;
}
function fingerDP(ev, side) {
  /* Kandidaten je Ereignis: Finger in Tonhöhen-Reihenfolge (rechts: tief = Daumen, links: tief = kleiner Finger) */
  var combos = {};
  function combs(n) { if (combos[n]) return combos[n]; var r = []; (function rec(s, k, acc) { if (acc.length === n) { r.push(acc.slice()); return; } for (var f = s; f <= 5; f++) { acc.push(f); rec(f + 1, k, acc); acc.pop(); } })(1, n, []); return (combos[n] = r); }
  var st = ev.map(function (e) {
    var ps = e.n.slice().sort(function (x, y) { return (x.p - y.p) * side; });
    var m = Math.min(ps.length, 5), cand = combs(m).map(function (c) {
      var fs = [], cost = 0;
      ps.forEach(function (n, i) { fs.push(c[Math.min(i, m - 1)]); });
      for (var i = 0; i < m; i++) {
        var p = ps[i].p, f = c[i];
        if (isBlack[p] && f === 1) cost += m > 1 ? 1 : 2.5;          /* Daumen möglichst nicht auf Schwarz (außer Akkord/Oktave) */
        if (isBlack[p] && f === 5) cost += m > 1 ? 0.5 : 1.5;
        if (f >= 4 && m === 1) cost += 0.35;                           /* schwächere Finger etwas seltener */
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
      var w = rest > 0.35 || gap > 0.9 ? 0.25 : 1;   /* nach einer Pause darf die Hand frei umsetzen */
      var bi = -1, bv = 1e18;
      prev.cand.forEach(function (pc, pi) {
        /* jeder neue Ton wird am nächstgelegenen Ton davor gemessen (so zählt im Akkord der passende Finger) */
        var t = 0;
        s.ps.forEach(function (nb, j) { var bj = 0, bd = 1e9; prev.ps.forEach(function (na, q) { var dd = Math.abs(na.p - nb.p); if (dd < bd) { bd = dd; bj = q; } }); t += spanCost(pc.fs[bj], prev.ps[bj].p, cd.fs[j], nb.p, side, true); });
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
  for (var pass = 0; pass < 2; pass++) st.forEach(function (s, k) {
    s.ps.forEach(function (n, i) {
      var cnt = {}, tot = 0;
      for (var q = k - 8; q <= k + 8; q++) { var o = st[q]; if (!o || Math.abs(o.e.s - s.e.s) > 1.6) continue; o.ps.forEach(function (m) { if (m.p === n.p && m.hf) { cnt[m.hf] = (cnt[m.hf] || 0) + 1; tot++; } }); }
      if (tot < 3) return;
      var bf = n.hf; Object.keys(cnt).forEach(function (f) { if (cnt[f] > cnt[bf] || !cnt[bf]) bf = +f; });
      if (bf === n.hf || cnt[bf] < tot * 0.5) return;
      if (s.ps.some(function (m, j) { return j !== i && (m.hf === bf || (j < i ? m.hf >= bf : m.hf <= bf)); })) return;
      n.hf = bf;
    });
  });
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
      L.forEach(function (x) { if (x.h0 && x.h0 !== 'L') c += 0.8; }); R.forEach(function (x) { if (x.h0 && x.h0 !== 'R') c += 0.8; });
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
function planHand(hk) {
  var side = hk === 'R' ? 1 : -1, N = S.notes.filter(function (n) { return n.h === hk; }).sort(function (x, y) { return x.s - y.s; });
  var o = HF.map(function (f) { return side * f.rx / HKEY; });
  /* Reichweite wie beim Zeichnen: kleiner Finger spreizt weit ab, der Daumen ist durch seine Länge begrenzt (gemessen: gut 1,3 Tasten) */
  var reach = HF.map(function (f, i) { return (f.L * Math.sin(Math.min(f.rot * SPRM[i], i === 0 ? 0.7 : i === 4 ? 0.95 : 0.6)) * (i === 0 ? 0.85 : 1) + Math.abs(FANT[i][1]) + Math.abs(FANT[i][0]) * Math.hypot(f.tx, f.ty - wristY()) * 0.6) / HKEY + (i === 0 || i === 4 ? 0.6 : 0); });   /* außen darf der Finger die Taste auch am Rand treffen */
  var lo = 1e9, hi = -1e9; o.forEach(function (x, i) { lo = Math.min(lo, x - reach[i] * 0.85); hi = Math.max(hi, x + reach[i] * 0.85); });
  var ord = [0, 1, 2, 3, 4].sort(function (x, y) { return o[x] - o[y]; });
  var rc = (Math.min.apply(null, o) + Math.max.apply(null, o)) / 2;
  var ev = [];
  N.forEach(function (n) { var e = ev[ev.length - 1]; if (e && n.s - e.s < 0.06) e.n.push(n); else ev.push({ s: n.s, n: [n] }); });
  fingerDP(ev, side);
  /* Handlage je Ereignis: wo die Hand liegen kann, damit jeder Finger seinen Ton erreicht */
  ev.forEach(function (e) {
    var I0 = -1e9, I1 = 1e9, sum = 0;
    e.n.forEach(function (n) { var f = n.hf - 1, u = keyU(n.p) - o[f]; sum += u; I0 = Math.max(I0, u - reach[f] * 0.9); I1 = Math.min(I1, u + reach[f] * 0.9); });
    e.id = sum / e.n.length; if (I0 > I1) I0 = I1 = e.id; e.I0 = I0; e.I1 = I1;
    e.blk = e.n.some(function (n) { return isBlack[n.p]; });
  });
  /* Lagen: die Hand bleibt, solange alle Töne erreichbar sind, und setzt erst um, wenn es sein muss */
  var B = [], cur = null;
  ev.forEach(function (e) {
    if (cur && e.s - cur.t1 < 1.6 && Math.max(cur.j0, e.I0) <= Math.min(cur.j1, e.I1)) {
      cur.j0 = Math.max(cur.j0, e.I0); cur.j1 = Math.min(cur.j1, e.I1); cur.ev.push(e); cur.t1 = e.s; cur.ids += e.id; cur.nb += e.blk ? 1 : 0;
    } else { cur = { j0: e.I0, j1: e.I1, ev: [e], t0: e.s, t1: e.s, ids: e.id, nb: e.blk ? 1 : 0 }; B.push(cur); }
  });
  B.forEach(function (b) { b.P = clamp(b.ids / b.ev.length, b.j0, b.j1); b.up = Math.min(1, b.nb / b.ev.length * 1.6);
    /* Spannweite der ganzen Lage: so weit bleibt die Hand gespreizt, solange sie hier spielt (nicht bei jedem Ton auf und zu) */
    var u0 = 1e9, u1 = -1e9; b.ev.forEach(function (e) { e.n.forEach(function (n) { var u = keyU(n.p); u0 = Math.min(u0, u); u1 = Math.max(u1, u); }); }); b.span = u1 - u0; b.ev.forEach(function (e) { e.n.forEach(function (n) { n.hb = b; }); }); });
  /* Lage glätten: innerhalb dessen, was erreichbar ist, liegt die Hand näher an der vorigen und nächsten Lage (weniger Hin und Her) */
  B.forEach(function (b) { b.c = b.P; });
  for (var it = 0; it < 12; it++) for (var k = 0; k < B.length; k++) {
    var b = B[k], pb = B[k - 1], nb = B[k + 1], s = 0.4 * b.c, w = 0.4;
    if (pb && b.t0 - pb.t1 < 1) { s += 0.3 * pb.P; w += 0.3; }
    if (nb && nb.t0 - b.t1 < 1) { s += 0.3 * nb.P; w += 0.3; }
    var mg = Math.min(0.2, (b.j1 - b.j0) / 2);   /* nicht ganz an den Rand des Erreichbaren: dort hängt der Finger knapp daneben */
    b.P = clamp(s / w, b.j0 + mg, b.j1 - mg);
  }
  for (var k = 0; k < B.length; k++) {
    var b = B[k], nb = B[k + 1];
    if (!nb) { b.dep = 1e9; b.arr = 1e9; break; }
    var md = clamp(0.14 + 0.04 * Math.abs(nb.P - b.P), 0.16, 0.5), arr = nb.t0 - 0.025, dep = Math.max(b.t1 + 0.1, arr - md);
    /* die letzten Töne der Lage klingen noch: bei kleinem Umgreifen bleibt die Hand, bis sie fast aus sind */
    var lastE = b.ev[b.ev.length - 1], endL = Math.max.apply(null, lastE.n.map(function (n) { return n.e; }));
    var gp = nb.t0 - b.t1;
    if (Math.abs(nb.P - b.P) < 2.5 && gp < 0.4) { dep = b.t1 + Math.min(0.06, gp * 0.25); arr = nb.t0 - 0.015; }   /* schnelles Hin und Her (weite Begleitfigur): die Hand pendelt gleichmäßig, gleich nach dem Anschlag */
    else if (Math.abs(nb.P - b.P) < 2.5) dep = Math.max(dep, Math.min(endL - 0.02, arr - 0.08));
    if (dep > arr - 0.06 && !(Math.abs(nb.P - b.P) < 2.5 && gp < 0.4)) dep = arr - 0.06;
    if (dep < b.t1) dep = Math.min(b.t1 + 0.02, arr - 0.02);
    b.dep = dep; b.arr = Math.max(arr, dep + 0.03);
  }
  return B;
}
function handPlans() {
  var nL = 0; for (var i = 0; i < S.notes.length; i++) if (S.notes[i].h === 'L') nL++;
  var sig = S.notes.length + '|' + nL + '|' + (S.songId || S.key || '');
  if (sig !== HPL.sig) { HPL.sig = sig; HPL.L = planHand('L'); HPL.R = planHand('R'); }
  return HPL;
}
function planAt(B, t) {
  if (!B || !B.length) return null;
  var lo = 0, hi = B.length - 1;
  if (t < B[0].t0) return { P: B[0].P, up: B[0].up, b: B[0] };
  while (lo < hi) { var m = (lo + hi + 1) >> 1; if (B[m].t0 <= t) lo = m; else hi = m - 1; }
  var b = B[lo], nb = B[lo + 1];
  if (nb && t >= b.dep) { var f = clamp((t - b.dep) / (b.arr - b.dep), 0, 1); f = f * f * (3 - 2 * f); return { P: b.P + (nb.P - b.P) * f, up: b.up + (nb.up - b.up) * f, b: f > 0.5 ? nb : b, from: b, mv: f < 1, f: f, d: Math.abs(nb.P - b.P) }; }
  return { P: b.P, up: b.up, b: b };
}
function drawHands(t, dt, W, H, kw, hu0, keyTop, keyH, keyBot, up, nextN, CX, dpr, HXU) {
  if (!HOK) return;
  var U = kw / HKEY, yW = keyTop + keyH * 0.74, yB = keyTop + keyH * 0.42;
  ['L', 'R'].forEach(function (hk) {
    if (S.focus !== 'B' && S.focus !== hk) return;
    var h = hands[hk], side = hk === 'R' ? 1 : -1, col = COLS[hk];
    if (!h.tips || h.tips.length !== 5) h.tips = [{}, {}, {}, {}, {}];
    var PL = handPlans()[hk], ps = planAt(PL, t);
    if (!ps) return;
    var jump = ps.mv && ps.d > 2.5 && ps.f < 0.55;   /* echter Sprung: Hand in der Luft. Kleines Umsetzen: die Hand gleitet, Finger bleiben auf den Tasten */
    HDRAW = nowS;
    /* Hand fest an der Tastatur (Tasten-Einheiten), darum bleibt sie beim Zoomen auf ihren Tasten */
    var restY = yW - U * (HF[1].ry + HF[2].ry + HF[3].ry) / 3, upY = restY - (yW - yB) * 0.85;
    /* gespreizte Lage: das Handgelenk dreht leicht zum gerade gespielten Ton (weich, ohne Sprung) */
    var drift = 0;
    if (ps.b && ps.b.str && !ps.mv) {
      var ds = 0, dn = 0;
      up[hk].forEach(function (n) { if (n.hf && n.hb === ps.b && n.s <= t + 0.12 && n.e > t) { ds += keyU(n.p) - (ps.P + side * HF[n.hf - 1].rx / HKEY); dn++; } });
      var md2 = clamp((ps.b.b - ps.b.a - 6.1) / 2 + 0.6, 0.6, 2.6);
      if (dn) drift = clamp(ds / dn, -md2, md2);
    }
    if (h.dr == null || Math.abs(t - (h.lastT || 0)) > 0.5) { h.dr = drift; h.drv = 0; }
    spring(h, 'dr', drift, 12, dt);
    /* Nachführen: trifft ein drückender Finger seine Taste nicht (zu kurz, Winkel am Anschlag), rutscht die ganze Hand nach */
    if (h.fx == null || Math.abs(t - (h.lastT || 0)) > 0.5) { h.fx = 0; h.fxv = 0; h.fxT = 0; }
    spring(h, 'fx', h.fxT || 0, 7, dt);
    /* die Hand gleitet: Zielposition (Plan + Drehung + Nachführen) wird weich angefahren, ohne Ruck und ohne Zittern */
    var psN = planAt(PL, t + 0.04) || ps, fastM = (psN.mv && psN.d < 2.5) || (ps.mv && ps.d < 2.5);
    var psL = fastM ? psN : (planAt(PL, t + 0.11) || ps), pxT = psL.P + h.dr + h.fx;   /* schnelle Feder: kaum vorausschauen, sonst verlässt die Hand den Ton zu früh */   /* etwas vorausschauen: die Feder hinkt sonst hinterher */
    if (h.px == null || Math.abs(t - (h.lastT || 0)) > 0.5) { h.px = pxT; h.pxv = 0; }
    /* schnell, wenn gleich angeschlagen wird und die Hand noch weit weg ist, oder bei kurzem Umgreifen (Hand dreht sich mit, wie bei weiten Begleitfiguren) */
    spring(h, 'px', pxT, fastM ? 48 : (h.maxRes || 0) > 0.35 ? 30 : 15, dt);   /* muss gleich angeschlagen werden und die Hand ist noch weit weg: schneller hin */
    h.x = HXU(h.px, hk);
    /* Fingerziele: was klingt, drückt; was gleich kommt (in derselben Handlage), schwebt darüber */
    var tg = [null, null, null, null, null];
    up[hk].forEach(function (n) {
      if (!n.hf) return;
      var i = n.hf - 1, on = n.s <= t + 0.01 && n.e > t, soon = n.s - t;
      if (vis.split) { var sg = hk === 'L' ? vis.a : vis.b, ku = keyU(n.p); if (ku < sg.s - 0.3 || ku > sg.s + sg.w + 0.3) return; }   /* Taste liegt nicht in der eigenen Hälfte */
      /* nur Töne der aktuellen Handlage; beim Umsetzen ist die Hand in der Luft */
      /* frisch angeschlagen: der Finger bleibt auf der Taste, auch wenn die Hand schon zur nächsten Lage aufbricht (wie beim Daumenuntersatz) */
      var fresh = on && t - n.s < Math.min(0.3, (n.e - n.s) * 0.8) && (n.hb === ps.b || (ps.mv && ps.from === n.hb));
      if (!fresh) {
        if (jump || (!on && (soon > 0.25 || soon < 0))) return;
        /* klingt noch aus der vorigen Lage: nur halten, wenn der Finger ohne Verrenken hinkommt */
        if (n.hb !== ps.b && !(on && !jump && Math.abs(keyU(n.p) - (ps.P + side * HF[n.hf - 1].rx / HKEY)) < (ps.mv ? 2.2 : 1.6))) return;
      }
      var g = { n: n, on: on, soon: soon, hold: fresh && n.hb !== ps.b, x: HXU(keyU(n.p), hk), y: isBlack[n.p] ? yB : yW }, c = tg[i];   /* eigene Tastatur-Hälfte, auch bei geteilter Ansicht */
      if (!c || (on && !c.on) || (on === c.on && (on ? n.s > c.n.s : soon < c.soon))) tg[i] = g;
    });
    /* Finger: Spitze federt zum Ziel, Länge und Winkel physisch begrenzt */
    /* Höhe: bei schwarzen Tasten rutscht die ganze Hand nach oben (weich, nur senkrecht) */
    var wantUp = ps.mv ? ps.up : 0, nT = 0;
    tg.forEach(function (g, i) { if (g) { nT++; if (isBlack[g.n.p]) wantUp = Math.max(wantUp, (g.on ? 1 : 0.8) * (i === 0 ? 1.2 : 1)); } });
    if (!nT && !ps.mv) wantUp = ps.up * 0.5;
    /* weiter Griff: die Hand schiebt sich nach vorn über die Tasten, damit Daumen und kleiner Finger seitlich greifen statt sich zu strecken */
    var gu0 = tg.filter(function (g) { return g; }).map(function (g) { return keyU(g.n.p); });
    var spn = gu0.length > 1 ? Math.max.apply(null, gu0) - Math.min.apply(null, gu0) : 0;
    if (spn > 5) wantUp = Math.max(wantUp, clamp(1 + 0.3 * (spn - 5), 1, 1.9));
    /* Handlage suchen wie ein Mensch: Hand ein Stück seitlich und nach vorn schieben, bis alle Finger ihre Tasten erreichen.
       Probiert wenige Lagen durch und nimmt die mit dem kleinsten Rest (kleine Vorliebe für die Ruhelage). */
    var bspn = ps.b && ps.b.span && !jump ? ps.b.span : 0;
    /* Spreizung nach der Figur, die gerade läuft (klingende und gleich folgende Töne in Reichweite), nicht nur nach der Lage:
       bei schnellem Hin und Her (z. B. E-H-G über eine Dezime) bleibt die Hand offen, statt bei jedem Ton auf und zu zu gehen */
    if (!jump) { var wu0 = 1e9, wu1 = -1e9; up[hk].forEach(function (n) { var u = keyU(n.p); if (Math.abs(u - (ps.P + h.dr)) < 6.5) { wu0 = Math.min(wu0, u); wu1 = Math.max(wu1, u); } }); if (wu1 > wu0) bspn = Math.max(bspn, wu1 - wu0); }
    var sprO = clamp((Math.max(gu0.length > 1 ? spn : 0, bspn) - 3) / 3, 0, 1);
    var opt = tg.filter(function (g) { return g && !g.hold && (g.on || g.soon < 0.2); });
    var optKey = opt.map(function (g) { return tg.indexOf(g) + ':' + g.n.p; }).join(',') + '|' + Math.round((ps.P + h.dr) * 4);
    if (opt.length && optKey === h.optKey) { wantUp = h.optUp; }
    else if (opt.length && !jump) {
      h.optKey = optKey;
      var wy0 = HM.palm.off[1] + HM.palm.h * 0.92 - HA[1], ro = h.rot || 0, cro = Math.cos(-ro), sro = Math.sin(-ro), bestC = 1e18, bdx = 0, bup = wantUp;
      var reachErr = function (i, g, hx, hy) {
        var f = HF[i], rmax = f.rot * (1 + sprO * (SPRM[i] - 1)), lx0 = side * (g.x - hx) / U, bk = isBlack[g.n.p];
        var ya = ((bk ? keyTop + keyH * 0.16 : keyTop + keyH * 0.64) - hy) / U, yb = ((bk ? keyTop + keyH * 0.56 : keyTop + keyH * 0.93) - hy) / U, be = 1e9;
        for (var s = 0; s <= 4; s++) {
          var yy = ya + (yb - ya) * s / 4, dx = lx0, dy = yy - wy0, hx2 = dx * cro - dy * sro, hy2 = wy0 + dx * sro + dy * cro;
          var fq = fanInv(i, fanAmt(i, sprO, (i === 0 || i === 4) ? fanNeed(i, hx2) : 0), [hx2, hy2]); hx2 = fq[0]; hy2 = fq[1];
          var vx = hx2 - BX(i, sprO), vy = hy2 - BY(i, sprO), an = Math.atan2(vy, vx) - f.phi; while (an > Math.PI) an -= 2 * Math.PI; while (an < -Math.PI) an += 2 * Math.PI;
          an = clamp(an, -rmax, rmax); var ln = clamp(Math.hypot(vx, vy) / f.L, f.kmin, KMX(i, sprO)) * f.L, ex = BX(i, sprO) + Math.cos(f.phi + an) * ln, ey = BY(i, sprO) + Math.sin(f.phi + an) * ln;
          var er = Math.abs(ex - hx2) + Math.abs(ey - hy2) * 0.3; if (er < be) be = er;
        }
        return be;
      };
      for (var ui = 0; ui <= 5; ui++) for (var dj = -8; dj <= 8; dj++) {
        var upC = ui * 0.4, dxC = dj * 0.25, hx = HXU(ps.P + h.dr + dxC, hk), hy = restY + (upY - restY) * upC, c = 0;
        opt.forEach(function (g) { var i = tg.indexOf(g); c += (g.on ? 1 : 0.6) * reachErr(i, g, hx, hy); });
        c += HKEY * (0.06 * Math.abs(dxC) + 0.05 * Math.abs(upC - wantUp) + 0.1 * Math.abs(dxC - (h.fxT || 0)) + 0.06 * Math.abs(upC - (h.optUp || 0)));
        if (c < bestC) { bestC = c; bdx = dxC; bup = upC; }
      }
      h.fxT = bdx; wantUp = bup; h.optUp = bup;
    } else if (!opt.length) { h.fxT = (h.fxT || 0) * 0.9; h.optKey = null; h.optUp = 0; }
    if (h.up == null || h.lastT == null || Math.abs(t - h.lastT) > 0.5) { h.up = wantUp; h.upv = 0; }
    h.lastT = t; spring(h, 'up', wantUp, 9, dt);
    h.y = restY + (upY - restY) * clamp(h.up, 0, 2);
    var sc = handCanvas(h, U, dpr), A = h.xA, B = h.xB;
    A.setTransform(1, 0, 0, 1, 0, 0); A.clearRect(0, 0, h.cA.width, h.cA.height);
    A.setTransform(sc, 0, 0, sc, -HBOX.x0 * sc, -HBOX.y0 * sc);
    A.imageSmoothingEnabled = true; A.imageSmoothingQuality = 'high';
    /* Handgelenk: die Hand dreht sich leicht zu den Tönen, die sie gerade spielt.
       Gemessen wird, wie weit die Ziele seitlich von der Ruhelage der Finger liegen. */
    var wx = 0, wy = HM.palm.off[1] + HM.palm.h * 0.92 - HA[1], rs = 0, rw = 0;
    tg.forEach(function (g, i) { if (!g) return; var w = g.on ? 1 : 0.5, gx = side * (g.x - h.x) / U, f = HF[i]; rs += w * (gx - f.rx) / Math.max(60, wy - f.ry); rw += w; });
    var rotT = rw ? clamp(Math.asin(clamp(rs / rw, -0.6, 0.6)) * 0.85, -0.3, 0.3) : 0;
    if (h.rot == null || Math.abs(t - (h.lastT || 0)) > 0.5) { h.rot = rotT; h.rotv = 0; }
    spring(h, 'rot', rotT, 10, dt);
    var cr = Math.cos(-h.rot), sr = Math.sin(-h.rot);
    function toHand(x, y) { var dx = x - wx, dy = y - wy; return [wx + dx * cr - dy * sr, wy + dx * sr + dy * cr]; }
    /* weiter Griff (z. B. Oktave): Daumen und kleiner Finger spreizen sich weit ab, wie bei einer echten Hand */
    var gu = tg.filter(function (g) { return g && (g.on || g.soon < 0.1); }).map(function (g) { return keyU(g.n.p); }), sprT = clamp((Math.max(gu.length > 1 ? Math.max.apply(null, gu) - Math.min.apply(null, gu) : 0, bspn) - 3) / 3, 0, 1), spr;
    /* Spreizung baut sich weich auf und ab (lässt ein Finger los, schnappt die Hand nicht zusammen) */
    if (h.spr == null || Math.abs(t - (h.lastT2 || 0)) > 0.5) { h.spr = sprT; h.sprv = 0; } h.lastT2 = t; spring(h, 'spr', Math.max(sprT, h.spr > 0.3 && tg.some(function (g) { return g && g.on; }) ? h.spr * 0.98 : 0), 7, dt); spr = clamp(h.spr, 0, 1);
    /* Fächer: wie weit Daumen und kleiner Finger samt Ballen aus dem Handgelenk ausschwenken */
    if (!h.fan || Math.abs(t - (h.lastT3 || 0)) > 0.5) { h.fan = [0, 0, 0, 0, 0]; h.fanv = [0, 0, 0, 0, 0]; } h.lastT3 = t;
    for (var fi = 0; fi < 5; fi++) {
      var nd = 0, gq = tg[fi];
      if ((fi === 0 || fi === 4) && gq && !gq.hold && (gq.on || gq.soon < 0.25)) nd = fanNeed(fi, toHand(side * (gq.x - h.x) / U, (gq.y - h.y) / U)[0]);
      var fo = { v: h.fan[fi], vv: h.fanv[fi] }; spring(fo, 'v', fanAmt(fi, spr, nd), 14, dt); h.fan[fi] = fo.v; h.fanv[fi] = fo.vv;
    }
    var pose = [];
    function rotOf(i) { return HF[i].rot * (1 + spr * (SPRM[i] - 1)); }
    for (var i = 0; i < 5; i++) {
      var f = HF[i], g = tg[i], tip = h.tips[i], lx, ly, press = false;
      if (g) {
        lx = side * (g.x - h.x) / U; ly = (g.y - h.y) / U;
        /* irgendwo auf der Taste ist richtig: die Höhe nehmen, bei der der Finger die Taste seitlich trifft */
        var bk = isBlack[g.n.p], y0 = ((bk ? keyTop + keyH * 0.16 : keyTop + keyH * 0.64) - h.y) / U, y1 = ((bk ? keyTop + keyH * 0.56 : keyTop + keyH * 0.93) - h.y) / U, bestE = 1e9, bestY = ly;
        for (var sy = 0; sy <= 8; sy++) {
          var yy = y0 + (y1 - y0) * sy / 8, hp = fanInv(i, h.fan[i], toHand(lx, yy)), vx0 = hp[0] - BX(i, spr), vy0 = hp[1] - BY(i, spr), a0 = Math.atan2(vy0, vx0) - f.phi;
          while (a0 > Math.PI) a0 -= 2 * Math.PI; while (a0 < -Math.PI) a0 += 2 * Math.PI;
          a0 = clamp(a0, -rotOf(i), rotOf(i)); var l0 = clamp(Math.hypot(vx0, vy0) / f.L, f.kmin, KMX(i, spr)) * f.L;
          var ex0 = BX(i, spr) + Math.cos(f.phi + a0) * l0, ey0 = BY(i, spr) + Math.sin(f.phi + a0) * l0, er = Math.abs(ex0 - hp[0]) + Math.abs(ey0 - hp[1]) * 0.25 + 0.08 * Math.abs(yy - ly);
          if (er < bestE) { bestE = er; bestY = yy; g.res = (ex0 - hp[0]); }
        }
        var hq = fanInv(i, h.fan[i], toHand(lx, bestY)); lx = hq[0]; ly = hq[1];   /* im Rahmen des ausgeschwenkten Fingers */
        g.lift = g.on && (g.hold || t - g.n.s > 0.04) && Math.abs(g.res) * U / kw > (g.hold ? 0.42 : 0.5);   /* lieber anheben als sichtbar neben die Taste drücken */
        if (g.lift) { /* Hand ist schon zu weit weg: Finger löst sich von der Taste */ lx = lx * 0.5 + f.rx * 0.5; ly = ly * 0.5 + f.ry * 0.5 - 12; }
        else if (g.on) { press = true; }
        else if (Math.abs(g.res) * U / kw > 0.6 && g.soon > 0.1) { /* Taste noch außer Reichweite: Finger bleibt locker in der Hand, statt sich hinzustrecken */ var rl = clamp((g.soon - 0.1) / 0.12, 0, 1); lx = lx * (1 - rl) + f.rx * rl; ly = ly * (1 - rl) + (f.ry - 6) * rl; }
        else { /* kurz vor dem Anschlag: knapp über der Taste schweben */ var hov = clamp(g.soon / 0.35, 0, 1); ly += 10 * hov; lx = lx * (1 - hov * 0.3) + f.rx * hov * 0.3; }
      } else { lx = f.rx; ly = f.ry; }
      if (tip.x == null) { tip.x = lx; tip.y = ly; }
      spring(tip, 'x', lx, g ? (g.on ? 60 : 42) : 12, dt); spring(tip, 'y', ly, g ? (g.on ? 60 : 42) : 12, dt);
      var vx = tip.x - BX(i, spr), vy = tip.y - BY(i, spr), ang = Math.atan2(vy, vx), len = Math.hypot(vx, vy), da = ang - f.phi;
      while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      da = clamp(da, -rotOf(i), rotOf(i));
      var k = clamp(len / f.L, f.kmin, KMX(i, spr)) * (press ? 0.985 : 1);
      tip.press = press; if (press && g) FKEY[g.n.p] = nowS;
      pose.push({ i: i, a: f.phi + da, k: k, press: press });
    }
    h.maxRes = 0; tg.forEach(function (g) { if (g && !g.hold && g.res != null && (g.on ? t - g.n.s < 0.1 : g.soon < 0.15)) h.maxRes = Math.max(h.maxRes, Math.abs(g.res) * U / kw); });
    /* zeichnen: Finger (hinten nach vorn), dann Handrücken darüber */
    if (window.__hd) window.__hd.push({ px: +h.px.toFixed(3), vs: +vis.s.toFixed(3), vw: +vis.w.toFixed(3), fresh: up[hk].filter(function (n) { return n.s <= t + 0.01 && n.e > t && t - n.s < 0.25; }).map(function (n) { return [n.p, +(t - n.s).toFixed(3), n.hf || 0, n.hb === ps.b ? 1 : 0, ps.mv ? +ps.f.toFixed(2) : -1]; }), P: +(ps.P + h.dr).toFixed(3), t: +t.toFixed(3), w: +performance.now().toFixed(1), hk: hk, x: +h.x.toFixed(2), y: +h.y.toFixed(2), kw: +kw.toFixed(3), c60: +CX(60).toFixed(2), U: U,
      f: pose.map(function (p, i) { var g = tg[i], f = HF[i]; var ep1 = fanFwd(i, h.fan[i], [BX(i, spr) + Math.cos(p.a) * f.L * p.k, BY(i, spr) + Math.sin(p.a) * f.L * p.k]), ex1 = ep1[0] - wx, ey1 = ep1[1] - wy, ex = wx + ex1 * Math.cos(h.rot) - ey1 * Math.sin(h.rot), ey = wy + ex1 * Math.sin(h.rot) + ey1 * Math.cos(h.rot);
        return [+(p.a - f.phi).toFixed(3), +p.k.toFixed(3), g ? g.n.p : 0, g && g.on ? 1 : 0, +(h.x + side * ex * U).toFixed(1), +(h.y + ey * U).toFixed(1), g ? +g.x.toFixed(1) : 0, g && g.res != null ? +(g.res * U / kw).toFixed(2) : 0, g && g.lift ? 1 : 0, +(p.a - f.phi).toFixed(2), +rotOf(i).toFixed(2)]; }), rot: +h.rot.toFixed(3), fx: +(h.fx || 0).toFixed(2), fan: h.fan.map(function (v) { return +v.toFixed(2); }), spr: +spr.toFixed(2), up: +h.up.toFixed(2) });
    var order = [4, 3, 2, 1, 0];
    order.forEach(function (i) {
      var f = HF[i], p = pose[i], m = f.m;
      var FT = FANT[i], fs = h.fan[i]; A.save(); A.translate(FT[1] * fs, FT[2] * fs + wristY()); A.rotate(FT[0] * fs); A.translate(0, -wristY());
      A.translate(BX(i, spr), BY(i, spr)); A.rotate(p.a); A.scale(p.k, 1); A.rotate(-f.phi); A.translate(-f.bx, -f.by);
      A.drawImage(HIMG, m.ax, 0, m.w, m.h, m.off[0] - HA[0], m.off[1] - HA[1], m.w, m.h);
      if (p.press) {
        /* gedrückt: Fingerkuppe dunkler, Druck sichtbar */
        A.globalCompositeOperation = 'source-atop';
        var tx = f.tx, ty = f.ty, rg = A.createRadialGradient(tx, ty + 18, 4, tx, ty + 18, 46);
        rg.addColorStop(0, 'rgba(150,70,45,.30)'); rg.addColorStop(1, 'rgba(150,70,45,0)');
        A.fillStyle = rg; A.fillRect(tx - 60, ty - 40, 120, 130);
        A.globalCompositeOperation = 'source-over';
      }
      A.restore();
    });
    drawPalm(A, h.fan);
    /* Silhouette in Handfarbe für Umriss und Leuchten */
    B.setTransform(1, 0, 0, 1, 0, 0); B.globalCompositeOperation = 'source-over'; B.clearRect(0, 0, h.cB.width, h.cB.height);
    B.drawImage(h.cA, 0, 0); B.globalCompositeOperation = 'source-in'; B.fillStyle = rgba(col.rgb, 1); B.fillRect(0, 0, h.cB.width, h.cB.height); B.globalCompositeOperation = 'source-over';
    /* auf die Bühne */
    var ox = HBOX.x0 * U, oy = HBOX.y0 * U, cw = h.cA.width / dpr, ch = h.cA.height / dpr;
    /* beim Umsetzen hebt sich die Hand kurz an (etwas größer), dann ist der Sprung als Bewegung lesbar */
    var lift = ps.mv ? Math.sin(Math.PI * (ps.f || 0)) * Math.min(0.06, 0.012 * (ps.d || 0)) : 0;
    cx.save();
    /* geteilte Ansicht: jede Hand bleibt in ihrer eigenen Tastatur-Hälfte, nichts ragt in den Trennbalken */
    if (vis.split) { var sx0 = hk === 'L' ? 0 : HXU(vis.b.s, 'R'), sx1 = hk === 'L' ? HXU(vis.a.s + vis.a.w, 'L') : W; cx.beginPath(); cx.rect(sx0, 0, sx1 - sx0, H); cx.clip(); }
    cx.translate(h.x, h.y); cx.scale(side * (1 + lift), 1 + lift);
    cx.translate(wx * U, wy * U); cx.rotate(h.rot); cx.translate(-wx * U, -wy * U);
    /* Leuchten unter gedrückten Fingerkuppen */
    cx.globalCompositeOperation = 'lighter';
    pose.forEach(function (p) {
      if (!p.press) return; var f = HF[p.i], ep = fanFwd(p.i, h.fan[p.i], [BX(p.i, spr) + Math.cos(p.a) * f.L * p.k, BY(p.i, spr) + Math.sin(p.a) * f.L * p.k]), ex = ep[0], ey = ep[1], r = kw * 1.1;
      var rg2 = cx.createRadialGradient(ex * U, ey * U, 0, ex * U, ey * U, r); rg2.addColorStop(0, rgba(col.rgb, 0.55)); rg2.addColorStop(1, rgba(col.rgb, 0));
      cx.fillStyle = rg2; cx.fillRect(ex * U - r, ey * U - r, r * 2, r * 2);
    });
    cx.globalCompositeOperation = 'source-over';
    var ow = Math.max(1.2, Math.min(2.6, kw * 0.07));
    cx.shadowColor = rgba(col.rgb, 0.85); cx.shadowBlur = Math.max(6, kw * 0.35);
    cx.drawImage(h.cB, ox, oy, cw, ch);
    cx.shadowBlur = 0; cx.shadowColor = 'transparent';
    for (var q = 0; q < 8; q++) { var an = q * Math.PI / 4; cx.drawImage(h.cB, ox + Math.cos(an) * ow, oy + Math.sin(an) * ow, cw, ch); }
    cx.shadowColor = 'rgba(0,0,0,.45)'; cx.shadowBlur = kw * 0.5; cx.shadowOffsetY = kw * 0.18;
    cx.drawImage(h.cA, ox, oy, cw, ch);
    cx.restore();
  });
}

function hcx0() { return 0; }

/* ============ Hauptschleife ============ */
function tick(ts) {
  var dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016); lastTs = ts; nowS = ts / 1000;
  if (S.demo) { demoT = (ts / 1000) % DEMO_LEN; wake = 10; }
  else if (!v.paused) {
    var tt = T();
    if (S.stepOn && S.stopAt != null && tt >= S.stopAt - 0.012) { v.pause(); seekDisp(S.stopAt + 0.015); S.stopAt = null; updateUI(); }
    else if (S.loopOn && S.A != null && S.B != null && S.B > S.A && v.currentTime >= S.B) { v.currentTime = S.A; armStop(); }
    $('tcur').textContent = fmt(v.currentTime); $('ncur').textContent = Math.max(0, evIdx(T()) + 1);
    wake = 120;
  }
  pracTick(); metroTick(); practiceClock(dt);
  if (parts.length) wake = Math.max(wake, 2);
  if (wake > 0) { wake--; frame(dt); drawTimeline(); }
  requestAnimationFrame(tick);
}
window.addEventListener('resize', function () { renderTimelineLayer(); dirty(); });
window.addEventListener('orientationchange', function () { setTimeout(function () { renderTimelineLayer(); dirty(); }, 250); });


/* ============ Mithören: ich höre dir zu, sage was falsch war und springe weiter ============ */
var M = { on: false, ctx: null, stream: null, proc: null, ring: new Float32Array(32768), wpos: 0, total: 0, sr: 44100, an: null, od: null, ses: null, timer: null, i: 0, ok: 0, bad: 0, E: [], hide: 0 };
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
  $('mnotes').innerHTML = E.map(function (p, k) { return '<i' + (okf && okf[k] ? ' class="ok"' : '') + '>' + nmo(p) + '</i>'; }).join('');
  $('mhear').textContent = hear === 'Spiele die leuchtenden Tasten' ? '' : (hear || '');
}
function micTarget(k, prevK) {
  if (k < 0) k = 0; if (k >= S.vevents.length) return P.active ? pracFinish() : micDone();
  if (P.active && P.mode === 'wait' && k > P.k1) return pracFinish();
  M.fails = 0; M.adv = false; M.i = k; M.E = evPitches(k); M.ses.setTarget(M.E, M.total / M.sr, prevK != null ? evPitches(prevK) : null);
  recLog('target', { k: k, E: M.E, vt: +S.vevents[k].t.toFixed(3) });
  if (!v.paused) v.pause();
  seekDisp(S.vevents[k].t + 0.015); armStopOff(); updateUI();
  micShow(M.E, null, '', 'Spiele die leuchtenden Tasten');
}
function armStopOff() { S.stopAt = null; }
function micDone() { micShow([], null, 'good', 'Alle Töne geschafft', 'Geschafft!'); toast('Geschafft! ' + M.ok + ' Töne richtig, ' + M.bad + ' Fehlversuche'); M.i = S.vevents.length; }
function micResync() {
  if (!M.on) return;
  if (P.active && (P.mode === 'play' || P.flowTo != null)) return;
  var i = evIdx(T()), E = S.vevents, k = (i >= 0 && Math.abs(E[i].t - T()) < 0.06) ? i : i + 1;
  k = Math.min(k, E.length - 1);
  if (k === M.i && M.E.length && !M.adv && v.paused) return;
  M.ses.used = -9; M.ses.ons = []; micTarget(k, null);
}
function micTick() {
  if (!M.on || !M.an) return;
  var N = 16384, win = new Float32Array(N), rl = M.ring.length, st = (M.wpos - N + rl * 2) % rl;
  for (var j = 0; j < N; j++) win[j] = M.ring[(st + j) % rl];
  var t = M.total / M.sr, L = M.an.run(win).L, Ls = Float32Array.from(M.an2.run(win.subarray(N - 4096)).L);
  if (L.rms != null) { var mb = $('micbar'); if (mb) mb.style.setProperty('--lv', clamp((L.rms + 62) / 40, 0.12, 1).toFixed(2)); }
  /* Verlauf immer mitschreiben: so erkennt die App, ob ein Ton neu angeschlagen wurde */
  if (M.live < 0 || t < M.live + 0.7) { M.ses.observe(L, t, Ls); return; }   /* Mikro fährt hoch: das Einschalten ist kein Anschlag */
  if (P.active && P.mode === 'play') { if (!v.paused && !MET.cnt) followTick(L, Ls, t); else M.ses.observe(L, t, Ls); return; }
  if (!v.paused || !M.E.length || M.i >= S.vevents.length) { M.ses.observe(L, t, Ls); return; }
  if (M.an.track(M.E)) L = M.an.run(win).L;
  var r = M.ses.push(L, t, Ls);
  var now = performance.now();
  if (M.adv) return;
  if (r.status === 'ok') {
    recLog('ok', { k: M.i });
    M.ok++; M.adv = true; micShow(M.E, M.E.map(function () { return true; }), 'good', 'Richtig', 'Super'); flashKeys(M.E, true);
    P.combo = (M.fails ? 0 : (P.combo || 0) + 1); hitFx(P.combo >= 5 ? 'Stark' : 'Richtig', 'good');
    var k = M.i; M.hide = now + 400;
    if (pracOnOk(k)) return;
    setTimeout(function () { if (M.on && M.i === k) micTarget(k + 1, k); }, 260);
    M.i = k;
  } else if (r.status === 'wrong') {
    recLog('wrong', { k: M.i, heard: r.wrong || [], missing: r.missing || [] });
    M.bad++; M.fails = (M.fails || 0) + 1; P.combo = 0; pracOnWrong(M.i); flashKeys((r.wrong && r.wrong.length) ? r.wrong : M.E, false);
    var heard = (r.wrong || []).map(nmo).join(', '), miss = (r.missing || []).map(nmo).join(' + ');
    var msg = heard ? 'Gehört: ' + heard + '. Gesucht: ' + M.E.map(nmo).join(' + ') : 'Nicht alles gehört. Es fehlt: ' + (miss || M.E.map(nmo).join(' + '));
    micShow(M.E, r.ok, 'bad', msg + (M.fails >= 3 ? '. Zu schwer? Tippe ⏭ zum Überspringen' : '. Nochmal!'), 'Falsch');
    M.hide = now + 2600;
  } else if (r.voice && !M.hide) { micShow(M.E, r.ok, '', 'Stimme gehört. Ich warte auf die Tasten');
  } else if (now > M.hide && M.hide) { M.hide = 0; micShow(M.E, r.ok, '', 'Spiele die leuchtenden Tasten'); }
  else if (!M.hide) { var okc = r.ok.filter(Boolean).length; if (okc) micShow(M.E, r.ok, '', okc + ' von ' + M.E.length + ' erkannt'); }
}
/* ---- Mikro-Test: nimmt genau das auf, was die App hört (ohne Handy-Filter), plus was sie daraus gemacht hat ---- */
var MR = { on: false, chunks: [], n: 0, log: [], t0: 0 };
function recLog(ev, d) { if (!MR.on || !M.sr) return; var o = { t: +((M.total / M.sr) - MR.t0).toFixed(3), ev: ev }; for (var k in d) o[k] = d[k]; MR.log.push(o); }
function recStart() {
  var go = function () { MR.on = true; MR.chunks = []; MR.n = 0; MR.log = []; MR.t0 = M.total / M.sr; recLog('start', { song: S.fname || S.songId || '', i: M.i, E: M.E }); $('mrec').textContent = 'Stopp'; $('mrec').classList.add('rec'); $('micbar').classList.add('rec'); toast('Aufnahme läuft. Spiel 30 bis 60 Sekunden wie immer, dann Stopp.'); };
  if (M.on) go(); else micStart(function () { go(); micResync(); });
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
  var tE = $('toast'); clearTimeout(toastT); tE.innerHTML = 'Aufnahme fertig (' + Math.round(n / sr) + ' s). <button id="rsend">An Claude senden</button><button id="rdrop">Verwerfen</button>'; tE.style.display = 'block';
  $('rdrop').onclick = function () { tE.style.display = 'none'; blob = null; };
  $('rsend').onclick = function () {
    tE.style.display = 'none';
    if (window.KTNative && KTNative.shareFile) {   /* Android-App: Teilen über das System (WhatsApp, Drive, Claude ...) */
      var fr = new FileReader(); fr.onload = function () { try { KTNative.shareFile(String(fr.result).split(',')[1], name, 'audio/wav'); } catch (e) { dl(); } }; fr.readAsDataURL(blob);
    } else if (file && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: 'Mikro-Test Klavier Trainer' }).catch(function () {});
    else dl();
  };
  function dl() { var u = URL.createObjectURL(blob), el = document.createElement('a'); el.href = u; el.download = name; document.body.appendChild(el); el.click(); setTimeout(function () { URL.revokeObjectURL(u); el.remove(); }, 4000); toast('Gespeichert: ' + name); }
}
function micStart(cb) {
  if (S.demo || !S.vevents.length) { toast('Erst ein Video wählen'); return; }
  if (!window.KTListen || !window.KTSession) { toast('Mithören nicht geladen'); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('Dieses Gerät erlaubt hier kein Mikrofon'); return; }
  navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } }).then(function (stream) {
    var AC = window.AudioContext || window.webkitAudioContext; M.ctx = new AC(); M.sr = M.ctx.sampleRate; M.stream = stream;
    var src = M.ctx.createMediaStreamSource(stream), proc = M.ctx.createScriptProcessor(4096, 1, 1), g = M.ctx.createGain(); g.gain.value = 0;
    M.an = new window.KTListen.Analyzer(M.sr, 16384); M.an2 = new window.KTListen.Analyzer(M.sr, 4096); M.od = new window.KTOnset(M.sr); M.ses = new window.KTSession();
    M.wpos = 0; M.total = 0; M.live = -1;
    proc.onaudioprocess = function (e) {
      var x = e.inputBuffer.getChannelData(0), rl = M.ring.length;
      if (MR.on) { MR.chunks.push(Float32Array.from(x)); MR.n += x.length; if (MR.n > M.sr * 90) setTimeout(recStop, 0); }
      /* viele Handys liefern anfangs Stille: erst ab echtem Signal zählt die Zeit zum Einschwingen */
      if (M.live < 0) { var ss = 0; for (var j0 = 0; j0 < x.length; j0 += 4) ss += x[j0] * x[j0]; if (ss / (x.length / 4) > 1e-11) M.live = M.total / M.sr; }
      for (var j = 0; j < x.length; j++) M.ring[(M.wpos + j) % rl] = x[j];
      M.wpos = (M.wpos + x.length) % rl; M.total += x.length;
      M.od.feed(x).forEach(function (o) { M.ses.addOnset(o); });
    };
    src.connect(proc); proc.connect(g); g.connect(M.ctx.destination); M.proc = proc;
    if (M.ctx.state === 'suspended') M.ctx.resume();
    M.on = true; M.ok = 0; M.bad = 0; S.stepOn = false; S.stopAt = null; M.timer = setInterval(micTick, 60);
    $('micbtn').classList.add('on'); $('chip').style.display = 'none'; updateUI();
    if (cb) cb(); else { micResync(); toast('Mithören an. Spiel die gezeigten Töne'); }
  }).catch(function (err) {
    var m = (err && err.name) || ''; 
    toast(m === 'NotAllowedError' || m === 'SecurityError' ? 'Mikrofon nicht erlaubt. In der Claude-Vorschau kann es gesperrt sein, in der installierten App geht es.' : 'Mikrofon nicht verfügbar');
  });
}
function micStop() {
  if (MR.on) recStop();
  if (P.active) { P.byMic = false; pracStop(); }
  M.on = false; clearInterval(M.timer);
  try { if (M.proc) M.proc.disconnect(); if (M.stream) M.stream.getTracks().forEach(function (t) { t.stop(); }); if (M.ctx) M.ctx.close(); } catch (e) {}
  M.proc = null; M.stream = null; M.ctx = null; M.an = null;
  $('micbar').style.display = 'none'; $('micbtn').classList.remove('on'); applyFocusUI(); updateUI();
}
$('micbtn').onclick = function () { if (P.active) { pracStop(); if (M.on) micStop(); return; } if (M.on) micStop(); else micStart(); };

/* ============ Einstellungen ============ */
function applySettingsUI() {
  $('sens').value = S.set.sens; $('sWidth').value = String(S.set.width); $('sFall').value = String(S.set.fall); $('sSync').value = S.set.sync;
  [['tHands', 'hands'], ['tNames', 'names'], ['tFx', 'fx'], ['tGhost', 'ghost'], ['tVideo', 'video']].forEach(function (p) { $(p[0]).classList.toggle('on', !!S.set[p[1]]); });
  $('vwrap').classList.toggle('hide', !S.set.video || !v.videoWidth);
  $('vidbtn').classList.toggle('on', !!S.set.video); setTimeout(function () { renderTimelineLayer(); dirty(); }, 60);
  $('ver').textContent = 'v' + VERSION;
  $('bkinfo').textContent = S.backend ? 'Letzter Rechenweg: ' + (BACKEND_TXT[S.backend] || S.backend) : 'Rechnet die KI-Erkennung nochmal durch';
}
function bindToggle(id, key) { $(id).onclick = function () { S.set[key] = !S.set[key]; saveSettings(); applySettingsUI(); dirty(); }; }
bindToggle('tHands', 'hands'); bindToggle('tNames', 'names'); bindToggle('tFx', 'fx'); bindToggle('tGhost', 'ghost'); bindToggle('tVideo', 'video');
$('sWidth').onchange = function () { S.set.width = this.value; saveSettings(); dirty(); };
$('sFall').onchange = function () { S.set.fall = parseFloat(this.value); saveSettings(); dirty(); };
$('sSync').oninput = function () { S.set.sync = parseInt(this.value, 10); saveSettings(); dirty(); };
$('sens').onchange = function () {
  S.set.sens = parseInt(this.value, 10); saveSettings();
  if (S.raw) { buildFromRaw(); toast(S.notes.length + ' Töne'); } else toast('Dafür einmal "Starten" bei Neu analysieren tippen');
};
$('reanalyze').onclick = function () { $('sheet').style.display = 'none'; if (S.file) { S.noPreset = true; if (window.BP && window.BP.resetBackend) window.BP.resetBackend(); analyze(); } else toast('Erst ein Video wählen'); };
$('setbtn').onclick = function () { applySettingsUI(); $('sheet').style.display = 'block'; };
$('sheet').onclick = function (e) { if (e.target === this) this.style.display = 'none'; };
$('file').onchange = function (e) { openFile(e.target.files[0]); e.target.value = ''; };
$('file2').onchange = function (e) { openFile(e.target.files[0]); e.target.value = ''; };

/* ============ Updates (Service Worker) ============ */
var swReg = null;
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  try {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      swReg = reg;
      reg.addEventListener('updatefound', function () {
        var nw = reg.installing; if (!nw) return;
        nw.addEventListener('statechange', function () { if (nw.state === 'installed' && navigator.serviceWorker.controller) toast('Neue Version ist da', 'Neu laden', function () { location.reload(); }); });
      });
    }).catch(function () {});
    document.addEventListener('visibilitychange', function () { if (!document.hidden && swReg) swReg.update().catch(function () {}); });
  } catch (e) {}
}
$('upd').onclick = function () {
  var el = $('updinfo'); el.textContent = 'Suche …';
  fetch('app.js', { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (txt) {
    var m = /var VERSION = '([^']+)'/.exec(txt);
    if (m && m[1] !== VERSION) { el.textContent = 'Neue Version ' + m[1] + ' gefunden'; if (swReg) swReg.update().catch(function () {}); toast('Neue Version ' + m[1], 'Neu laden', function () { location.reload(); }); }
    else el.textContent = 'Du hast die neueste Version';
  }).catch(function () { el.textContent = 'Keine Verbindung'; });
};

/* ============ Üben: Abschnitte, Lernweg, Warten mit Musik, Mitspielen mit Punkten, Metronom ============ */
var P = { active: false, mode: 'wait', sec: -1, hand: 'B', ev: [], k0: 0, k1: 0, bad: {}, hit: {}, offs: [], flowTo: null, flowK: -1, nextK: 0, open: [], byMic: false, endT: 0, auto: null };
var PS = { mode: 'wait', flow: true, auto: true, count: true, metro: false, music: false };
try { var _ps = JSON.parse(localStorage.getItem('kt:pset') || 'null'); if (_ps) for (var _k in _ps) PS[_k] = _ps[_k]; } catch (e) {}
function savePS() { try { localStorage.setItem('kt:pset', JSON.stringify(PS)); } catch (e) {} }
var SEC = [];
/* Abschnitte: an natürlichen Pausen trennen, etwa 8 bis 16 Sekunden lang */
function buildSections() {
  SEC = [];
  if (S.demo || !S.notes.length) return;
  var on = [];
  S.notes.slice().sort(function (a, b) { return a.s - b.s; }).forEach(function (n) { if (!on.length || n.s - on[on.length - 1] > 0.03) on.push(n.s); });
  var lastEnd = 0; S.notes.forEach(function (n) { lastEnd = Math.max(lastEnd, n.e); });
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
}
/* Fortschritt je Stück: Sterne je Abschnitt und Hand */
function progKey() { return 'kt:prog:' + (S.songId || S.key || 'x'); }
function getProg() { try { var p = JSON.parse(localStorage.getItem(progKey()) || 'null'); if (p && p.n === SEC.length) return p; } catch (e) {} return { n: SEC.length, st: {} }; }
var PROGV = 0;
function setStars(sec, hand, stars) {
  PROGV++;
  var p = getProg(), k = (sec < 0 ? 'all' : sec) + hand;
  if ((p.st[k] || 0) < stars) p.st[k] = stars;
  try { localStorage.setItem(progKey(), JSON.stringify(p)); } catch (e) {}
  libTouch();
}
function starsOf(sec, hand) { return getProg().st[(sec < 0 ? 'all' : sec) + hand] || 0; }
function starStr(n) { return '<b class="st">' + '★★★'.slice(0, n) + '</b><b class="st0">' + '★★★'.slice(0, 3 - n) + '</b>'; }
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
function secName(sec) { return sec < 0 ? 'Ganzes Stück' : 'Teil ' + (sec + 1); }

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
var MET = { ctx: null, last: -1, buf: null, cnt: false };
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
}
function countIn(cb) {
  var g = beatGrid(), sp = S.speed || 1, pr = clamp(g.p / sp, 0.35, 1.4), c = metCtx(), t0 = c.currentTime + 0.15, el = $('cnt');
  for (var i = 0; i < 4; i++) clickAt(t0 + i * pr, i === 0);
  MET.cnt = true;
  for (i = 0; i < 4; i++) (function (i) { setTimeout(function () { el.textContent = String(4 - i); el.style.display = 'flex'; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }, (0.15 + i * pr) * 1000); })(i);
  setTimeout(function () { el.style.display = 'none'; MET.cnt = false; cb(); }, (0.15 + 4 * pr) * 1000);
}
function metroTick() {
  var on = (PS.metro && !v.paused) || false;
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
function flashKeys(ps, ok, dur) { var t = performance.now() / 1000; ps.forEach(function (p) { FB.push({ p: p, ok: ok, t0: t, t1: t + (dur || (ok ? 0.5 : 0.9)) }); }); dirty(); }
function drawFeedback(X, Wd, keyTop, keyH) {
  var now = performance.now() / 1000; FB = FB.filter(function (f) { return f.t1 > now; });
  FB.forEach(function (f) {
    var x = X(f.p), w = Wd(f.p); if (x < -w || x > cv.clientWidth + w) return;
    var a = 1 - (now - f.t0) / (f.t1 - f.t0), col = f.ok ? '61,220,151' : '255,92,110', h = isBlack[f.p] ? keyH * 0.62 : keyH;
    cx.save(); cx.globalAlpha = Math.max(0, a) * 0.85; cx.shadowColor = 'rgba(' + col + ',1)'; cx.shadowBlur = 18;
    cx.fillStyle = 'rgba(' + col + ',.75)'; cx.fillRect(x + 1, keyTop + 1, w - 2, h - 2); cx.restore();
  });
  if (FB.length) wake = Math.max(wake, 2);
}

/* ---- Übung starten / beenden ---- */
function pracStart(sec, hand, mode) {
  if (S.demo || !S.notes.length) { toast('Erst ein Video wählen'); return; }
  if (!SEC.length) buildSections();
  hideRes(); $('psheet').style.display = 'none';
  P.sec = sec; P.hand = hand; P.mode = mode; PS.mode = mode; savePS();
  if (S.focus !== hand) setFocus(hand);
  var A = sec >= 0 && SEC[sec] ? SEC[sec].s : 0, B = sec >= 0 && SEC[sec] ? SEC[sec].e : (v.duration || 1e9);
  S.A = A; S.B = B; S.loopOn = mode === 'watch'; renderTimelineLayer();
  var E = S.vevents, k0 = -1, k1 = -1;
  for (var i = 0; i < E.length; i++) if (E[i].t >= A - 0.01 && E[i].t < B) { if (k0 < 0) k0 = i; k1 = i; }
  if (k0 < 0) { toast(HN[hand] + ' spielt in ' + secName(sec) + ' nichts'); return; }
  P.k0 = k0; P.k1 = k1; P.ev = []; for (i = k0; i <= k1; i++) P.ev.push({ k: i, t: E[i].t, ps: evPitches(i) });
  P.bad = {}; P.hit = {}; P.offs = []; P.flowTo = null; P.open = []; P.nextK = 0; P.active = true; P.t0 = Date.now();
  clearTimeout(P.auto); P.auto = null;
  $('pracbtn').classList.add('on'); updateUI();
  if (mode === 'watch') {
    v.muted = false; seekDisp(A);
    play();
    toast(secName(sec) + ' · ' + HN[hand] + ': läuft in Schleife');
    return;
  }
  var begin = function () {
    if (mode === 'wait') {
      v.muted = false; v.pause();
      toast(secName(sec) + ' · ' + HN[hand] + ': spiel die leuchtenden Tasten');
      micTarget(k0, null);
    } else {
      /* Musik nur auf Wunsch (mit Kopfhörern), sonst hört das Mikro die Lautsprecher mit */
      v.muted = !PS.music; v.pause();
      var lead = Math.max(0.6, Math.min(2, beatGrid().p * 2));
      seekDisp(Math.max(0, P.ev[0].t - lead * (S.speed || 1)));
      M.E = []; $('micbar').style.display = 'none';
      var go2 = function () { P.nextK = 0; P.open = []; var p = v.play(); if (p && p.catch) p.catch(function () {}); };
      if (PS.count) countIn(go2); else go2();
    }
  };
  if (!M.on) { P.byMic = true; micStart(begin); } else begin();
}
function pracStop() {
  if (!P.active) return;
  P.active = false; P.flowTo = null; P.open = []; clearTimeout(P.auto); P.auto = null;
  v.muted = false; S.loopOn = false; hideRes(); $('pracbtn').classList.remove('on');
  if (P.byMic && M.on) micStop(); P.byMic = false;
  updateUI(); renderTimelineLayer();
}
/* Warte-Modus mit Musik: nach dem richtigen Ton läuft das Video bis kurz vor den nächsten Ton */
function pracFlow(k) {
  var E = S.vevents; if (!E[k]) return;
  var to = E[k].t - 0.05;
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
function pracOnWrong(k) { if (P.active && P.mode === 'wait') P.bad[k] = true; }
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
      var off = (tv - (tm - tOn + (M.lat || 0.03)) * sp - o.e.t) / sp;   /* Sekunden, + = zu spät */
      P.hit[o.j] = true; P.offs.push(off); flashKeys(o.e.ps, true);
      timingChip(off);
      return false;
    }
    if (tv > o.close) { P.bad[o.j] = true; flashKeys(o.e.ps, false, 0.6); return false; }
    return true;
  });
}
function timingChip(off) {
  var good = Math.abs(off) <= 0.12;
  P.combo = good ? (P.combo || 0) + 1 : 0;
  hitFx(good ? 'Perfekt' : off < 0 ? 'Zu früh' : 'Zu spät', good ? 'good' : 'meh');
}
/* Rückmeldung über der Trefferlinie: Wort plus Serie richtiger Töne */
function hitFx(txt, kind) {
  var el = $('tchip'), c = P.combo || 0;
  el.innerHTML = '<b>' + txt + '</b>' + (c >= 3 ? '<span>' + c + ' in Folge</span>' : '');
  el.className = kind; el.style.display = 'flex'; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
  clearTimeout(el._t); el._t = setTimeout(function () { el.style.display = 'none'; }, 900);
}
function pracTick() {
  if (!P.active) return;
  if (P.flowTo != null && !v.paused && T() >= P.flowTo) { var k = P.flowK; P.flowTo = null; v.pause(); seekDisp(S.vevents[k].t + 0.015); micTarget(k, k - 1); }
  if (P.mode === 'play' && !v.paused && T() >= S.B - 0.02 && P.nextK >= P.ev.length) {
    v.pause(); P.open.forEach(function (o) { P.bad[o.j] = true; }); P.open = []; pracFinish();
  }
}
function pracFinish() {
  if (!P.active) return;
  v.pause(); P.flowTo = null; M.E = []; $('micbar').style.display = 'none';
  var n = P.ev.length, good = 0;
  for (var j = 0; j < n; j++) { var k = P.mode === 'play' ? j : P.ev[j].k; if (P.hit[k]) good++; }
  var pct = n ? good / n : 0, stars = pct >= 0.95 ? 3 : pct >= 0.8 ? 2 : pct >= 0.5 ? 1 : 0;
  setStars(P.sec, P.hand, stars);
  var det = P.mode === 'play' ? good + ' von ' + n + ' Tönen im Takt getroffen' : good + ' von ' + n + ' Tönen beim ersten Versuch richtig';
  var det2 = '';
  if (P.mode === 'play' && P.offs.length) {
    var early = P.offs.filter(function (o) { return o < -0.12; }).length, late = P.offs.filter(function (o) { return o > 0.12; }).length;
    det2 = 'Timing: ' + (P.offs.length - early - late) + ' genau, ' + early + ' zu früh, ' + late + ' zu spät';
  }
  var sp = S.speed || 1, tempoMsg = '';
  if (P.mode === 'play' && PS.auto) {
    var ns = sp;
    if (pct >= 0.9) ns = Math.min(1, Math.round((sp + 0.05) * 100) / 100); else if (pct < 0.6) ns = Math.max(0.3, Math.round((sp - 0.05) * 100) / 100);
    if (ns !== sp) { S.speed = ns; v.playbackRate = ns; syncSpeedUI(); tempoMsg = 'Tempo jetzt ' + Math.round(ns * 100) + ' %'; }
    else tempoMsg = 'Tempo ' + Math.round(sp * 100) + ' %';
  } else if (P.mode === 'play') tempoMsg = 'Tempo ' + Math.round(sp * 100) + ' %';
  /* je Hand zählen und die kniffligen Stellen merken */
  var hs = { L: [0, 0], R: [0, 0] }, tricky = [];
  for (var j2 = 0; j2 < n; j2++) {
    var e2 = P.ev[j2], k2 = P.mode === 'play' ? j2 : e2.k, ok2 = !!P.hit[k2], ve = S.vevents[e2.k], hh = {};
    if (ve) ve.idx.forEach(function (ix) { var nn = S.vnotes[ix]; if (nn && nn.h) hh[nn.h] = 1; });
    Object.keys(hh).forEach(function (hk) { if (hs[hk]) { hs[hk][1]++; if (ok2) hs[hk][0]++; } });
    if (!ok2 && tricky.length < 3 && (!tricky.length || e2.t - tricky[tricky.length - 1].t > 1.2)) tricky.push({ t: e2.t, ps: e2.ps });
  }
  showRes({ title: secName(P.sec) + ', ' + HN[P.hand], stars: stars, pct: Math.round(pct * 100), det: det, det2: det2 || tempoMsg, det3: det2 ? tempoMsg : '', hands: P.hand === 'B' ? hs : null, tricky: tricky });
}
function showRes(r) {
  $('rtitle').textContent = r.title;
  $('rstars').innerHTML = [0, 1, 2].map(function (i) { return '<i class="' + (i < r.stars ? 'on' : 'off') + '" style="animation-delay:' + (0.35 + i * 0.22) + 's">' + ICO.star + '</i>'; }).join('');
  var rp = $('rpct'), t0 = performance.now(), target = r.pct;
  (function cnt() { var f = Math.min(1, (performance.now() - t0) / 700); f = 1 - Math.pow(1 - f, 3); rp.textContent = Math.round(target * f) + ' %'; if (f < 1) requestAnimationFrame(cnt); })();
  $('rdet').textContent = r.det; $('rdet2').textContent = r.det2 || ''; $('rdet3').textContent = r.det3 || '';
  /* Balken je Hand und knifflige Stellen zum Antippen */
  var hb = '';
  if (r.hands) ['L', 'R'].forEach(function (hk) { var q = r.hands[hk]; if (!q[1]) return; var pc = Math.round(q[0] / q[1] * 100); hb += '<div class="rh ' + hk + '"><span>' + HN[hk] + '</span><b>' + pc + ' %</b><i><em style="width:' + pc + '%"></em></i></div>'; });
  $('rhands').innerHTML = hb;
  var tk = (r.tricky || []).map(function (q) { return '<button class="tk" data-t="' + q.t.toFixed(2) + '">' + fmt(q.t, 0) + '<small>' + q.ps.slice(0, 3).map(nmo).join(' ') + '</small></button>'; }).join('');
  $('rtricky').innerHTML = tk ? '<p>Knifflige Stellen</p><div>' + tk + '</div>' : '';
  Array.prototype.forEach.call(document.querySelectorAll('#rtricky .tk'), function (b) { b.onclick = function () { var tt = +this.dataset.t; hideRes(); pracStop(); seekDisp(Math.max(0, tt - 1.2)); toast('Stelle bei ' + fmt(tt, 0) + ': langsam anschauen, dann nochmal üben'); }; });
  $('resc').classList.toggle('win', r.stars >= 2);
  var nx = r.stars >= 2 ? nextStep(P.sec, P.hand) : null;
  var HW = { R: 'rechte Hand', L: 'linke Hand', B: 'beide Hände' };
  $('rnext').textContent = nx ? (nx.sec === P.sec ? 'Weiter: ' + HW[nx.hand] : 'Weiter: ' + secName(nx.sec)) : 'Nochmal üben';
  $('rnext').dataset.mode = nx ? 'next' : 'again';
  $('rmsg').textContent = r.stars === 3 ? 'Super gespielt!' : r.stars === 2 ? 'Gut! Weiter geht es.' : r.stars === 1 ? 'Fast. Noch einmal, dann sitzt es.' : 'Langsamer probieren, das wird.';
  $('resc').style.display = 'flex';
  /* Mitspielen mit Auto-Tempo: nach kurzer Pause automatisch weiter, Hände bleiben auf den Tasten */
  if (P.mode === 'play' && PS.auto) {
    var left = 4, b = $('ragain'); b.textContent = 'Nochmal (' + left + ')';
    clearInterval(P.auto); P.auto = setInterval(function () { left--; if (left <= 0) { clearInterval(P.auto); P.auto = null; pracStart(P.sec, P.hand, P.mode); } else b.textContent = 'Nochmal (' + left + ')'; }, 1000);
  } else $('ragain').textContent = 'Nochmal';
}
/* Zurück-Taste (Android-App): erst offene Fenster schließen, dann zur Startseite, auf der Startseite die App verlassen */
/* Hinweis auf die Android-App: nur auf Android im Browser, nicht in der App selbst */
try { if (/Android/i.test(navigator.userAgent) && !window.KTNative) $('rowapk').style.display = ''; } catch (e) {}
function ktAwake(on) { try { if (window.KTNative && KTNative.keepAwake) KTNative.keepAwake(!!on); } catch (e) {} }
window.ktBack = function () {
  var vis1 = function (id) { var e = $(id); return !!e && getComputedStyle(e).display !== 'none'; };
  if (vis1('resc')) { hideRes(); return true; }
  if (vis1('sheet')) { $('sheet').style.display = 'none'; return true; }
  if (vis1('psheet')) { $('psheet').style.display = 'none'; return true; }
  if (vis1('empty')) return false;
  if (P.active) pracStop();
  showHome(); return true;
};
function hideRes() { $('resc').style.display = 'none'; clearInterval(P.auto); P.auto = null; }
$('ragain').onclick = function () { hideRes(); pracStart(P.sec, P.hand, P.mode); };
$('rnext').onclick = function () {
  hideRes();
  if (this.dataset.mode === 'next') { var nx = nextStep(P.sec, P.hand); if (nx) { pracStart(nx.sec, nx.hand, P.mode); return; } }
  pracStart(P.sec, P.hand, P.mode);
};
$('rdone').onclick = function () { pracStop(); openPractice(); };

/* ---- Übungs-Blatt ---- */
function openPractice() {
  if (S.demo) { toast('Erst ein Video wählen'); return; }
  if (!SEC.length) buildSections();
  var h = '', st = streakInfo();
  $('pstat').innerHTML = '<span class="flame">' + ICO.flame + '</span>' + (st.days ? st.days + (st.days === 1 ? ' Tag' : ' Tage') + ' am Stück geübt, heute ' + st.today + ' min' : st.today ? 'Heute ' + st.today + ' min geübt' : 'Heute noch nicht geübt. Eine Minute reicht für die Serie.');
  var tEl = $('toast'); if (tEl) tEl.style.display = 'none';
  ['wait', 'play', 'watch'].forEach(function (m) { var b = document.querySelector('#pmodes button[data-m="' + m + '"]'); if (b) b.classList.toggle('on', PS.mode === m); });
  $('pflow').classList.toggle('on', PS.flow); $('pauto').classList.toggle('on', PS.auto); $('pcount').classList.toggle('on', PS.count); $('pmetro').classList.toggle('on', PS.metro); $('pmusic').classList.toggle('on', PS.music);
  $('rowflow').style.display = PS.mode === 'wait' ? '' : 'none'; $('rowauto').style.display = PS.mode === 'play' ? '' : 'none'; $('rowmusic').style.display = PS.mode === 'play' ? '' : 'none'; $('rowcount').style.display = PS.mode === 'watch' ? 'none' : '';
  var tot = 0, got = 0, fo = firstOpenStep();
  SEC.forEach(function (s, i) {
    var sum = 0; STEPS.forEach(function (hd) { sum += starsOf(i, hd); });
    var done = STEPS.every(function (hd) { return starsOf(i, hd) >= 2; }), cur = fo.sec === i;
    h += '<div class="prow' + (done ? ' done' : '') + (cur ? ' cur' : '') + '"><div class="node">' + (i + 1) + '</div><div class="pbody"><div class="pt"><b>' + (cur ? 'Hier geht es weiter' : 'Teil ' + (i + 1)) + '</b><small>' + fmt(s.s, 0) + ' bis ' + fmt(s.e, 0) + '</small></div><div class="ps">';
    STEPS.forEach(function (hd) { var n = starsOf(i, hd); tot += 3; got += n; h += '<button class="stp' + (cur && fo.hand === hd ? ' go' : '') + '" data-s="' + i + '" data-h="' + hd + '"><span>' + ICO[hd === 'L' ? 'handL' : hd === 'R' ? 'handR' : 'hands'] + HS[hd] + '</span>' + starStr(n) + '</button>'; });
    h += '</div></div></div>';
  });
  var nAll = starsOf(-1, 'B');
  h += '<div class="prow all' + (nAll >= 2 ? ' done' : '') + '"><div class="node">' + ICO.star + '</div><div class="pbody"><div class="pt"><b>Ganzes Stück</b><small>mit beiden Händen</small></div><div class="ps"><button class="stp wide" data-s="-1" data-h="B"><span>Durchspielen</span>' + starStr(nAll) + '</button></div></div></div>';
  $('plist').innerHTML = h;
  $('pprog').style.width = (tot ? Math.round(got / tot * 100) : 0) + '%'; $('pprogt').textContent = got + ' von ' + tot + ' Sternen gesammelt';
  $('pgo').textContent = secName(fo.sec) + ' üben, ' + (fo.hand === 'B' ? 'beide Hände' : HN[fo.hand].replace('Rechte', 'rechte').replace('Linke', 'linke')); $('pgo').dataset.s = fo.sec; $('pgo').dataset.h = fo.hand;
  Array.prototype.forEach.call(document.querySelectorAll('#plist .stp'), function (b) { b.onclick = function () { pracStart(+this.dataset.s, this.dataset.h, PS.mode); }; });
  $('psheet').style.display = 'block';
}
$('pracbtn').onclick = function () { if (P.active) { pracStop(); } openPractice(); };
$('pgo').onclick = function () { pracStart(+this.dataset.s, this.dataset.h, PS.mode); };
$('psheet').onclick = function (e) { if (e.target === this) this.style.display = 'none'; };
Array.prototype.forEach.call(document.querySelectorAll('#pmodes button'), function (b) { b.onclick = function () { PS.mode = this.dataset.m; savePS(); openPractice(); }; });
[['pflow', 'flow'], ['pauto', 'auto'], ['pcount', 'count'], ['pmetro', 'metro'], ['pmusic', 'music']].forEach(function (q) { $(q[0]).onclick = function () { PS[q[1]] = !PS[q[1]]; savePS(); this.classList.toggle('on', PS[q[1]]); }; });

/* ---- Übungszeit und Serie ---- */
var PT = { acc: 0, last: 0 };
function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function getDays() { try { return JSON.parse(localStorage.getItem('kt:days') || '{}'); } catch (e) { return {}; } }
function practiceClock(dt) {
  var active = !S.demo && (!v.paused || (M.on && P.active));
  if (!active) return;
  PT.acc += dt;
  if (PT.acc >= 10) { var d = getDays(), k = dayKey(); d[k] = (d[k] || 0) + PT.acc; PT.acc = 0; try { localStorage.setItem('kt:days', JSON.stringify(d)); } catch (e) {} }
}
function streakInfo() {
  var d = getDays(), n = 0, day = new Date(), today = Math.round((d[dayKey()] || 0) / 60);
  if ((d[dayKey(day)] || 0) < 60) day.setDate(day.getDate() - 1);
  while ((d[dayKey(day)] || 0) >= 60) { n++; day.setDate(day.getDate() - 1); }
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
function libList() { try { return JSON.parse(localStorage.getItem('kt:lib') || '[]'); } catch (e) { return []; } }
function libSave(L) { try { localStorage.setItem('kt:lib', JSON.stringify(L.slice(0, 30))); } catch (e) {} }
function libAdd(file) {
  var id = S.songId, L = libList().filter(function (x) { return x.id !== id; });
  L.unshift({ id: id, name: prettyName(file.name), file: file.name, size: file.size, type: file.type || 'video/mp4', t: Date.now(), got: 0, tot: 0, saved: false });
  libSave(L);
  if (file.size < 600e6) libDB().then(function (db) {
    return new Promise(function (res, rej) { var tx = db.transaction('v', 'readwrite'); tx.objectStore('v').put(file, id); tx.oncomplete = res; tx.onerror = function () { rej(tx.error); }; });
  }).then(function () { var L2 = libList(), it = L2.filter(function (x) { return x.id === id; })[0]; if (it) { it.saved = true; libSave(L2); } }).catch(function () {});
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
}
function libTouch() {
  var L = libList(), it = L.filter(function (x) { return x.id === S.songId; })[0]; if (!it) return;
  var p = getProg(), got = 0; Object.keys(p.st).forEach(function (k) { if (k !== 'allB') got += p.st[k]; });
  /* Sterne: je Teil und Hand bis zu 3 (vorher wurde nur 3 je Teil gerechnet, dann stand z. B. 18 von 39 statt von 117) */
  var secs = SEC.map(function (s, i) { return STEPS.every(function (hd) { return starsOf(i, hd) >= 2; }) ? 2 : STEPS.some(function (hd) { return starsOf(i, hd) > 0; }) ? 1 : 0; });
  it.t = Date.now(); it.name = $('fname').textContent || it.name; it.got = got; it.tot = SEC.length * STEPS.length * 3; it.secs = secs; it.cur = SEC.length ? firstOpenStep().sec : 0; libSave(L);
}
function libOpen(id) {
  var it = libList().filter(function (x) { return x.id === id; })[0];
  libDB().then(function (db) { return new Promise(function (res, rej) { var r = db.transaction('v').objectStore('v').get(id); r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); })
    .then(function (f) { if (!f) throw new Error('weg'); var file = f instanceof File ? f : new File([f], (it && it.file) || 'video.mp4', { type: (it && it.type) || 'video/mp4' }); openFile(file); })
    .catch(function () { toast('Dieses Video ist nicht mehr gespeichert. Bitte neu wählen.'); $('file').click(); });
}
function libRemove(id) {
  libSave(libList().filter(function (x) { return x.id !== id; }));
  libDB().then(function (db) { db.transaction('v', 'readwrite').objectStore('v').delete(id); }).catch(function () {});
  renderLib();
}
function weekHTML() {
  /* zwei Kacheln: Tagesziel als Ring, Serie als Flamme (mit der Woche darunter) */
  var d = getDays(), now = new Date(), wd = (now.getDay() + 6) % 7, st = streakInfo(), goal = 15, mins = st.today, f = Math.min(1, mins / goal), C = 150.8;
  var ring = '<svg class="gring" viewBox="0 0 58 58" role="img" aria-label="Heute ' + mins + ' von ' + goal + ' Minuten"><circle cx="29" cy="29" r="24" class="gb"/><circle cx="29" cy="29" r="24" class="gf" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - f)).toFixed(1) + '" transform="rotate(-90 29 29)"/>' + (f >= 1 ? '<path d="M20 29l6 6 12-13" class="gok"/>' : '<text x="29" y="34" text-anchor="middle">' + mins + '</text>') + '</svg>';
  var week = '<div class="week">';
  ['M', 'D', 'M', 'D', 'F', 'S', 'S'].forEach(function (lb, i) {
    var day = new Date(now); day.setDate(now.getDate() - wd + i);
    var on = (d[dayKey(day)] || 0) >= 60;
    week += '<span class="wd' + (on ? ' on' : '') + (i === wd ? ' today' : '') + '" title="' + ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'][i] + '"><i></i>' + lb + '</span>';
  });
  week += '</div>';
  return '<div class="tile tgoal">' + ring + '<div><b>' + mins + ' min</b><span>' + (f >= 1 ? 'Tagesziel geschafft' : 'von ' + goal + ' heute') + '</span></div></div>' +
    '<div class="tile tflame"><span class="flm' + (st.days ? ' lit' : '') + '">' + FLAME + '</span><div><b>' + (st.days ? st.days + (st.days === 1 ? ' Tag' : ' Tage') : 'Neue Serie') + '</b><span>' + (st.days ? 'Serie hält' : 'Eine Minute reicht') + '</span>' + week + '</div></div>';
}
var FLAME = '<svg viewBox="0 0 46 52" aria-hidden="true"><defs><linearGradient id="flg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#D23A55"/><stop offset=".55" stop-color="#FFA04C"/><stop offset="1" stop-color="#FFE7A8"/></linearGradient></defs><path d="M23 2c4 9 14 14 14 28a14 14 0 0 1-28 0c0-7 3-11 7-15 0 5 2 8 5 9-1-9 0-15 2-22z" fill="url(#flg)"/><path d="M23 27c3 4 6 6 6 10a6 6 0 0 1-12 0c0-3 2-6 6-10z" fill="#FFF6DE"/></svg>';
function greet() { var h = new Date().getHours(); return h < 5 ? 'Noch wach?' : h < 11 ? 'Guten Morgen' : h < 17 ? 'Schön, dass du da bist' : h < 22 ? 'Guten Abend' : 'Noch eine Runde?'; }
function thumbOf(id) { try { return localStorage.getItem('kt:thumb:' + id) || ''; } catch (e) { return ''; } }
/* Vorschaubild: ein Bild aus dem Video, an einer Stelle mit vielen Noten, mit eigenem Video-Element (stört die Wiedergabe nicht) */
function captureThumb(url, id) {
  if (!url || !id || thumbOf(id)) return;
  var tv = document.createElement('video'); tv.muted = true; tv.playsInline = true; tv.preload = 'auto'; tv.src = url;
  tv.onloadedmetadata = function () { tv.currentTime = Math.min(Math.max(1, tv.duration * 0.33), tv.duration - 0.5); };
  tv.onseeked = function () {
    try {
      var c = document.createElement('canvas'), w = 320, h = Math.round(w * (tv.videoHeight / tv.videoWidth || 0.5625)); c.width = w; c.height = Math.min(h, 240);
      c.getContext('2d').drawImage(tv, 0, (c.height - h) / 2, w, h);
      localStorage.setItem('kt:thumb:' + id, c.toDataURL('image/jpeg', 0.72));
      if ($('empty').style.display !== 'none') renderLib();
    } catch (e) {}
    tv.removeAttribute('src'); tv.load();
  };
}
function curSecIdx() { var t = T(); for (var i = 0; i < SEC.length; i++) if (t >= SEC[i].s - 0.05 && t < SEC[i].e) return i; return -1; }
function secBar() {
  var b = $('secbar'); if (!b) return;
  if (S.demo || !SEC.length) { b.innerHTML = ''; b.style.display = 'none'; return; }
  var cur = P.active ? P.sec : curSecIdx(), key = SEC.length + ':' + cur + ':' + PROGV + ':' + (S.songId || '');
  if (b._k === key) return; b._k = key; b.style.display = '';
  b.innerHTML = SEC.map(function (s, i) { var dn = STEPS.every(function (hd) { return starsOf(i, hd) >= 2; }); return '<i class="' + (dn ? 'dn' : '') + (i === cur ? ' cu' : '') + '" data-s="' + i + '" title="Teil ' + (i + 1) + '"></i>'; }).join('');
}
function updateSub() {
  secBar();
  var el = $('fsub'); if (!el) return;
  if (S.demo) { el.textContent = ''; return; }
  if (P.active) { el.textContent = secName(P.sec) + ', ' + HN[P.hand]; return; }
  var i = curSecIdx(); el.textContent = SEC.length ? (i >= 0 ? 'Teil ' + (i + 1) + ' von ' + SEC.length : SEC.length + ' Teile') : '';
}
function showHome() {
  if (M.on) micStop(); if (!v.paused) v.pause();
  try { if (!S.demo && S.songId && S.notes && S.notes.length) { if (!SEC.length) buildSections(); libTouch(); } } catch (e) {}
  $('empty').style.display = 'block'; $('empty').scrollTop = 0; renderLib(); ktAwake(false);
}
function renderLib() {
  var L = libList(), box = $('lib');
  $('streak').innerHTML = weekHTML(); var gr = $('greet'); if (gr) gr.textContent = greet();
  $('intro').style.display = L.length ? 'none' : '';
  if (!L.length) { box.style.display = 'none'; startDemo(); return; }
  stopDemo();
  box.style.display = 'block';
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var it = L[0], th = thumbOf(it.id), open = !S.demo && S.songId === it.id, secs = it.secs || [], cur = it.cur || 0;
  /* Teile des Stücks als kleine Tasten: gold = geschafft, hell = jetzt dran */
  var keys = secs.length ? '<div class="skeys" aria-label="' + secs.filter(function (x) { return x === 2; }).length + ' von ' + secs.length + ' Teilen geschafft">' + secs.map(function (x, i) { return '<i class="' + (x === 2 ? 'dn' : i === cur ? 'cu' : x ? 'st' : '') + '"></i>'; }).join('') + '</div>' : '';
  var sub = secs.length ? 'Teil ' + (cur + 1) + ' von ' + secs.length + (it.tot ? ' · ' + it.got + ' von ' + it.tot + ' Sternen' : '') : (it.tot ? it.got + ' von ' + it.tot + ' Sternen' : 'Noch nicht geübt');
  var h = '<div class="hero" data-id="' + encodeURIComponent(it.id) + '"><div class="th"' + (th ? ' style="background-image:url(' + th + ')"' : '') + '><span class="hpill">' + (open ? 'Gerade geöffnet' : 'Weiter, wo du warst') + '</span></div><div class="hb">' +
    '<h3>' + esc(it.name) + '</h3><p class="hsub">' + sub + '</p>' + keys +
    '<button class="key shine" data-go="1">' + ICO.play + '<span>' + (open ? 'Zurück zum Stück' : secs.length ? 'Teil ' + (cur + 1) + ' spielen' : 'Stück öffnen') + '</span></button></div></div>';
  if (L.length > 1) {
    h += '<div class="shead"><h4>Deine Stücke</h4><span>' + L.length + ' Stücke</span></div><div class="lgrid">';
    h += L.slice(1, 12).map(function (x) {
      var t2 = thumbOf(x.id);
      return '<div class="lit" data-id="' + encodeURIComponent(x.id) + '"><span class="lth"' + (t2 ? ' style="background-image:url(' + t2 + ')"' : '') + '></span><div class="lt"><b>' + esc(x.name) + '</b><small>' + (x.tot ? x.got + ' von ' + x.tot + ' Sternen' : 'Noch nicht geübt') + (x.saved ? '' : ', nicht gespeichert') + '</small></div><button class="lx" aria-label="Entfernen">×</button></div>';
    }).join('') + '</div>';
  }
  box.innerHTML = h;
  var go = function (id) { if (!S.demo && S.songId === id) { $('empty').style.display = 'none'; ktAwake(true); dirty(); return; } libOpen(id); };
  box.querySelector('.hero [data-go]').onclick = function () { go(it.id); };
  box.querySelector('.hero .th').onclick = function () { go(it.id); };
  Array.prototype.forEach.call(box.querySelectorAll('.lit'), function (el) {
    var id = decodeURIComponent(el.dataset.id);
    el.onclick = function (e) { if (e.target.classList.contains('lx')) { e.stopPropagation(); libRemove(id); return; } go(id); };
  });
  var ai = box.querySelector('.addin'); if (ai) ai.onchange = function (e) { if (e.target.files[0]) openFile(e.target.files[0]); e.target.value = ''; };
}
/* Erststart: ein kleines Klavier spielt die Demo, damit man sofort sieht, worum es geht */
var DEMO = { on: false, raf: 0, t0: 0 };
function startDemo() { if (DEMO.on) return; DEMO.on = true; DEMO.t0 = performance.now(); (function loop() { if (!DEMO.on) return; drawDemo(); DEMO.raf = requestAnimationFrame(loop); })(); }
function stopDemo() { DEMO.on = false; cancelAnimationFrame(DEMO.raf); }
function drawDemo() {
  var c = $('democv'); if (!c || c.offsetParent === null) return;
  var d = sizeCanvas(c), W = d.w, H = d.h, g = c.getContext('2d'); g.setTransform(d.dpr, 0, 0, d.dpr, 0, 0);
  var t = ((performance.now() - DEMO.t0) / 1000) % DEMO_LEN, N = makeDemo.cache || (makeDemo.cache = makeDemo().map(function (n, i) { n.h = n.p >= 60 ? 'R' : 'L'; return n; }));
  var lo = 36, hi = 84, w0 = wl[lo], nW = wl[hi] - w0 + 1, kw = W / nW, keyH = Math.min(H * 0.3, kw * 5.2), keyTop = H - keyH, fall = 2.4;
  var bg = g.createLinearGradient(0, 0, 0, keyTop); bg.addColorStop(0, '#120F26'); bg.addColorStop(1, '#1D1938'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  var X = function (m) { return (wl[m] - w0) * kw; }, Wd = function (m) { return (isBlack[m] ? 0.58 : 1) * kw; };
  var act = {};
  N.forEach(function (n) {
    [0, DEMO_LEN].forEach(function (off) {
      var s = n.s + off - t, e = n.e + off - t; if (s > fall || e < 0) return;
      if (s <= 0 && e >= 0) act[n.p] = n.h;
      var y1 = keyTop - Math.max(0, s) / fall * keyTop, y0 = keyTop - e / fall * keyTop, col = COLS[n.h].rgb, x = X(n.p) + 1.5, w = Wd(n.p) - 3;
      g.fillStyle = rgba(isBlack[n.p] ? mixc(col, BLACK, 0.3) : col, 1); rrect(g, x, Math.max(0, y0), w, Math.max(6, y1 - Math.max(0, y0)), Math.min(5, w * 0.35)); g.fill();
    });
  });
  var fz = 4; g.fillStyle = '#C8344E'; g.fillRect(0, keyTop - fz, W, fz);
  for (var m = lo; m <= hi; m++) { if (isBlack[m]) continue; g.fillStyle = act[m] ? rgba(COLS[act[m]].rgb, 1) : '#F4ECDD'; g.fillRect(X(m) + 0.6, keyTop, kw - 1.2, keyH); }
  for (m = lo; m <= hi; m++) { if (!isBlack[m]) continue; g.fillStyle = act[m] ? rgba(mixc(COLS[act[m]].rgb, BLACK, 0.25), 1) : '#1C1830'; g.fillRect(X(m), keyTop, Wd(m), keyH * 0.62); }
  g.globalCompositeOperation = 'lighter';
  Object.keys(act).forEach(function (p) { var cx2 = X(+p) + Wd(+p) / 2, r = kw * 2.2, rg = g.createRadialGradient(cx2, keyTop, 0, cx2, keyTop, r); rg.addColorStop(0, rgba(COLS[act[p]].rgb, 0.55)); rg.addColorStop(1, rgba(COLS[act[p]].rgb, 0)); g.fillStyle = rg; g.fillRect(cx2 - r, keyTop - r, r * 2, r * 1.5); });
  g.globalCompositeOperation = 'source-over';
}
$('homebtn').onclick = showHome;
$('secbar').onclick = function (e) { var s = e.target.dataset && e.target.dataset.s; if (s == null || !SEC[+s]) return; if (P.active) pracStop(); seekDisp(SEC[+s].s); updateSub(); };
$('hset').onclick = function () { $('setbtn').click(); };

/* ============ Start ============ */
S.notes = makeDemo(); finishNotes(true);
applySettingsUI(); applyFocusUI(); syncSpeedUI(); updateUI(); renderLib();
requestAnimationFrame(tick);
window.__kt = { plans: function () { return handPlans(); }, hf: function () { return { HF: HF, HKEY: HKEY, HA: HA, palm: HM.palm }; }, ui: { busy: busy, showRes: showRes, showHome: showHome, toast: toast, hitFx: hitFx, openPractice: openPractice, micShow: micShow }, P: P, SEC: function () { return SEC; }, pracStart: pracStart, beatGrid: beatGrid, libList: libList, fixHands: fixHands, M: M, S: S, openFile: openFile, dirty: dirty, setFocus: setFocus, vis: vis };
})();
