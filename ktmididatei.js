/* Klavier Trainer: Noten-Dateien (.mid) öffnen (28.12.2026, Marvin 15:22: „finde einen Weg, jetzt alles 100% richtig zu machen“).
   In einer Noten-Datei steht jeder Ton genau drin: Taste, Anfang, Ende, Stärke, meist auch die Hand (zwei Spuren). Da muss nichts erkannt werden.
   Eine Tonspur hat sie nicht, die App braucht aber eine zum Abspielen. Deshalb spielt der Klavierklang der App die Noten einmal in eine Tonaufnahme (WAV).
   Lesen und WAV laufen auch in node. Prüfung: tests/mididatei/pruefen.js. Einbau: app.js (midiOn, showImport, analyze). */
(function (G) {
'use strict';
var VORLAUF = 1, NACHLAUF = 2.5, MAXSEK = 1200;
function ist(f) { return !!f && (/\.(midi?|kar|rmi)$/i.test(f.name || '') || /^audio\/(x-)?midi?$/i.test(f.type || '')); }
function fehler(text) { var e = new Error(text); e.klar = text; return e; }   /* klar: Satz für die Oberfläche */

/* Datei zerlegen: alle Ereignisse in Schlägen (Ticks), danach mit der Tempokarte in Sekunden */
function lies(ab) {
  var d = new DataView(ab), n = d.byteLength, p = 0, spuren = [], tempo = [], teiler, k;
  function wort(q) { return q + 4 <= n ? String.fromCharCode(d.getUint8(q), d.getUint8(q + 1), d.getUint8(q + 2), d.getUint8(q + 3)) : ''; }
  while (p < n - 14 && wort(p) !== 'MThd' && p < 1024) p++;   /* manche Dateien stecken in einer RIFF-Hülle */
  if (wort(p) !== 'MThd') throw fehler('Das ist keine Noten-Datei, oder sie ist beschädigt.');
  teiler = d.getUint16(p + 12) || 480; p += 8 + d.getUint32(p + 4);
  while (p + 8 <= n) {
    var art = wort(p), len = d.getUint32(p + 4), a = p + 8, b = Math.min(n, a + len); p = a + len;
    if (art === 'MTrk') spuren.push(spur(a, b));
  }
  function u8(q) { return q < n ? d.getUint8(q) : 0; }   /* abgeschnittene Dateien */
  function spur(q, ende) {
    var t = 0, st = 0, r = { name: '', noten: [], pedal: [], prog: [] }, offen = {};
    function zahl() { var x = 0, c; do { c = q < ende ? u8(q++) : 0; x = x * 128 + (c & 127); } while (c & 128); return x; }
    /* Eine Taste kann nur einmal unten sein: Ein neuer Anschlag beendet den alten. Vorher hing nach „zweimal an, einmal aus“ ein Ton bis zum Stückende */
    function aus(key) { var m = offen[key]; if (m) { m.e = t; r.noten.push(m); offen[key] = null; } }
    while (q < ende) {
      t += zahl(); if (q >= ende) break;
      var c = u8(q); if (c & 128) { q++; if (c < 0xF0) st = c; } else c = st;   /* laufender Status */
      if (c === 0xFF) {
        var typ = u8(q++), l = zahl();
        if (typ === 0x51 && l >= 3 && q + 3 <= ende) tempo.push([t, (u8(q) << 16 | u8(q + 1) << 8 | u8(q + 2)) / 1e6]);
        else if (typ === 3 && !r.name) { for (var i = 0; i < Math.min(l, 80) && q + i < ende; i++) r.name += String.fromCharCode(u8(q + i)); }
        else if (typ === 0x2F) break;
        q += l; continue;
      }
      if (c === 0xF0 || c === 0xF7) { q += zahl(); continue; }
      if (c < 0x80) throw fehler('Die Noten-Datei ist beschädigt.');
      var ch = c & 15, was = c >> 4, x = q < ende ? u8(q++) : 0, y = was === 12 || was === 13 ? 0 : q < ende ? u8(q++) : 0, key = ch * 128 + x;
      if (was === 9 && y > 0) { aus(key); offen[key] = { t: t, p: x, v: y, ch: ch }; }
      else if (was === 8 || was === 9) aus(key);
      else if (was === 11 && x === 64) r.pedal.push([t, y >= 64, ch]);
      else if (was === 12) r.prog.push([t, ch, x]);
    }
    for (var o in offen) if (offen[o]) { offen[o].hing = true; aus(o); }   /* nie losgelassen: unten höchstens 2 s */
    return r;
  }
  /* Tempokarte */
  var zeit;
  if (teiler & 0x8000) { var fps = 256 - (teiler >> 8), pro = 1 / ((fps === 29 ? 29.97 : fps) * (teiler & 255 || 1)); zeit = function (t) { return t * pro; }; }
  else {
    tempo.sort(function (a, b) { return a[0] - b[0]; }); if (!tempo.length || tempo[0][0] > 0) tempo.unshift([0, 0.5]);
    var K = [[0, 0, tempo[0][1]]]; for (k = 1; k < tempo.length; k++) { var v = K[K.length - 1]; K.push([tempo[k][0], v[1] + (tempo[k][0] - v[0]) * v[2] / teiler, tempo[k][1]]); }
    zeit = function (t) { var lo = 0, hi = K.length - 1; while (lo < hi) { var m = lo + hi + 1 >> 1; if (K[m][0] <= t) lo = m; else hi = m - 1; } return K[lo][1] + (t - K[lo][0]) * K[lo][2] / teiler; };
  }
  /* Stimmen: je Spur und Kanal, mit dem Instrument, das beim Anschlag eingestellt war (erst die eigene Spur, sonst irgendeine). Schlagzeug (Kanal 10) nie.
     Sind Klaviere dabei, zählen nur die, der Rest wird gezählt und im Import-Blatt genannt */
  var S = [], alle = []; spuren.forEach(function (r) { alle = alle.concat(r.prog); }); alle.sort(function (a, b) { return a[0] - b[0]; });
  function instrument(L, m) { var w = null; for (var i = 0; i < L.length; i++) if (L[i][1] === m.ch) { if (L[i][0] <= m.t || w == null) w = L[i][2]; if (L[i][0] > m.t) break; } return w; }
  spuren.forEach(function (r) {
    var je = {}; r.noten.forEach(function (m) { if (m.ch === 9) return; var i = instrument(r.prog, m); if (i == null) i = instrument(alle, m) || 0; var key = m.ch + (i < 8 ? 'k' : 'x' + i); (je[key] = je[key] || { name: r.name, ch: m.ch, klavier: i < 8, L: [] }).L.push(m); });
    for (var c in je) S.push(je[c]);
  });
  var kl = S.filter(function (s) { return s.klavier; }), weg = kl.length ? S.length - kl.length : 0; if (kl.length) S = kl;
  if (!S.length) throw fehler('In dieser Datei stehen keine Klaviernoten.');
  S.forEach(function (s) { s.L = s.L.map(function (m) { var a = zeit(m.t), e = zeit(m.e); return { s: a, e: m.hing ? Math.min(e, a + 2) : e, p: m.p, v: m.v, ch: m.ch }; }).filter(function (m) { return m.p >= 21 && m.p <= 108; }); }); S = S.filter(function (s) { return s.L.length; });
  var hand = haende(S), pedal = []; spuren.forEach(function (r) { r.pedal.forEach(function (x) { pedal.push([zeit(x[0]), x[1], x[2]]); }); }); pedal.sort(function (a, b) { return a[0] - b[0]; });
  /* Ein Klavier hat ein Pedal: Steht es nur in einem Kanal, gilt es für beide Hände */
  var pk = {}; pedal.forEach(function (x) { if (S.some(function (s) { return s.ch === x[2]; })) pk[x[2]] = 1; }); pk = Object.keys(pk);
  var N = []; S.forEach(function (s, i) { s.L.forEach(function (m) { m.hd = hand.h[i]; if (pk.length === 1) m.ch = +pk[0]; N.push(m); }); });
  N.sort(function (a, b) { return a.s - b.s || a.p - b.p || b.v - a.v; });
  /* gleiche Taste nie doppelt: gleichzeitig zählt sie einmal, sonst endet der erste Ton am zweiten */
  var vor = {}; N = N.filter(function (m) { var w = vor[m.p]; if (w) { if (m.s - w.s < 0.02) { w.e = Math.max(w.e, m.e); return false; } if (w.e > m.s - 0.01) w.e = Math.max(w.s + 0.03, m.s - 0.01); } m.e = Math.max(m.e, m.s + 0.05); vor[m.p] = m; return true; });
  if (!N.length) throw fehler('In dieser Datei stehen keine Klaviernoten.');
  var ab0 = N[0].s - VORLAUF, ende = 0; N.forEach(function (m) { m.s -= ab0; m.e -= ab0; ende = Math.max(ende, m.e); });
  if (ende > MAXSEK) throw fehler('Diese Noten-Datei ist länger als 20 Minuten. Das ist zu lang für die App.');
  /* wie lange der Ton klingt: mit Pedal bis zum nächsten Loslassen, höchstens bis zum nächsten Anschlag derselben Taste */
  var je = {}; pedal.forEach(function (x) { (je[x[2]] = je[x[2]] || []).push([x[0] - ab0, x[1]]); });
  var nach = {}; for (k = N.length - 1; k >= 0; k--) { var m = N[k], P = je[m.ch] || [], an = false, hoch = null; for (var i = 0; i < P.length; i++) { if (P[i][0] <= m.e) an = P[i][1]; else if (an && !P[i][1]) { hoch = P[i][0]; break; } else if (!an) break; } m.k = an ? Math.min(hoch == null ? m.e + 4 : hoch, m.s + 12, nach[m.p] == null ? 1e9 : nach[m.p]) : m.e; m.k = Math.max(m.k, m.e); nach[m.p] = m.s; delete m.ch; }
  var M = { noten: N, dauer: ende + NACHLAUF, weg: weg, wahl: null, name: hand.name, moeglich: N.some(function (m) { return m.hd; }), offen: N.filter(function (m) { return !m.hd; }).length };
  return stelle(M, hand.sicher ? 'datei' : 'schaetzen');
}
/* Hände übernehmen (datei), vertauschen (tausch) oder der App überlassen (schaetzen) */
function stelle(M, wahl) { M.wahl = wahl; M.noten.forEach(function (n) { n.h = wahl === 'schaetzen' || !n.hd ? null : wahl === 'tausch' ? (n.hd === 'L' ? 'R' : 'L') : n.hd; }); return M; }
/* Welche Stimme ist welche Hand? Sicher ist nur, was im Namen steht, oder zwei gleichrangige Klavierstimmen, die jede für sich mit einer Hand spielbar sind.
   „Melodie“ plus „Klavier“ sind auch zwei Stimmen, aber keine zwei Hände: dann bietet das Blatt die Zuteilung nur an und die App schätzt.
   Zurück: h je Stimme (L, R oder null), sicher, name (stand es im Namen?) */
var LINKS = /\b(left|links|linke|l ?h|bass|lower|down|unten|gauche|sinistra|izquierda)\b|^l$/, RECHTS = /\b(right|rechts|rechte|r ?h|treble|diskant|upper|up|oben|droite|destra|derecha)\b|^r$/;
var KEINHAND = /melod|vo[ck]|voice|gesang|sing|lyric|flut|fl.t|viol|geige|cello|git|guit|solo|lead|begleit|accomp|chord|akkord|string|streich|sax|trump|oboe|clar|klar/;
function haende(S) {
  var X = S.map(function (s) { return s.name.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().replace(/([a-z])(\d)/g, '$1 $2').replace(/[^a-z\u00e0-\u00ff0-9]+/g, ' ').trim(); });
  var nam = X.map(function (x) { return LINKS.test(x) ? 'L' : RECHTS.test(x) ? 'R' : null; }), L = nam.indexOf('L') >= 0, R = nam.indexOf('R') >= 0;
  if (L && R) return { h: nam, sicher: true, name: true };
  if (S.length !== 2) return { h: nam.map(function () { return null; }), sicher: false };
  if (L || R) return { h: nam.map(function (h) { return h || (L ? 'R' : 'L'); }), sicher: S.every(spielbar), name: true };
  var m = S.map(function (s) { return s.L.reduce(function (a, n) { return a + n.p; }, 0) / s.L.length; });
  if (Math.abs(m[0] - m[1]) < 3) return { h: [null, null], sicher: false };   /* gleich hoch: zwei Stimmen, aber nicht zwei Hände */
  return { h: m[0] > m[1] ? ['R', 'L'] : ['L', 'R'], sicher: S.every(function (s) { return s.klavier; }) && !X.some(function (x) { return KEINHAND.test(x); }) && S.every(spielbar) };
}
/* mit einer Hand zu greifen: fast nie mehr als eine Dezime oder mehr als fünf Tasten gleichzeitig */
function spielbar(s) {
  var L = s.L.slice().sort(function (a, b) { return a.s - b.s; }), an = [], zu = 0, n = 0;
  for (var i = 0; i < L.length; i++) {
    an = an.filter(function (m) { return m.e > L[i].s + 0.05; }); an.push(L[i]); if (i + 1 < L.length && L[i + 1].s - L[i].s < 0.02) continue;
    var lo = 200, hi = 0; an.forEach(function (m) { lo = Math.min(lo, m.p); hi = Math.max(hi, m.p); }); n++; if (hi - lo > 16 || an.length > 5) zu++;
  }
  return zu <= n * 0.03;
}
/* WAV: eine Spur, 16 Bit. Die Noten stecken als eigener Abschnitt „ktnt“ mit in der Datei (Abspieler übergehen ihn). So kommen sie wieder, wenn der Notenspeicher
   der App weg ist und nur noch die Aufnahme da liegt, statt dass die App ihre eigene Aufnahme abhört.
   Dazu ein paar stille Abtastwerte am Ende: Die App erkennt ein Stück an Name und Größe, zwei verschiedene Dateien sollen nie gleich groß sein */
function rate(M) { return M.dauer > 400 ? 24000 : 32000; }
function packen(M) { var t = JSON.stringify({ n: M.noten.map(function (n) { return [Math.round(n.s * 1000), Math.round(n.e * 1000), n.p, n.v, n.h === 'L' ? 1 : n.h === 'R' ? 2 : 0]; }) }); return t.length & 1 ? t + ' ' : t; }
function kennzahl(N) { var h = 7; N.forEach(function (n) { h = (h * 31 + n.p * 1009 + Math.round(n.s * 1000) + Math.round(n.e * 1000) * 3) % 2147483647; }); return h % 997; }
function groesse(M) { return 52 + packen(M).length + 2 * (Math.ceil(M.dauer * rate(M)) + kennzahl(M.noten)); }
function wavName(name) { return name.replace(/\.[a-z]+$/i, '') + '.wav'; }
function wav(x, sr, zusatz, noten) {
  var n = x.length + (zusatz || 0), z = noten || '', k0 = 44 + (z ? 8 + z.length : 0), b = new ArrayBuffer(k0 + n * 2), d = new DataView(b), i, y = new Int16Array(b, k0, n), mx = 0;
  function w(p, s) { for (var k = 0; k < s.length; k++) d.setUint8(p + k, s.charCodeAt(k)); }
  w(0, 'RIFF'); d.setUint32(4, k0 - 8 + n * 2, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, sr, true); d.setUint32(28, sr * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true);
  if (z) { w(36, 'ktnt'); d.setUint32(40, z.length, true); w(44, z); } w(k0 - 8, 'data'); d.setUint32(k0 - 4, n * 2, true);
  for (i = 0; i < x.length; i++) { var a = Math.abs(x[i]); if (a > mx) mx = a; }
  var g = 32767 * (mx > 0.001 ? Math.min(4, 0.89 / mx) : 1); for (i = 0; i < x.length; i++) y[i] = Math.max(-32768, Math.min(32767, x[i] * g)); return b;
}
/* Noten für analyze() aus dem gepackten Text */
function auspacken(t) { return { n: JSON.parse(t).n.map(function (r) { var h = r[4] === 1 ? 'L' : r[4] === 2 ? 'R' : null; return { s: r[0] / 1000, e: r[1] / 1000, p: r[2], a: +Math.max(0.2, Math.min(1, 0.35 + r[3] / 180)).toFixed(2), h: h, hx: !!h }; }) }; }
/* steckt in dieser Aufnahme eine Notenliste? Versprechen auf Noten oder null */
function ausWav(f) {
  if (!f || !f.slice || !/\.wav$/i.test(f.name || '')) return Promise.resolve(null);
  return new Response(f.slice(0, 44)).arrayBuffer().then(function (b) {
    var d = new DataView(b); if (b.byteLength < 44 || d.getUint32(36) !== 0x6B746E74) return null;
    return new Response(f.slice(44, 44 + d.getUint32(40, true))).text().then(function (t) { var r = auspacken(t); return r.n.length ? r : null; });
  }).catch(function () { return null; });
}

/* Alle Anschläge in eine Spur rechnen, gleiche Hüllkurve wie KTPiano.note. Von Hand, weil der Klangbaukasten des Browsers für 1300 Töne über eine Minute brauchte (so 3 s).
   In Häppchen, damit die Seite bedienbar bleibt */
function mischen(kl, M, sr, onP, still) {
  var x = new Float32Array(Math.ceil(M.dauer * sr)), i = 0, N = M.noten, keys = kl.keys;
  return new Promise(function (ok, nein) {
    (function weiter() {
      try {
        still(); var t0 = Date.now(); while (i < N.length && Date.now() - t0 < 24) eine(N[i++]);
        onP(i / N.length); if (i < N.length) setTimeout(weiter, 0); else ok(x);
      } catch (e) { nein(e); }
    })();
  });
  function eine(n) {
    var best = keys[0]; keys.forEach(function (k) { if (Math.abs(k - n.p) < Math.abs(best - n.p)) best = k; });
    var d = kl.buf[best].getChannelData(0), vel = Math.max(0.05, Math.min(1, Math.pow(n.v / 127, 0.9) * 0.9)), amp = 0.12 + 0.88 * Math.pow(vel, 1.5), r = Math.pow(2, (n.p - best) / 12);
    var a = Math.round(n.s * sr), halt = Math.round((Math.max(n.k, n.s + 0.5) - n.s) * sr), aus = Math.round((0.28 + (n.p < 48 ? 0.25 : 0)) * sr), len = Math.min(halt + aus, x.length - a, Math.floor((d.length - 2) / r)), at = Math.max(1, sr * 0.004), fall = Math.pow(0.0008 / amp, 1 / aus);
    var f = 1 - Math.exp(-2 * Math.PI * Math.min(0.45 * sr, 2600 + 12000 * vel) / sr), y = 0, z = 0, g = amp;   /* leiser Anschlag klingt dunkler */
    for (var j = 0; j < len; j++) { var p = j * r, q = p | 0; if (j > halt) g *= fall; y += f * (d[q] + (d[q + 1] - d[q]) * (p - q) - y); z += f * (y - z); x[a + j] += z * (j < at ? amp * j / at : g); }
  }
}
/* Saal und Pegel wie beim Abspielen über die fertige Mischung, in Abschnitten von 30 s mit 3 s Anlauf (der Nachhall dauert 1,9 s).
   An einem Stück brauchte ein langes Lied über 700 MB, zeigte keinen Fortschritt und ließ sich nicht abbrechen. x wird überschrieben */
function saal(OC, x, sr, onP, still) {
  var A = 30 * sr, V = 3 * sr, vor = new Float32Array(0);
  return (function weiter(a) {
    still(); if (a >= x.length) return Promise.resolve(x);
    var n = Math.min(A, x.length - a), c = new OC(1, vor.length + n, sr), kl = new G.KTPiano.Piano(c), mb = c.createBuffer(1, vor.length + n, sr), d = mb.getChannelData(0), q = c.createBufferSource(), v0 = vor.length;
    d.set(vor); d.set(x.subarray(a, a + n), v0); vor = x.slice(a + n - Math.min(V, n), a + n); q.buffer = mb; q.connect(kl.bus); q.start(0);
    return new Promise(function (ok, nein) { c.oncomplete = function (e) { ok(e.renderedBuffer); }; var r = c.startRendering(); if (r && r.then) r.then(ok, nein); }).then(function (b) { x.set(b.getChannelData(0).subarray(v0), a); onP((a + n) / x.length); return weiter(a + n); });
  })(0);
}
/* Noten mit dem Klavierklang der App aufnehmen. onP(0 bis 1), alive() false = abgebrochen. Zurück: File mit ktNoten, das analyze() ohne Erkennung übernimmt */
function aufnehmen(M, name, onP, alive) {
  var OC = G.OfflineAudioContext || G.webkitOfflineAudioContext, sr = rate(M), P = onP || function () {};
  if (!OC || !G.KTPiano) return Promise.reject(fehler('Dieser Browser kann den Klavierklang nicht erzeugen.'));
  var kl = new G.KTPiano.Piano(new OC(1, 1, sr)), still = function () { if (alive && !alive()) throw { cancel: true }; };
  return kl.load('piano/', function (p) { P(0.2 * p); }).catch(function () { throw fehler('Der Klavierklang konnte nicht geladen werden. Beim ersten Mal braucht er kurz Internet.'); }).then(function () {
    still(); return mischen(kl, M, sr, function (p) { P(0.2 + 0.15 * p); }, still);
  }).then(function (x) { return saal(OC, x, sr, function (p) { P(0.35 + 0.65 * p); }, still); }).then(function (x) {
    still(); var t = packen(M), f = new File([wav(x, sr, kennzahl(M.noten), t)], wavName(name), { type: 'audio/wav' }); f.ktNoten = auspacken(t); return f;
  }).catch(function (e) { throw e instanceof RangeError ? fehler('Für dieses Stück reicht der Speicher des Handys nicht.') : e; });
}
/* Vorschau im Import-Blatt: die Noten als kleine Rolle, je Hand eine Farbe */
function malen(cv, M, L, R) {
  var g = cv.getContext('2d'), W = cv.width, H = cv.height, lo = 108, hi = 21, end = M.dauer - NACHLAUF; M.noten.forEach(function (n) { lo = Math.min(lo, n.p); hi = Math.max(hi, n.p); });
  var hy = Math.max(3, Math.min(9, H * 0.9 / (hi - lo + 1))), bisT = Math.min(end, Math.max(20, end / 3)); g.clearRect(0, 0, W, H);
  M.noten.forEach(function (n) { if (n.s > bisT) return; var x = (n.s - VORLAUF) / (bisT - VORLAUF) * W, w = Math.max(3, (n.e - n.s) / (bisT - VORLAUF) * W - 1.5), y = H * 0.05 + (H * 0.9 - hy) * (hi - n.p) / Math.max(1, hi - lo); g.fillStyle = n.h === 'L' ? L : n.h === 'R' ? R : '#B79CFF'; g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, hy, Math.min(hy, w) / 2); else g.rect(x, y, w, hy); g.fill(); });
}
var API = { ist: ist, lies: lies, stelle: stelle, wav: wav, wavName: wavName, groesse: groesse, ausWav: ausWav, aufnehmen: aufnehmen, malen: malen };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.KTMidiDatei = API;
})(typeof window !== 'undefined' ? window : this);
