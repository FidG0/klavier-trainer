/* Klavier Trainer: Tonerkennung im Hintergrund-Rechenstrang (12.12.2026, Import härten).
   Vorher lief die KI im Vordergrund und die App stand bei langen Stücken minutenlang still, „Abbrechen“ ging nicht.
   Hier läuft dieselbe KI (bp.bundle.js, Basic Pitch) in einem eigenen Strang. Abbrechen beendet den Strang sofort.
   Nachrichten: rein {cmd:'run', pcm, start, fail, th}; raus {t:'bk'|'p'|'ls'|'done'|'err'}. */
self.window = self;
var START = 0, KEYS = {};
self.localStorage = {
  getItem: function (k) { return k === 'kt:backend' ? String(START) : (KEYS[k] == null ? null : KEYS[k]); },
  setItem: function (k, v) { KEYS[k] = String(v); postMessage({ t: 'ls', k: k, v: String(v) }); },
  removeItem: function (k) { delete KEYS[k]; postMessage({ t: 'ls', k: k, v: null }); }
};
var ready = null;
function load() {
  if (!ready) ready = new Promise(function (res, rej) {
    try { importScripts('model-data.js', 'bp.bundle.js', 'ktnotes.js'); res(); }
    catch (e) { rej(new Error('Laden im Hintergrund: ' + (e && e.message || e))); }
  });
  return ready;
}
onmessage = function (ev) {
  var m = ev.data || {};
  if (m.cmd !== 'run') return;
  START = m.start | 0; if (m.fail) self.__BP_FAIL = m.fail;
  load().then(function () {
    postMessage({ t: 'loaded' });
    var K = 88, parts = [], n = 0, lastP = -1;
    function pack(rows) { var a = new Float32Array(rows.length * K); for (var i = 0; i < rows.length; i++) a.set(rows[i], i * K); return a; }
    return self.BP.transcribe(m.pcm, {}, function (p) {
      if (p - lastP >= 0.005 || p >= 1) { lastP = p; postMessage({ t: 'p', p: p }); }
    }, function (id) { postMessage({ t: 'bk', id: id }); }).then(function (res) {
      /* Zeilen sammeln und packen (spart viel Speicher gegenüber Listen von Zahlen) */
      var F = pack(res.frames), O = pack(res.onsets); n = res.frames.length; res.frames = res.onsets = null;
      var raw = { F: F, O: O, n: n, backend: res.backend };
      var notes = m.th ? self.KTNotes.extract(raw, m.th) : null;
      postMessage({ t: 'done', F: F, O: O, n: n, backend: res.backend, notes: notes }, [F.buffer, O.buffer]);
    });
  }).catch(function (e) { postMessage({ t: 'err', msg: String(e && e.message || e), mem: /allocation|memory|RangeError/i.test(String(e && (e.message || e.name) || e)) }); });
};
