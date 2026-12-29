/* Klavier Trainer: Tonerkennung im Hintergrund-Rechenstrang (12.12.2026, Import härten).
   Vorher lief die KI im Vordergrund und die App stand bei langen Stücken minutenlang still, „Abbrechen“ ging nicht.
   Hier läuft dieselbe KI (bp.bundle.js, Basic Pitch) in einem eigenen Strang. Abbrechen beendet den Strang sofort.
   Nachrichten: rein {cmd:'run', pcm, start, fail, th, ki, nurKi}; raus {t:'bk'|'p'|'ls'|'done'|'err'|'kilad'|'kiaus'|'lad'|'netz'}.
   22.12.2026: Mit ki:true rechnet zuerst die Klavier-KI (ktki.js). Klappt sie nicht (Datei nicht ladbar, Rechenfehler), meldet 'kiaus' den Grund
   und die bisherige Erkennung übernimmt (mit nurKi:true stattdessen Fehler, dann stehen die Noten schon aus dem Video fest).
   28.12.2026: Mit ohr:true rechnet davor die genaue Ton-KI (ktohr.js, mehrere Rechenstränge). Klappt sie nicht, meldet 'ohraus' den Grund und es geht
   wie bisher weiter. Ergebnis dann N statt F und O: je Ton Anfang, Ende, Taste, Bewertung, Stärke. nah: Stellen, die knapp kein Ton sind. */
self.window = self;
importScripts('ktnetz.js'); self.fetch = KTNetz.hol;   /* 29.12.: alles, was dieser Strang holt (auch der Rechenkern in bp.bundle.js), gibt nach 25 s ohne ein einziges Byte auf, statt ewig zu warten */
var START = 0, KEYS = {};
self.localStorage = {
  getItem: function (k) { return k === 'kt:backend' ? String(START) : (KEYS[k] == null ? null : KEYS[k]); },
  setItem: function (k, v) { KEYS[k] = String(v); postMessage({ t: 'ls', k: k, v: String(v) }); },
  removeItem: function (k) { delete KEYS[k]; postMessage({ t: 'ls', k: k, v: null }); }
};
var ready = null;
function load() {
  /* erst holen, dann ausführen: importScripts selbst kennt keine Zeitgrenze und hielte den ganzen Strang an */
  if (!ready) ready = KTNetz.skript('model-data.js').then(function () { return KTNetz.skript('bp.bundle.js'); }).then(function () { return KTNetz.skript('ktnotes.js'); })
    .catch(function (e) { ready = null; throw new Error('Laden im Hintergrund: ' + (e && e.message || e)); });
  return ready;
}
/* Fortschritt beim Holen der großen Dateien, höchstens jede halbe Sekunde und erst, wenn es spürbar dauert (aus dem Speicher ist es sofort da) */
function ladMeldung(was) { var t = Date.now() + 500; return function (da, ganz) { if (Date.now() < t || !ganz) return; t = Date.now() + 500; postMessage({ t: 'lad', was: was, da: da, ganz: ganz }); }; }
/* Klavier-KI: gleiche Reihenfolge der Rechenwege wie BP.transcribe (schneller Rechenweg, sonst Grafikchip) */
async function kiRun(m, onP) {
  postMessage({ t: 'kilad' });
  importScripts('ktki.js');
  var r = await KTNetz.hol('klavier-ki.bin', { mehr: ladMeldung('ki') }); if (!r.ok) throw new Error('klavier-ki.bin: ' + r.status);
  var ab = await r.arrayBuffer(), tf = self.BP.tf, ways = START > 0 ? ['webgl', 'wasm'] : ['wasm', 'webgl'], last = null;
  for (var i = 0; i < ways.length; i++) {
    try {
      if (!await tf.setBackend(ways[i])) throw new Error('nicht verfügbar');
      await tf.ready();
      postMessage({ t: 'bk', id: ways[i] === 'wasm' ? 'wasm' : 'gpu' });
      var raw = await self.KTKi.run(tf, ab, m.pcm, onP); raw.backend = ways[i] === 'wasm' ? 'wasm' : 'gpu';
      return raw;
    } catch (e) { last = e; if (self.console) console.warn('Klavier-KI ' + ways[i], e); }
  }
  throw last;
}
/* Genaue Ton-KI. true = Ergebnis ist verschickt, false = die bisherige soll rechnen */
function ohrRun(m) {
  var letzt = -1;
  return new Promise(function (r) { importScripts('ktohr.js'); postMessage({ t: 'loaded' }); postMessage({ t: 'ohrlad' }); r(); }).then(function () {
    return self.KTOhr.run(m.pcm, function (p) { if (p < letzt || p - letzt >= 0.005 || p >= 1) { letzt = p; postMessage({ t: 'p', p: p }); } }, { grenze: m.grenze || 0, straenge: m.straenge || 0, laden: ladMeldung('ohr'), geladen: function (n) { postMessage({ t: 'bk', id: 'wasm', n: n }); } });
  }).then(function (N) {
    var a = new Float32Array(N.length * 5); N.forEach(function (n, i) { a.set([n.s, n.e, n.p, n.g, n.v], i * 5); });
    var b = new Float32Array(N.nah.length * 3); N.nah.forEach(function (n, i) { b.set([n.s, n.p, n.g], i * 3); });
    postMessage({ t: 'done', N: a, nah: b, n: N.length, backend: 'wasm', notes: null }, [a.buffer, b.buffer]); return true;
  }).catch(function (e) { postMessage({ t: 'ohraus', msg: String(e && e.message || e) }); return false; });
}
onmessage = function (ev) {
  var m = ev.data || {};
  if (m.cmd !== 'run') return;
  (m.tot || []).forEach(function (u) { KTNetz.TOT[u] = 1; }); KTNetz.melde = function (u, ja) { postMessage({ t: 'netz', u: u, ja: ja }); };
  START = m.start | 0; if (m.fail) self.__BP_FAIL = m.fail;
  (m.ohr ? ohrRun(m) : Promise.resolve(false)).then(function (da) {
    if (da) return null;
    if (m.nurOhr) throw new Error('Ton-KI nicht verfügbar');   /* Noten stehen aus dem Video fest, es ging nur um den Vergleich */
  return load().then(function () {
    postMessage({ t: 'loaded' });
    var K = 88, parts = [], n = 0, lastP = -1;
    function pack(rows) { var a = new Float32Array(rows.length * K); for (var i = 0; i < rows.length; i++) a.set(rows[i], i * K); return a; }
    function prog(p) { if (p < lastP || p - lastP >= 0.005 || p >= 1) { lastP = p; postMessage({ t: 'p', p: p }); } }
    if (m.ki) return kiRun(m, prog).then(function (raw) {
      postMessage({ t: 'done', F: raw.F, O: raw.O, n: raw.n, ki: 1, backend: raw.backend, notes: null }, [raw.F.buffer, raw.O.buffer]);
    }, function (e) { if (m.nurKi) throw e; postMessage({ t: 'kiaus', msg: String(e && e.message || e) }); return alt(); });
    return alt();
    function alt() { lastP = -1; return self.BP.transcribe(m.pcm, {}, function (p) {
      if (p - lastP >= 0.005 || p >= 1) { lastP = p; postMessage({ t: 'p', p: p }); }
    }, function (id) { postMessage({ t: 'bk', id: id }); }).then(function (res) {
      /* Zeilen sammeln und packen (spart viel Speicher gegenüber Listen von Zahlen) */
      var F = pack(res.frames), O = pack(res.onsets); n = res.frames.length; res.frames = res.onsets = null;
      var raw = { F: F, O: O, n: n, backend: res.backend };
      var notes = m.th ? self.KTNotes.extract(raw, m.th) : null;
      postMessage({ t: 'done', F: F, O: O, n: n, backend: res.backend, notes: notes }, [F.buffer, O.buffer]);
    }); }
  });
  }).catch(function (e) { postMessage({ t: 'err', msg: String(e && e.message || e), mem: /allocation|memory|RangeError/i.test(String(e && (e.message || e.name) || e)) }); });
};
