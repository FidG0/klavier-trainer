/* Klavier Trainer: eigener Klavierklang aus freien Aufnahmen (Salamander Grand Piano, Alexander Holm, CC BY 3.0).
   Alle 30 Stützpunkte liegen in piano/. Dazwischen wird die Tonhöhe umgerechnet. Funktioniert live und beim Aufnehmen. */
(function (root) {
'use strict';
var NAMES = ['A0', 'C1', 'Ds1', 'Fs1', 'A1', 'C2', 'Ds2', 'Fs2', 'A2', 'C3', 'Ds3', 'Fs3', 'A3', 'C4', 'Ds4', 'Fs4', 'A4', 'C5', 'Ds5', 'Fs5', 'A5', 'C6', 'Ds6', 'Fs6', 'A6', 'C7', 'Ds7', 'Fs7', 'A7', 'C8'];
var CREDIT = 'Klavierklang: Salamander Grand Piano von Alexander Holm, CC BY 3.0 (creativecommons.org/licenses/by/3.0)';
function midiOf(n) { var m = /^([A-G])(s?)(\d)$/.exec(n), base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]]; return 12 * (+m[3] + 1) + base + (m[2] ? 1 : 0); }
function Piano(ctx, dest) {
  this.ctx = ctx; this.buf = {}; this.ready = false;
  var c = ctx, comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.knee.value = 18; comp.ratio.value = 3; comp.attack.value = 0.004; comp.release.value = 0.25;
  this.out = c.createGain(); this.out.gain.value = 0.9; this.dry = c.createGain(); this.dry.gain.value = 0.82; this.wet = c.createGain(); this.wet.gain.value = 0.2;
  this.bus = c.createGain(); this.bus.connect(this.dry); this.dry.connect(comp);
  /* kleiner Saal: abklingendes Rauschen als Nachhall */
  var len = Math.floor(c.sampleRate * 1.9), ir = c.createBuffer(2, len, c.sampleRate);
  for (var ch = 0; ch < 2; ch++) { var d = ir.getChannelData(ch), seed = 12345 + ch * 777; for (var i = 0; i < len; i++) { seed = (seed * 1664525 + 1013904223) >>> 0; var r = (seed / 4294967296) * 2 - 1; d[i] = r * Math.pow(1 - i / len, 2.6); } }
  this.rev = c.createConvolver(); this.rev.buffer = ir; this.bus.connect(this.rev); this.rev.connect(this.wet); this.wet.connect(comp);
  comp.connect(this.out); this.out.connect(dest || c.destination);
}
/* 26.12. (Paket Technik, Fund 10): load wartete auf alle 30 Stützpunkte (2 MB), bevor der erste Ton kam. Lektion 1 braucht einen.
   Mit zuerst (Liste von MIDI-Tönen des offenen Stücks) kommen nur dessen Stützpunkte sofort, das Versprechen erfüllt sich, sobald sie da sind, der Rest lädt danach still.
   Ohne zuerst wie bisher: fertig, wenn alle da sind (Aufnahme). Jeder Stützpunkt wird nur einmal geholt, ein gescheiterter beim nächsten Aufruf neu. */
var ALLE = NAMES.map(midiOf);
function naechster(m, k) { var best = k[0], i; for (i = 0; i < k.length; i++) if (Math.abs(k[i] - m) < Math.abs(best - m)) best = k[i]; return best; }
/* Namen der Stützpunkte, die diese Töne brauchen */
Piano.prototype.fuer = function (toene) {
  var z = {}; (toene || []).forEach(function (m) { if (typeof m === 'number' && isFinite(m)) z[naechster(m, ALLE)] = 1; });
  return NAMES.filter(function (n) { return z[midiOf(n)] === 1; });
};
/* liegen alle Stützpunkte für diese Töne schon vor? */
Piano.prototype.hat = function (toene) { var b = this.buf; return this.fuer(toene).every(function (n) { return !!b[midiOf(n)]; }); };
Piano.prototype.load = function (base, onProg, zuerst) {
  var self = this; self.lad = self.lad || {};
  var eine = function (n) {
    return self.lad[n] || (self.lad[n] = KTNetz.hol(base + n + '.mp3').then(function (r) { if (!r.ok) throw new Error('piano ' + n); return r.arrayBuffer(); })
      .then(function (ab) { return new Promise(function (res, rej) { self.ctx.decodeAudioData(ab, res, rej); }); })
      .then(function (b) { self.buf[midiOf(n)] = b; self.keys = Object.keys(self.buf).map(Number).sort(function (a, b) { return a - b; }); if (onProg) onProg(self.keys.length / NAMES.length); },
        function (e) { delete self.lad[n]; throw e; }));
  };
  var alle = function () { return Promise.all(NAMES.map(eine)).then(function () { self.ganz = true; self.ready = true; }); };
  var erst = zuerst && zuerst.length ? self.fuer(zuerst) : [];
  if (!erst.length) return alle();
  return Promise.all(erst.map(eine)).then(function () {
    self.ready = true;
    if (!self.ganz && !self.rest) { self.rest = true; setTimeout(function () { alle().then(function () { self.rest = false; }, function () { self.rest = false; }); }, 1200); }   /* der Rest danach, ohne dem ersten Ton die Leitung zu nehmen */
  });
};
/* Ton m (MIDI) ab Zeitpunkt t (Zeit der Audio-Uhr), bis Zeitpunkt te losgelassen, Anschlagstärke vel 0..1 */
Piano.prototype.note = function (m, t, te, vel) {
  if (!this.ready) return;
  var k = this.keys, best = naechster(m, k);
  var c = this.ctx, s = c.createBufferSource(), g = c.createGain(), lp = c.createBiquadFilter();
  s.buffer = this.buf[best]; s.playbackRate.value = Math.pow(2, (m - best) / 12);
  vel = Math.max(0.05, Math.min(1, vel)); var amp = 0.12 + 0.88 * Math.pow(vel, 1.5);
  lp.type = 'lowpass'; lp.frequency.value = 2600 + 12000 * vel; lp.Q.value = 0.3;
  var hold = Math.max(te, t + 0.5), rel = 0.28 + (m < 48 ? 0.25 : 0);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(amp, t + 0.004); g.gain.setValueAtTime(amp, hold); g.gain.exponentialRampToValueAtTime(0.0008, hold + rel);
  s.connect(lp); lp.connect(g); g.connect(this.bus); s.start(t); s.stop(hold + rel + 0.05);
  /* sofort dämpfen (Pause, Sprung, andere Stufe) */
  s.still = function (at) { if (at <= t) { s.stop(0); return; } if (g.gain.cancelAndHoldAtTime) g.gain.cancelAndHoldAtTime(at); else g.gain.cancelScheduledValues(at); g.gain.setTargetAtTime(0.0001, at, 0.06); s.stop(at + 0.4); };
  return s;
};
root.KTPiano = { Piano: Piano, CREDIT: CREDIT };
})(window);
