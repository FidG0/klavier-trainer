(function () {
'use strict';
var VERSION = '3.1.0';
var $ = function (id) { return document.getElementById(id); };
var v = $('v'), cv = $('stage'), cx = cv.getContext('2d'), tl = $('tl'), tcx = tl.getContext('2d');
var hl = document.createElement('canvas'), hcx = hl.getContext('2d');
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

/* ============ Symbole ============ */
function svg(body, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ' + (extra || '') + '>' + body + '</svg>'; }
var ICO = {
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
  R: { rgb: [77, 179, 255] }, L: { rgb: [255, 162, 76] }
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
  S.noPreset = false; S.demo = false; S.file = f; S.name = f.name; S.key = 'kt:song:v4:' + f.name + ':' + f.size;
  S.notes = []; S.raw = null; S.A = S.B = null; S.loopOn = false; S.stepOn = false; S.stopAt = null; S.focus = 'B';
  $('fname').textContent = prettyName(f.name);
  $('empty').style.display = 'none';
  syncSpeedUI(); applyFocusUI();
  if (loadSong()) { toast('Gespeicherte Noten geladen'); finishNotes(false); }
  else { finishNotes(false); analyze(); }
  dirty();
}
function saveSong() {
  if (S.demo) return;
  try {
    localStorage.setItem(S.key, JSON.stringify({
      v: 2, n: S.notes.map(function (n) { return [+n.s.toFixed(3), +n.e.toFixed(3), n.p, +n.a.toFixed(2), n.h, n.f]; }), A: S.A, B: S.B
    }));
  } catch (e) {}
}
function loadSong() {
  try {
    var d = JSON.parse(localStorage.getItem(S.key) || 'null');
    if (!d || !d.n || !d.n.length) return false;
    S.notes = d.n.map(function (r) { return { s: r[0], e: r[1], p: r[2], a: r[3], h: r[4], f: r[5] }; });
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
      S.notes = p.n.map(function (r) { return { s: r[0], e: r[1], p: r[2], a: 0.9, h: r[3] || null, fe: r[4] || 0 }; });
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
  if (needH) { var keepH = S.notes.map(function (n) { return n.h; }); assignHands(); S.notes.forEach(function (n, i) { if (keepH[i]) n.h = keepH[i]; }); }
  var fx = fixHands(); if (fx) needF = true;
  if (fresh || needH || needF) { S.notes.forEach(function (n) { n.f = null; }); fingering('L'); fingering('R'); }
  applyView(); updateUI(); dirty();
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
  else { chip.style.display = 'flex'; chip.querySelector('span').textContent = FOCUS_TXT[S.focus] + ' · Zoom'; chip.querySelector('i').style.background = S.focus === 'L' ? '#ff8f3a' : '#3f9bff'; }
}
function setFocus(f) {
  if (S.focus === f) return;
  S.focus = f; applyFocusUI(); applyView(); armStop(); updateUI(); if (M.on) { $('chip').style.display = 'none'; micResync(); }
  hands.L.x = hands.R.x = null; hands.L.tips = []; hands.R.tips = []; AV.s = null;
  if (S.demo) return;
  toast(f === 'B' ? 'Beide Hände' : FOCUS_TXT[f] + ': nur diese Hand wird gezeigt');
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
$('repeat').onclick = function () { var i = evIdx(T()), E = S.vevents; seekDisp(i >= 0 ? E[i].t - 0.03 : 0); if (M.on) { v.play(); setTimeout(function () { v.pause(); micResync(); }, 900); return; } play(); };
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
v.onloadedmetadata = function () { $('vidbtn').style.display = v.videoWidth ? 'grid' : 'none'; applySettingsUI(); updateUI(); renderTimelineLayer(); dirty(); };
$('vidbtn').onclick = function () { S.set.video = !S.set.video; saveSettings(); applySettingsUI(); };

document.addEventListener('keydown', function (e) {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
  if (e.code === 'Space') { e.preventDefault(); $('play').click(); }
  else if (e.code === 'ArrowRight') $('next').click();
  else if (e.code === 'ArrowLeft') $('prev').click();
  else if (e.code === 'KeyR') $('repeat').click();
});
function updateUI() {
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
    c.fillStyle = 'rgba(69,214,163,.2)'; c.fillRect(S.A / dur * W, 0, (S.B - S.A) / dur * W, H);
  }
  if (S.notes.length) {
    var lo = 108, hi = 21; S.notes.forEach(function (n) { lo = Math.min(lo, n.p); hi = Math.max(hi, n.p); }); hi = Math.max(hi, lo + 12);
    var pad = 7 * d.dpr, bh = Math.max(2, 2.2 * d.dpr);
    ['L', 'R'].forEach(function (hk) {
      var on = S.focus === 'B' || S.focus === hk;
      c.fillStyle = rgba(COLS[hk].rgb, on ? 0.95 : 0.25);
      S.notes.forEach(function (n) {
        if (n.h !== hk) return;
        var x = n.s / dur * W, w = Math.max(1.2 * d.dpr, (n.e - n.s) / dur * W), y = H - pad - (n.p - lo) / (hi - lo) * (H - 2 * pad);
        c.fillRect(x, y, w, bh);
      });
    });
  }
  function flag(x, label) {
    c.fillStyle = '#45d6a3'; c.fillRect(x - d.dpr, 0, 2 * d.dpr, H);
    c.font = '700 ' + 10 * d.dpr + 'px system-ui'; c.textBaseline = 'top'; c.textAlign = label === 'A' ? 'left' : 'right';
    c.fillText(label, x + (label === 'A' ? 4 : -4) * d.dpr, 3 * d.dpr);
  }
  if (S.A != null) flag(S.A / dur * W, 'A');
  if (S.B != null) flag(S.B / dur * W, 'B');
  tlDims = { w: W, h: H };
}
function drawTimeline() {
  if (tl.width !== tlDims.w || tl.height !== tlDims.h) renderTimelineLayer();
  tcx.clearRect(0, 0, tl.width, tl.height); tcx.drawImage(tlLayer, 0, 0);
  var dur = v.duration || 1, dpr = Math.min(window.devicePixelRatio || 1, 3), x = (S.demo ? 0 : v.currentTime) / dur * tl.width;
  var g = tcx.createLinearGradient(x - 12 * dpr, 0, x, 0); g.addColorStop(0, 'rgba(255,216,115,0)'); g.addColorStop(1, 'rgba(255,216,115,.22)');
  tcx.fillStyle = g; tcx.fillRect(x - 12 * dpr, 0, 12 * dpr, tl.height);
  tcx.fillStyle = '#ffd873'; tcx.fillRect(x - dpr, 0, 2 * dpr, tl.height);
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
  lo -= 1.2; hi += 1.2;
  var need = Math.max(minW, Math.min(maxW, hi - lo)), ctr = (lo + hi) / 2;
  if (st.s == null) { st.w = need; st.s = ctr - need / 2; st.shrink = null; }
  else if (lo < st.s || hi > st.s + st.w) {
    var nw = Math.max(st.w, Math.min(maxW, hi - lo)), ns = lo < st.s ? lo : hi - nw;
    if (hi - lo > nw) ns = ctr - nw / 2;
    st.w = nw; st.s = ns; st.shrink = null;
  } else if (st.w > need * 1.35 + 1) {
    if (st.shrink == null) st.shrink = t;
    if (t - st.shrink > 3.5) { st.w = need; st.s = ctr - need / 2; st.shrink = null; }
  } else st.shrink = null;
  st.s = clamp(st.s, 0, TW - st.w);
}
function autoView(t) {
  var Nn = S.vnotes, Wc = cv.clientWidth || 360, lo = 99, hi = -1, r = { L: [99, -1], R: [99, -1] };
  var minW = clamp(Math.round(Wc / 30), 11, 24), maxW = Math.max(minW, Math.min(TW, clamp(Math.round(Wc / 13), 18, 52)));
  for (var q = lowerBound(Nn, t - S.maxDur - 0.1); q < Nn.length && Nn[q].s <= t + 5; q++) {
    var n = Nn[q]; if (n.e < t - 0.6) continue;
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
    if (r.L[1] > 0) fitSeg(AV.a, r.L[0], r.L[1], 7, 12, t);
    if (r.R[1] > 0) fitSeg(AV.b, r.R[0], r.R[1], 7, 12, t);
    if (AV.a.s == null) { AV.a.s = AV.b.s - 8; AV.a.w = 7; }
    if (AV.b.s == null) { AV.b.s = AV.a.s + AV.a.w + 4; AV.b.w = 7; }
    if (AV.a.s + AV.a.w > AV.b.s - 1) { AV.split = false; AV.s = null; }
    else return { split: true, a: { s: AV.a.s, w: AV.a.w }, b: { s: AV.b.s, w: AV.b.w } };
  }
  var st = AV.s == null ? {} : { s: AV.s, w: AV.w, shrink: AV.shrink };
  fitSeg(st, lo + 1.2 - 1.4, hi - 1.2 + 1.4, minW, maxW, t);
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
}

function frame(dt) {
  var d = sizeCanvas(cv), W = d.w, H = d.h, dpr = d.dpr, t = T(), N = S.vnotes, fall = S.set.fall, playing = S.demo || !v.paused;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);

  /* Sichtfenster, weich animiert */
  var vt = viewTarget(t), kf = 1 - Math.exp(-dt * 6.5);
  if (vt.split) {
    if (!vis.split) { vis.split = true; vis.a = { s: vt.a.s, w: vt.a.w }; vis.b = { s: vt.b.s, w: vt.b.w }; }
    vis.a.s += (vt.a.s - vis.a.s) * kf; vis.a.w += (vt.a.w - vis.a.w) * kf; vis.b.s += (vt.b.s - vis.b.s) * kf; vis.b.w += (vt.b.w - vis.b.w) * kf;
  } else {
    if (vis.split) { vis.split = false; vis.s = vt.s; vis.w = vt.w; }
    vis.s += (vt.s - vis.s) * kf; vis.w += (vt.w - vis.w) * kf;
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
  var bg = cx.createLinearGradient(0, 0, 0, keyTop); bg.addColorStop(0, '#06080c'); bg.addColorStop(1, '#0e131d');
  cx.fillStyle = bg; cx.fillRect(0, 0, W, H);
  var m;
  for (m = FIRST; m <= LAST; m++) {
    if (isBlack[m]) continue;
    var x0 = X(m); if (x0 + kw < 0 || x0 > W) continue;
    if (m % 12 === 0) { cx.fillStyle = 'rgba(255,255,255,.09)'; cx.fillRect(Math.round(x0), 0, 1, keyTop); }
    else { cx.fillStyle = 'rgba(255,255,255,.028)'; cx.fillRect(Math.round(x0), 0, 1, keyTop); }
  }
  cx.strokeStyle = 'rgba(255,255,255,.045)'; cx.lineWidth = 1;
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
    var gr = cx.createLinearGradient(xx, 0, xx + ww, 0);
    gr.addColorStop(0, rgba(c1, 1)); gr.addColorStop(0.5, rgba(c2, 1)); gr.addColorStop(1, rgba(c3, 1));
    var r = Math.min(8, ww * 0.38);
    if ((near || on) && S.set.fx) { cx.shadowColor = rgba(col.rgb, on ? 1 : 0.75); cx.shadowBlur = Math.min(20, kw * 0.6 + (on ? 10 : 4)); }
    rrect(cx, xx + pad, yB - bh, ww, bh, r); cx.fillStyle = gr; cx.fill();
    cx.shadowBlur = 0; cx.shadowColor = 'transparent';
    cx.lineWidth = 1; cx.strokeStyle = blk ? rgba(col.light, 0.75) : 'rgba(255,255,255,.55)'; cx.stroke();
    /* Glanzkante oben */
    cx.fillStyle = 'rgba(255,255,255,' + (blk ? 0.12 : 0.3) + ')'; rrect(cx, xx + pad + 2, yB - bh + 1.5, Math.max(1, ww - 4), Math.min(4, bh * 0.18), 2); cx.fill();
    if (S.set.names && ww >= 9) {
      var nm = NAMES[n.p % 12], fs = clamp(ww * 0.5, 8, 16);
      cx.font = '800 ' + fs + 'px system-ui';
      var tw = cx.measureText(nm).width;
      if (tw > ww - 3) { fs = fs * (ww - 3) / tw; if (fs >= 7) cx.font = '800 ' + fs + 'px system-ui'; }
      if (fs >= 7 && bh >= fs + 4) {
        cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
        cx.fillStyle = blk ? 'rgba(255,255,255,.96)' : rgba(mixc(col.dark, BLACK, 0.25), 0.92);
        cx.fillText(nm, xx + pad + ww / 2, yB - Math.max(3, fs * 0.38));
      }
    }
  });

  /* Tastatur */
  var gW = cx.createLinearGradient(0, keyTop, 0, keyBot); gW.addColorStop(0, '#fcfbf8'); gW.addColorStop(0.6, '#ece9e2'); gW.addColorStop(1, '#c9c4b8');
  var gB = cx.createLinearGradient(0, keyTop, 0, keyTop + keyH * 0.62); gB.addColorStop(0, '#3b3f4b'); gB.addColorStop(0.7, '#14161c'); gB.addColorStop(1, '#08090c');
  for (m = FIRST; m <= LAST; m++) {
    var tgt = active[m] ? 1 : 0; pa[m] = (pa[m] || 0) + (tgt - (pa[m] || 0)) * (1 - Math.exp(-dt * (tgt ? 45 : 14)));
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
        if (isBlack[m]) { cx.font = '800 ' + clamp(kw * 0.3, 8, 12) + 'px system-ui'; cx.fillText(NAMES[m % 12], lx + Wd(m) / 2, keyTop + bkH - 7); }
        else { cx.font = '800 ' + clamp(kw * 0.42, 10, 18) + 'px system-ui'; cx.fillText(NAMES[m % 12], lx + kw / 2, keyBot - 9); }
      } else if (!isBlack[m] && m % 12 === 0) {
        cx.fillStyle = 'rgba(30,30,40,.4)'; cx.font = '700 ' + clamp(kw * 0.3, 8, 12) + 'px system-ui'; cx.fillText('C' + (Math.floor(m / 12) - 1), lx + kw / 2, keyBot - 8);
      }
    }
  }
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
    pt.vy += 220 * dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt;
    var al = clamp(pt.life * 1.6, 0, 1); cx.fillStyle = rgba(pt.c, al); cx.beginPath(); cx.arc(pt.x, pt.y, pt.r, 0, 6.3); cx.fill();
  }
  cx.globalCompositeOperation = 'source-over';

  /* Unterkante: Tastaturgehäuse */
  var cs = cx.createLinearGradient(0, keyBot, 0, H); cs.addColorStop(0, '#171b25'); cs.addColorStop(1, '#090b10');
  cx.fillStyle = cs; cx.fillRect(0, keyBot, W, H - keyBot);
  cx.fillStyle = 'rgba(255,255,255,.07)'; cx.fillRect(0, keyBot, W, 1);

  /* Trennfuge der geteilten Tastatur */
  if (vis.split) {
    var gx = vis.a.w * kw;
    var gg = cx.createLinearGradient(gx, 0, gx + GAP, 0); gg.addColorStop(0, '#05070b'); gg.addColorStop(0.5, '#0b0f18'); gg.addColorStop(1, '#05070b');
    cx.fillStyle = gg; cx.fillRect(gx, 0, GAP, H);
    cx.strokeStyle = 'rgba(255,255,255,.14)'; cx.lineWidth = 1; cx.setLineDash([3, 4]);
    cx.beginPath(); cx.moveTo(gx + GAP / 2 + 0.5, 6); cx.lineTo(gx + GAP / 2 + 0.5, H - 6); cx.stroke(); cx.setLineDash([]);
  }
  /* Hände */
  if (handsOn) drawHands(t, dt, W, H, kw, hu, keyTop, keyH, keyBot, up, nextN, CX, dpr);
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
  return { n: n, m: m, bx: bx, by: by, tx: tx, ty: ty, L: Math.hypot(vx, vy), phi: Math.atan2(vy, vx), rot: i === 0 ? 0.55 : 0.3, kmin: i === 0 ? 0.7 : 0.64, kmax: i === 0 ? 1.1 : 1.04, rest: i === 0 ? 0.94 : 0.9 };
});
/* Ruhe-Fingerspitzen (leicht gekrümmt) relativ zum Anker */
HF.forEach(function (f) { f.rx = f.bx + (f.tx - f.bx) * f.rest; f.ry = f.by + (f.ty - f.by) * f.rest; });
var HBOX = { x0: -HA[0] - 170, y0: -HA[1] - 150, x1: 420 - HA[0] + 170, y1: 470 - HA[1] };
function spring(o, k, target, w, dt) {          /* kritisch gedämpfte Feder: weich, ohne Überschwingen */
  var x = o[k], v = o[k + 'v'] || 0, f = 1 + 2 * dt * w, oo = w * w, hoo = dt * oo, hhoo = dt * hoo, det = 1 / (f + hhoo);
  o[k] = (f * x + dt * v + hhoo * target) * det; o[k + 'v'] = (v + hoo * (target - x)) * det;
}
function handCanvas(h, U, dpr) {
  var sc = U * dpr, w = Math.ceil((HBOX.x1 - HBOX.x0) * sc), hh = Math.ceil((HBOX.y1 - HBOX.y0) * sc);
  if (!h.cA || h.cA.width !== w || h.cA.height !== hh) {
    h.cA = document.createElement('canvas'); h.cA.width = w; h.cA.height = hh; h.xA = h.cA.getContext('2d');
    h.cB = document.createElement('canvas'); h.cB.width = w; h.cB.height = hh; h.xB = h.cB.getContext('2d');
  }
  return sc;
}
function drawHands(t, dt, W, H, kw, hu0, keyTop, keyH, keyBot, up, nextN, CX, dpr) {
  if (!HOK) return;
  var U = kw / HKEY, yW = keyTop + keyH * 0.74, yB = keyTop + keyH * 0.42;
  ['L', 'R'].forEach(function (hk) {
    if (S.focus !== 'B' && S.focus !== hk) return;
    var h = hands[hk], side = hk === 'R' ? 1 : -1, col = COLS[hk];
    if (!h.tips || h.tips.length !== 5) h.tips = [{}, {}, {}, {}, {}];
    /* Ziele: was gerade klingt, plus was gleich kommt und in dieselbe Handlage passt.
       Liegt das Nächste weit weg (Sprung), springt die Hand erst kurz vor Ende des aktuellen Tons. */
    var act = [], soon = [];
    up[hk].forEach(function (n) {
      if (!n.f || n.f < 1 || n.f > 5) return;
      var g = { n: n, i: n.f - 1, on: n.s <= t + 0.01 && n.e > t, soon: n.s - t, x: CX(n.p), y: isBlack[n.p] ? yB : yW };
      if (g.on) act.push(g); else if (g.soon < 0.4) soon.push(g);
    });
    soon.sort(function (p, q) { return p.soon - q.soon; });
    var group = act.slice(), endIn = act.length ? Math.min.apply(null, act.map(function (g) { return g.n.e - t; })) : 0;
    var lo = 1e9, hi = -1e9; group.forEach(function (g) { lo = Math.min(lo, g.x); hi = Math.max(hi, g.x); });
    var jumpTo = null;
    soon.forEach(function (g) {
      if (!group.length) { if (!jumpTo || Math.abs(g.soon - jumpTo[0].soon) < 0.06) (jumpTo = jumpTo || []).push(g); return; }
      if (Math.max(hi, g.x) - Math.min(lo, g.x) <= kw * 6.5 && !group.some(function (q) { return q.i === g.i; })) { group.push(g); lo = Math.min(lo, g.x); hi = Math.max(hi, g.x); }
      else if (!jumpTo) jumpTo = [g];
    });
    if (!act.length && jumpTo) group = jumpTo;
    else if (act.length && jumpTo && endIn < 0.09) group = jumpTo;        /* Sprung vorbereiten */
    var tg = [null, null, null, null, null];
    group.forEach(function (g) { var cur = tg[g.i]; if (!cur || (g.on && !cur.on) || (!cur.on && !g.on && g.soon < cur.soon)) tg[g.i] = g; });
    /* Handposition: Mittel der Ziele, mit Totzone (Hand bleibt ruhig, solange alles erreichbar ist) */
    var sx = 0, sw = 0, sy = 0, any = false;
    tg.forEach(function (g, i) {
      if (!g) return; any = true;
      var wgt = g.on ? 2 : Math.max(0.3, 1 - g.soon / 0.45), f = HF[i];
      sx += (g.x - side * U * f.rx) * wgt; sy += (g.y - U * f.ry) * wgt; sw += wgt;
    });
    var restY = yW - U * (HF[1].ry + HF[2].ry + HF[3].ry) / 3;
    if (h.x == null) {
      var nn = any ? null : nextN[hk];
      h.x = any ? sx / sw : nn ? CX(nn.p) - side * U * HF[2].rx : W * (hk === 'L' ? 0.32 : 0.68);
      h.y = restY; h.xv = 0; h.yv = 0;
    }
    var txh = h.x, tyh = restY, wx = 6;
    if (any) {
      var dx = sx / sw, reach = true;
      tg.forEach(function (g, i) { if (g && Math.abs(g.x - (h.x + side * U * HF[i].rx)) > kw * 0.55) reach = false; });
      if (!reach || Math.abs(dx - h.x) > kw * 0.9) { txh = dx; wx = Math.abs(dx - h.x) > kw * 2 ? 30 : 20; } else { txh = h.x + (dx - h.x) * 0.25; wx = 8; }
      tyh = clamp(sy / sw, restY - keyH * 0.42, restY + keyH * 0.08);
    } else if (nextN[hk] && nextN[hk].s - t < 2.5) {
      txh = CX(nextN[hk].p) - side * U * HF[clamp((nextN[hk].f || 3) - 1, 0, 4)].rx; wx = 3.5;
    }
    spring(h, 'x', txh, wx, dt); spring(h, 'y', tyh, 14, dt);
    /* Finger: Spitze federt zum Ziel, Länge und Winkel physisch begrenzt */
    var sc = handCanvas(h, U, dpr), A = h.xA, B = h.xB;
    A.setTransform(1, 0, 0, 1, 0, 0); A.clearRect(0, 0, h.cA.width, h.cA.height);
    A.setTransform(sc, 0, 0, sc, -HBOX.x0 * sc, -HBOX.y0 * sc);
    A.imageSmoothingEnabled = true; A.imageSmoothingQuality = 'high';
    var pose = [];
    for (var i = 0; i < 5; i++) {
      var f = HF[i], g = tg[i], tip = h.tips[i], lx, ly, press = false;
      if (g) {
        lx = side * (g.x - h.x) / U; ly = (g.y - h.y) / U;
        if (g.on) { press = true; }
        else { /* kurz vor dem Anschlag: knapp über der Taste schweben */ var hov = clamp(g.soon / 0.35, 0, 1); ly += 10 * hov; lx = lx * (1 - hov * 0.3) + f.rx * hov * 0.3; }
      } else { lx = f.rx; ly = f.ry; }
      if (tip.x == null) { tip.x = lx; tip.y = ly; }
      spring(tip, 'x', lx, g ? 30 : 12, dt); spring(tip, 'y', ly, g ? 30 : 12, dt);
      var vx = tip.x - f.bx, vy = tip.y - f.by, ang = Math.atan2(vy, vx), len = Math.hypot(vx, vy), da = ang - f.phi;
      while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      da = clamp(da, -f.rot, f.rot);
      var k = clamp(len / f.L, f.kmin, f.kmax) * (press ? 0.965 : 1);
      tip.press = press;
      pose.push({ i: i, a: f.phi + da, k: k, press: press });
    }
    /* zeichnen: Finger (hinten nach vorn), dann Handrücken darüber */
    var order = [4, 3, 2, 1, 0];
    order.forEach(function (i) {
      var f = HF[i], p = pose[i], m = f.m;
      A.save(); A.translate(f.bx, f.by); A.rotate(p.a); A.scale(p.k, 1); A.rotate(-f.phi); A.translate(-f.bx, -f.by);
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
    var pm = HM.palm; A.drawImage(HIMG, pm.ax, 0, pm.w, pm.h, pm.off[0] - HA[0], pm.off[1] - HA[1], pm.w, pm.h);
    /* Silhouette in Handfarbe für Umriss und Leuchten */
    B.setTransform(1, 0, 0, 1, 0, 0); B.globalCompositeOperation = 'source-over'; B.clearRect(0, 0, h.cB.width, h.cB.height);
    B.drawImage(h.cA, 0, 0); B.globalCompositeOperation = 'source-in'; B.fillStyle = rgba(col.rgb, 1); B.fillRect(0, 0, h.cB.width, h.cB.height); B.globalCompositeOperation = 'source-over';
    /* auf die Bühne */
    var ox = HBOX.x0 * U, oy = HBOX.y0 * U, cw = h.cA.width / dpr, ch = h.cA.height / dpr;
    cx.save(); cx.translate(h.x, h.y); cx.scale(side, 1);
    /* Leuchten unter gedrückten Fingerkuppen */
    cx.globalCompositeOperation = 'lighter';
    pose.forEach(function (p) {
      if (!p.press) return; var f = HF[p.i], ex = f.bx + Math.cos(p.a) * f.L * p.k, ey = f.by + Math.sin(p.a) * f.L * p.k, r = kw * 1.1;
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
  var bar = $('micbar'); bar.style.display = 'flex'; bar.className = 'glass' + (cls ? ' ' + cls : '');
  $('mtitle').textContent = title || 'Spiele jetzt';
  $('mstat').textContent = '✓ ' + M.ok + '   ✗ ' + M.bad + '   Ton ' + (M.i + 1) + '/' + S.vevents.length;
  $('mnotes').innerHTML = E.map(function (p, k) { return '<i' + (okf && okf[k] ? ' class="ok"' : '') + '>' + nmo(p) + '</i>'; }).join('');
  $('mhear').textContent = hear || '';
}
function micTarget(k, prevK) {
  if (k < 0) k = 0; if (k >= S.vevents.length) return micDone();
  M.fails = 0; M.adv = false; M.i = k; M.E = evPitches(k); M.ses.setTarget(M.E, M.total / M.sr, prevK != null ? evPitches(prevK) : null);
  if (!v.paused) v.pause();
  seekDisp(S.vevents[k].t + 0.015); armStopOff(); updateUI();
  micShow(M.E, null, '', 'Spiele die leuchtenden Tasten');
}
function armStopOff() { S.stopAt = null; }
function micDone() { micShow([], null, 'good', 'Alle Töne geschafft', 'Geschafft!'); toast('Geschafft! ' + M.ok + ' Töne richtig, ' + M.bad + ' Fehlversuche'); M.i = S.vevents.length; }
function micResync() {
  if (!M.on) return;
  var i = evIdx(T()), E = S.vevents, k = (i >= 0 && Math.abs(E[i].t - T()) < 0.06) ? i : i + 1;
  M.ses.used = -9; M.ses.ons = []; micTarget(Math.min(k, E.length - 1), null);
}
function micTick() {
  if (!M.on || !M.an) return;
  var N = 16384, win = new Float32Array(N), rl = M.ring.length, st = (M.wpos - N + rl * 2) % rl;
  for (var j = 0; j < N; j++) win[j] = M.ring[(st + j) % rl];
  var t = M.total / M.sr, L = M.an.run(win).L, Ls = Float32Array.from(M.an2.run(win.subarray(N - 4096)).L);
  /* Verlauf immer mitschreiben: so erkennt die App, ob ein Ton neu angeschlagen wurde */
  if (!v.paused || !M.E.length || M.i >= S.vevents.length) { M.ses.observe(L, t, Ls); return; }
  if (M.an.track(M.E)) L = M.an.run(win).L;
  var r = M.ses.push(L, t, Ls);
  var now = performance.now();
  if (M.adv) return;
  if (r.status === 'ok') {
    M.ok++; M.adv = true; micShow(M.E, M.E.map(function () { return true; }), 'good', 'Richtig', 'Super');
    var k = M.i; M.hide = now + 400;
    setTimeout(function () { if (M.on && M.i === k) micTarget(k + 1, k); }, 260);
    M.i = k;
  } else if (r.status === 'wrong') {
    M.bad++; M.fails = (M.fails || 0) + 1;
    var heard = (r.wrong || []).map(nmo).join(', '), miss = (r.missing || []).map(nmo).join(' + ');
    var msg = heard ? 'Gehört: ' + heard + '. Gesucht: ' + M.E.map(nmo).join(' + ') : 'Nicht alles gehört. Es fehlt: ' + (miss || M.E.map(nmo).join(' + '));
    micShow(M.E, r.ok, 'bad', msg + (M.fails >= 3 ? '. Zu schwer? Tippe ⏭ zum Überspringen' : '. Nochmal!'), 'Falsch');
    M.hide = now + 2600;
  } else if (now > M.hide && M.hide) { M.hide = 0; micShow(M.E, r.ok, '', 'Spiele die leuchtenden Tasten'); }
  else if (!M.hide) { var okc = r.ok.filter(Boolean).length; if (okc) micShow(M.E, r.ok, '', okc + ' von ' + M.E.length + ' erkannt'); }
}
function micStart() {
  if (S.demo || !S.vevents.length) { toast('Erst ein Video wählen'); return; }
  if (!window.KTListen || !window.KTSession) { toast('Mithören nicht geladen'); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('Dieses Gerät erlaubt hier kein Mikrofon'); return; }
  navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } }).then(function (stream) {
    var AC = window.AudioContext || window.webkitAudioContext; M.ctx = new AC(); M.sr = M.ctx.sampleRate; M.stream = stream;
    var src = M.ctx.createMediaStreamSource(stream), proc = M.ctx.createScriptProcessor(4096, 1, 1), g = M.ctx.createGain(); g.gain.value = 0;
    M.an = new window.KTListen.Analyzer(M.sr, 16384); M.an2 = new window.KTListen.Analyzer(M.sr, 4096); M.od = new window.KTOnset(M.sr); M.ses = new window.KTSession();
    M.wpos = 0; M.total = 0;
    proc.onaudioprocess = function (e) {
      var x = e.inputBuffer.getChannelData(0), rl = M.ring.length;
      for (var j = 0; j < x.length; j++) M.ring[(M.wpos + j) % rl] = x[j];
      M.wpos = (M.wpos + x.length) % rl; M.total += x.length;
      M.od.feed(x).forEach(function (o) { M.ses.addOnset(o); });
    };
    src.connect(proc); proc.connect(g); g.connect(M.ctx.destination); M.proc = proc;
    if (M.ctx.state === 'suspended') M.ctx.resume();
    M.on = true; M.ok = 0; M.bad = 0; S.stepOn = false; S.stopAt = null; M.timer = setInterval(micTick, 60);
    $('micbtn').classList.add('on'); $('chip').style.display = 'none'; micResync(); updateUI();
    toast('Mithören an. Spiel die gezeigten Töne');
  }).catch(function (err) {
    var m = (err && err.name) || ''; 
    toast(m === 'NotAllowedError' || m === 'SecurityError' ? 'Mikrofon nicht erlaubt. In der Claude-Vorschau kann es gesperrt sein, in der installierten App geht es.' : 'Mikrofon nicht verfügbar');
  });
}
function micStop() {
  M.on = false; clearInterval(M.timer);
  try { if (M.proc) M.proc.disconnect(); if (M.stream) M.stream.getTracks().forEach(function (t) { t.stop(); }); if (M.ctx) M.ctx.close(); } catch (e) {}
  M.proc = null; M.stream = null; M.ctx = null; M.an = null;
  $('micbar').style.display = 'none'; $('micbtn').classList.remove('on'); applyFocusUI(); updateUI();
}
$('micbtn').onclick = function () { if (M.on) micStop(); else micStart(); };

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

/* ============ Start ============ */
S.notes = makeDemo(); finishNotes(true);
applySettingsUI(); applyFocusUI(); syncSpeedUI(); updateUI();
requestAnimationFrame(tick);
window.__kt = { fixHands: fixHands, M: M, S: S, openFile: openFile, dirty: dirty, setFocus: setFocus, vis: vis };
})();
