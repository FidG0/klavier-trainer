/* Klavier Trainer: Ton aus Video- und Tondateien lesen, ohne die ganze Datei in den Speicher zu laden (12.12.2026, Import härten).
   MP4, MOV und M4A (Handyvideos): nur das Inhaltsverzeichnis und die Tonstücke werden gelesen (bei einem 4K-Video etwa 1 bis 2 Prozent
   der Datei). Die Tonstücke werden als AAC-Strom (ADTS) direkt auf 22050 Hz entschlüsselt, das ist die Rate, die die Tonerkennung braucht.
   Andere Formate: alter Weg (ganze Datei), aber nur bis zu einer festen Größe. Fehler tragen einen Code, die App macht daraus Klartext. */
(function (G) {
  var SR = 22050;
  var LIM = { maxSec: 15 * 60, maxOtherBytes: 250e6, maxMoov: 64e6 };

  function err(code, msg, extra) { var e = new Error(msg || code); e.code = code; if (extra) for (var k in extra) e[k] = extra[k]; return e; }
  function readBytes(file, a, b) {
    var bl = file.slice(a, b);
    if (bl.arrayBuffer) return bl.arrayBuffer();
    return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; r.readAsArrayBuffer(bl); });
  }
  function u32(d, o) { return d.getUint32(o); }
  function typ(d, o) { return String.fromCharCode(d.getUint8(o), d.getUint8(o + 1), d.getUint8(o + 2), d.getUint8(o + 3)); }
  function big(d, o) { return d.getUint32(o) * 4294967296 + d.getUint32(o + 4); }

  /* ---------- MP4: Boxen finden ---------- */
  function findTop(file) {
    /* oberste Boxen ablaufen, nur Köpfe lesen */
    var pos = 0, size = file.size, out = {}, n = 0;
    function step() {
      if (pos + 8 > size || n++ > 4000) return Promise.resolve(out);
      return readBytes(file, pos, Math.min(size, pos + 16)).then(function (ab) {
        var d = new DataView(ab); if (ab.byteLength < 8) return out;
        var s = u32(d, 0), t = typ(d, 4), h = 8;
        if (s === 1) { if (ab.byteLength < 16) return out; s = big(d, 8); h = 16; } else if (s === 0) s = size - pos;
        if (s < h) throw err('kaputt', 'MP4-Box zu klein');
        if (!out[t]) out[t] = { at: pos, size: s, h: h };
        pos += s; return step();
      });
    }
    return step();
  }
  function kids(d, a, b) {
    var r = [], o = a;
    while (o + 8 <= b) {
      var s = u32(d, o), t = typ(d, o + 4), h = 8;
      if (s === 1) { s = big(d, o + 8); h = 16; } else if (s === 0) s = b - o;
      if (s < h || o + s > b) break;
      r.push({ t: t, a: o + h, b: o + s }); o += s;
    }
    return r;
  }
  function kid(d, box, t) { var k = kids(d, box.a, box.b); for (var i = 0; i < k.length; i++) if (k[i].t === t) return k[i]; return null; }
  function path(d, box, ts) { for (var i = 0; box && i < ts.length; i++) box = kid(d, box, ts[i]); return box; }

  /* AudioSpecificConfig aus esds: Deskriptoren mit variabler Länge */
  function esdsASC(d, a, b) {
    var o = a + 4;   /* Version und Flags */
    function len() { var l = 0, c, k = 0; do { c = d.getUint8(o++); l = (l << 7) | (c & 0x7f); } while ((c & 0x80) && ++k < 4); return l; }
    while (o < b) {
      var tag = d.getUint8(o++), l = len();
      if (tag === 0x03) { o += 2; var fl = d.getUint8(o++); if (fl & 0x80) o += 2; if (fl & 0x40) o += 1 + d.getUint8(o); if (fl & 0x20) o += 2; continue; }
      if (tag === 0x04) { var oti = d.getUint8(o); if (oti !== 0x40 && oti !== 0x66 && oti !== 0x67 && oti !== 0x68) return { oti: oti }; o += 13; continue; }
      if (tag === 0x05) return { oti: 0x40, asc: new Uint8Array(d.buffer, d.byteOffset + o, Math.min(l, b - o)) };
      o += l;
    }
    return null;
  }
  function parseASC(a) {
    var bit = 0; function rd(n) { var v = 0; for (var i = 0; i < n; i++) { v = (v << 1) | ((a[bit >> 3] >> (7 - (bit & 7))) & 1); bit++; } return v; }
    var ot = rd(5); if (ot === 31) ot = 32 + rd(6);
    var fi = rd(4); if (fi === 15) return null;
    var ch = rd(4);
    if (ot === 5 || ot === 29) { var efi = rd(4); if (efi === 15) return null; ot = rd(5); if (ot === 31) ot = 32 + rd(6); }
    return { ot: ot, fi: fi, ch: ch };
  }

  function parseMoov(ab, hlen) {
    var d = new DataView(ab), moov = { a: hlen || 8, b: ab.byteLength }, trs = kids(d, moov.a, moov.b).filter(function (k) { return k.t === 'trak'; }), hasVideo = false, au = null, au0 = null;
    trs.forEach(function (tr) {
      var hd = path(d, tr, ['mdia', 'hdlr']); if (!hd) return;
      var ht = typ(d, hd.a + 8);
      if (ht === 'vide') hasVideo = true;
      if (ht !== 'soun') return;
      if (!au0) au0 = tr;
      /* mehrere Tonspuren (z. B. Raumklang dazu): die erste AAC-Spur nehmen */
      var sd = path(d, tr, ['mdia', 'minf', 'stbl', 'stsd']), en = sd && kids(d, sd.a + 8, sd.b)[0];
      if (!au && en && en.t === 'mp4a') au = tr;
    });
    au = au || au0;
    if (!au) throw err('keinTon', 'keine Tonspur');
    var mdhd = path(d, au, ['mdia', 'mdhd']), v = d.getUint8(mdhd.a), ts, dur;
    if (v === 1) { ts = u32(d, mdhd.a + 20); dur = big(d, mdhd.a + 24); } else { ts = u32(d, mdhd.a + 12); dur = u32(d, mdhd.a + 16); }
    var stbl = path(d, au, ['mdia', 'minf', 'stbl']); if (!stbl) throw err('kaputt', 'stbl fehlt');
    var stsd = kid(d, stbl, 'stsd'), ent = stsd && kids(d, stsd.a + 8, stsd.b)[0];
    if (!ent) throw err('kaputt', 'stsd leer');
    var codec = ent.t, asc = null;
    if (codec === 'mp4a') {
      var sv = d.getUint16(ent.a + 8), off = ent.a + 28 + (sv === 1 ? 16 : sv === 2 ? 36 : 0);
      var es = kids(d, off, ent.b).filter(function (k) { return k.t === 'esds'; })[0];
      if (!es) { var w = kids(d, off, ent.b).filter(function (k) { return k.t === 'wave'; })[0]; if (w) es = kid(d, w, 'esds'); }
      var x = es && esdsASC(d, es.a, es.b);
      if (x && x.asc) asc = parseASC(x.asc);
    }
    /* Probengrößen */
    var stsz = kid(d, stbl, 'stsz'), sizes, cnt;
    if (stsz) { var fix = u32(d, stsz.a + 4); cnt = u32(d, stsz.a + 8); if (!fix && stsz.a + 12 + 4 * cnt > stsz.b) throw err('kaputt', 'stsz abgeschnitten'); sizes = new Uint32Array(cnt); for (var i = 0; i < cnt; i++) sizes[i] = fix || u32(d, stsz.a + 12 + 4 * i); }
    else if (kid(d, stbl, 'stz2')) throw err('andersTon', 'stz2');
    else throw err('kaputt', 'stsz fehlt');
    /* Länge aus der Zeittabelle (zuverlässiger als die Kopfangabe) */
    var stts = kid(d, stbl, 'stts'), sdur = 0;
    if (stts) { var tn = u32(d, stts.a + 4); for (i = 0; i < tn && stts.a + 16 + 8 * i <= stts.b; i++) sdur += u32(d, stts.a + 8 + 8 * i) * u32(d, stts.a + 12 + 8 * i); }
    if (sdur > 0) dur = sdur;
    var stco = kid(d, stbl, 'stco'), co64 = kid(d, stbl, 'co64'), nc, offs;
    if (stco) { nc = u32(d, stco.a + 4); offs = new Float64Array(nc); for (i = 0; i < nc; i++) offs[i] = u32(d, stco.a + 8 + 4 * i); }
    else if (co64) { nc = u32(d, co64.a + 4); offs = new Float64Array(nc); for (i = 0; i < nc; i++) offs[i] = big(d, co64.a + 8 + 8 * i); }
    else throw err('kaputt', 'stco fehlt');
    var stsc = kid(d, stbl, 'stsc'), ne = u32(d, stsc.a + 4), sc = [];
    for (i = 0; i < ne; i++) sc.push([u32(d, stsc.a + 8 + 12 * i), u32(d, stsc.a + 12 + 12 * i)]);
    /* Bearbeitungsliste: Vorlauf des Encoders (wird beim Abspielen übersprungen) und leere Stücke am Anfang */
    var elst = path(d, au, ['edts', 'elst']), skip = 0, delay = 0, seg = 0, mvhd = path(d, moov, ['mvhd']), mts = mvhd ? (d.getUint8(mvhd.a) === 1 ? u32(d, mvhd.a + 20) : u32(d, mvhd.a + 12)) : ts;
    if (elst) {
      var ev = d.getUint8(elst.a), en = u32(d, elst.a + 4), o2 = elst.a + 8;
      for (i = 0; i < en; i++) {
        var sd = ev === 1 ? big(d, o2) : u32(d, o2), mt = ev === 1 ? d.getInt32(o2 + 8) * 4294967296 + d.getUint32(o2 + 12) : d.getInt32(o2 + 4);
        o2 += ev === 1 ? 20 : 12;
        if (mt === -1) { delay += sd / mts; continue; }
        skip = mt / ts; seg = sd / mts; break;
      }
    }
    return { codec: codec, asc: asc, ts: ts, dur: dur / ts, sizes: sizes, offs: offs, sc: sc, skip: skip, delay: delay, seg: seg, hasVideo: hasVideo };
  }

  /* Tonstücke (Chunks) mit ihren Proben auflisten */
  function chunks(m) {
    var out = [], s = 0, nc = m.offs.length;
    for (var e = 0; e < m.sc.length; e++) {
      var first = m.sc[e][0] - 1, per = m.sc[e][1], last = e + 1 < m.sc.length ? m.sc[e + 1][0] - 1 : nc;
      for (var c = first; c < last && c < nc; c++) {
        var n = Math.min(per, m.sizes.length - s); if (n <= 0) return out;
        var len = 0; for (var k = 0; k < n; k++) len += m.sizes[s + k];
        out.push({ off: m.offs[c], len: len, s0: s, n: n }); s += n;
      }
    }
    return out;
  }

  var FREQ = [96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000, 12000, 11025, 8000, 7350];
  function readMP4(file, top, onP, isAlive, onDec) {
    var mv = top.moov;
    if (mv.size > LIM.maxMoov) return Promise.reject(err('kaputt', 'Inhaltsverzeichnis zu groß'));
    if (mv.at + mv.size > file.size) return Promise.reject(err('kaputt', 'Inhaltsverzeichnis abgeschnitten'));
    return readBytes(file, mv.at, mv.at + mv.size).then(function (ab) {
      var m;
      try { m = parseMoov(ab, mv.h); } catch (e) { if (e && e.code) throw e; throw err('kaputt', 'Inhaltsverzeichnis fehlerhaft: ' + ((e && e.message) || e)); }
      if (m.dur > LIM.maxSec) throw err('zuLang', 'zu lang', { sec: m.dur });
      if (m.codec !== 'mp4a' || !m.asc || m.asc.ot < 1 || m.asc.ot > 4 || m.asc.ch < 1 || m.asc.ch > 7) throw err('andersTon', 'Tonformat ' + m.codec + (m.asc ? ' ot' + m.asc.ot + ' ch' + m.asc.ch : ''));
      if (!m.sizes.length) throw err('andersTon', 'Tonspur ohne Probentabelle (gestückeltes MP4)');
      var ch = chunks(m), total = 0, i;
      for (i = 0; i < ch.length; i++) total += ch[i].len + 7 * ch[i].n;
      if (!total) throw err('keinTon', 'Tonspur leer');
      if (total > 120e6) throw err('kaputt', 'Tonspur unplausibel groß');
      var out = new Uint8Array(total), done = 0, prof = m.asc.ot - 1, fi = m.asc.fi, chc = m.asc.ch;
      /* Tonstücke liegen zwischen den Videobildern verteilt: nahe Stücke zusammen lesen, bis zu 6 Lesezugriffe gleichzeitig */
      var groups = [], a0 = 0;
      while (a0 < ch.length) {
        var end = ch[a0].off + ch[a0].len, b0 = a0 + 1;
        while (b0 < ch.length && ch[b0].off >= end && ch[b0].off - end < 65536 && ch[b0].off + ch[b0].len - ch[a0].off < 8e6) { end = ch[b0].off + ch[b0].len; b0++; }
        groups.push([a0, b0, end]); a0 = b0;
      }
      /* Schreibposition jeder Probe vorab festlegen, damit die Reihenfolge der Lesezugriffe egal ist */
      var wpos = new Float64Array(ch.length + 1); for (i = 0; i < ch.length; i++) wpos[i + 1] = wpos[i] + ch[i].len + 7 * ch[i].n;
      var gi = 0, failed = null;
      function one() {
        if (failed) return Promise.resolve();
        if (isAlive && !isAlive()) { failed = err('abbruch', 'abgebrochen'); return Promise.resolve(); }
        if (gi >= groups.length) return Promise.resolve();
        var G0 = groups[gi++], ga = G0[0], gb = G0[1], base = ch[ga].off;
        return readBytes(file, base, G0[2]).then(function (buf) {
          var src = new Uint8Array(buf);
          for (var c = ga; c < gb; c++) {
            var p = ch[c].off - base, w = wpos[c];
            for (var k = 0; k < ch[c].n; k++) {
              var sz = m.sizes[ch[c].s0 + k], fl = sz + 7;
              if (fl > 8191 || p + sz > src.length) throw err('kaputt', 'Tonprobe zu groß oder abgeschnitten');
              out[w] = 0xFF; out[w + 1] = 0xF1; out[w + 2] = (prof << 6) | (fi << 2) | (chc >> 2); out[w + 3] = ((chc & 3) << 6) | (fl >> 11);
              out[w + 4] = (fl >> 3) & 0xFF; out[w + 5] = ((fl & 7) << 5) | 0x1F; out[w + 6] = 0xFC;
              out.set(src.subarray(p, p + sz), w + 7); w += fl; p += sz;
            }
            done += ch[c].len;
          }
          if (onP) onP(done / (total - 7 * m.sizes.length || 1));
        }).catch(function (e) { if (!failed) failed = e; }).then(one);
      }
      function next() { var P = []; for (var q = 0; q < 6; q++) P.push(one()); return Promise.all(P).then(function () { if (failed) throw failed; }); }
      return next().then(function () {
        if (isAlive && !isAlive()) throw err('abbruch', 'abgebrochen');
        if (onDec) onDec();
        return decodeAt(out.buffer).then(function (b) {
          /* Vorlauf abschneiden, leere Stücke am Anfang als Stille davor */
          var mono = mix(b), cut = Math.max(0, Math.round(m.skip * SR)), pre = Math.max(0, Math.round(m.delay * SR));
          /* Länge: Abschnitt aus der Bearbeitungsliste (in der Galerie gekürzt), sonst ganze Spur */
          var want = Math.max(1, Math.round((m.seg > 0 ? Math.min(m.seg, m.dur - m.skip) : m.dur - m.skip) * SR)), len = Math.min(mono.length - cut, want);
          var pcm = new Float32Array(pre + Math.max(0, len)); pcm.set(mono.subarray(cut, cut + Math.max(0, len)), pre);
          return { pcm: pcm, how: 'mp4', skip: m.skip, delay: m.delay, video: m.hasVideo };
        });
      });
    });
  }

  function decodeAt(ab) {
    var OAC = G.OfflineAudioContext || G.webkitOfflineAudioContext;
    return new Promise(function (res, rej) {
      var oc; try { oc = new OAC(1, 1, SR); } catch (e) { rej(err('altBrowser', String(e))); return; }
      var p = oc.decodeAudioData(ab, res, function (e) { rej(err('tonUnlesbar', (e && e.message) || 'decodeAudioData')); });
      if (p && p.catch) p.catch(function (e) { rej(err('tonUnlesbar', (e && e.message) || 'decodeAudioData')); });
    });
  }
  function mix(b) {
    if (b.numberOfChannels === 1) return b.getChannelData(0);
    var L = b.getChannelData(0), R = b.getChannelData(1), m = new Float32Array(b.length);
    for (var i = 0; i < m.length; i++) m[i] = 0.5 * (L[i] + R[i]);
    return m;
  }
  /* Länge vorab über ein Medienelement (nur im Vordergrund), damit sehr lange Dateien gar nicht erst entschlüsselt werden */
  function probeDur(file) {
    if (typeof document === 'undefined' || !G.URL || !URL.createObjectURL) return Promise.resolve(0);
    return new Promise(function (res) {
      var el = document.createElement('video'), u = URL.createObjectURL(file), done = false;
      function fin(x) { if (done) return; done = true; clearTimeout(t); el.removeAttribute('src'); try { el.load(); } catch (e) {} URL.revokeObjectURL(u); res(x); }
      var t = setTimeout(function () { fin(0); }, 6000);
      el.preload = 'metadata'; el.muted = true;
      el.onloadedmetadata = function () { fin(isFinite(el.duration) ? el.duration : 0); };
      el.onerror = function () { fin(0); };
      el.src = u;
    });
  }
  /* 26.12. (F16): WebM-Video ohne Tonspur erkennen. Das Entschlüsseln scheitert daran genauso wie an einer kaputten Datei, die Meldung hieß
     deshalb „vielleicht beschädigt“. Im Spurverzeichnis (Tracks) steht je Spur die Art: 1 ist Bild, 2 ist Ton. */
  function ohneTonspur(ab) {
    var h = new Uint8Array(ab, 0, Math.min(ab.byteLength, 262144));
    if (!(h[0] === 0x1A && h[1] === 0x45 && h[2] === 0xDF && h[3] === 0xA3)) return false;
    for (var i = 4; i < h.length - 8; i++) {
      if (h[i] !== 0x16 || h[i + 1] !== 0x54 || h[i + 2] !== 0xAE || h[i + 3] !== 0x6B) continue;
      var b = h[i + 4], len = 1, mask = 0x80; while (len < 8 && !(b & mask)) { mask >>= 1; len++; }
      var size = b & (mask - 1); for (var k = 1; k < len; k++) size = size * 256 + h[i + 4 + k];
      var a = i + 4 + len, e = Math.min(h.length, a + size), bild = false, ton = false;
      for (var j = a; j < e - 2; j++) if (h[j] === 0x83 && h[j + 1] === 0x81) { if (h[j + 2] === 1) bild = true; else if (h[j + 2] === 2) ton = true; }
      return bild && !ton;
    }
    return false;
  }
  function readOther(file, isAlive, onDec) {
    if (file.size > LIM.maxOtherBytes) return Promise.reject(err('zuGrossAnders', 'zu groß für den einfachen Weg', { bytes: file.size }));
    return probeDur(file).then(function (pd) {
      if (pd > LIM.maxSec) throw err('zuLang', 'zu lang', { sec: pd });
      return readBytes(file, 0, file.size);
    }).then(function (ab) {
      if (onDec) onDec();
      if (isAlive && !isAlive()) throw err('abbruch', 'abgebrochen');
      if (ohneTonspur(ab)) throw err('keinTon', 'keine Tonspur (WebM)');   /* vor dem Entschlüsseln prüfen, danach ist der Puffer weg */
      return decodeAt(ab);
    }).then(function (b) {
      if (b.duration > LIM.maxSec) throw err('zuLang', 'zu lang', { sec: b.duration });
      return { pcm: mix(b), how: 'ganz' };
    });
  }

  /* Haupteingang: liefert {pcm (22050 Hz, mono), dur, how} */
  function read(file, opt) {
    opt = opt || {};
    if (!file || !file.size) return Promise.reject(err('leer', 'leere Datei'));
    return readBytes(file, 0, Math.min(file.size, 64)).then(function (ab) {
      var d = new DataView(ab), t4 = ab.byteLength >= 12 ? typ(d, 4) : '';
      /* MP4/MOV erkennen, auch ältere QuickTime-Dateien ohne ftyp am Anfang */
      var isMp4 = /^(ftyp|moov|mdat|wide|free|skip|pnot)$/.test(t4);
      var head = new Uint8Array(ab), kind = sniff(head);
      if (kind === 'bild' || kind === 'text' || kind === 'pdf' || kind === 'zip') throw err('keinVideo', kind);
      if (!isMp4) return readOther(file, opt.alive, opt.decoding);
      return findTop(file).then(function (top) {
        if (!top.moov) throw err('kaputt', 'Inhaltsverzeichnis fehlt (Datei unvollständig?)');
        return readMP4(file, top, opt.progress, opt.alive, opt.decoding).catch(function (e) {
          /* ungewöhnlicher Ton im MP4 (z. B. Opus, AC-3): einfacher Weg, solange die Datei klein genug ist */
          if (e && e.code === 'andersTon') return readOther(file, opt.alive, opt.decoding);
          throw e;
        });
      });
    }).then(function (r) {
      r.dur = r.pcm.length / SR; r.sampleRate = SR;
      if (r.dur < 1) throw err('zuKurz', 'unter 1 s Ton');
      return r;
    }).catch(function (e) {
      if (e && typeof e.code === 'string') throw e;
      var s = String((e && e.message) || e);
      if (/allocation|out of memory|Array buffer|RangeError/i.test(s) || (e && e.name === 'RangeError')) throw err('speicher', s);
      if (e && (e.name === 'NotReadableError' || e.name === 'NotFoundError')) throw err('lesen', s);
      throw err('unbekannt', s);
    });
  }
  function sniff(h) {
    var s = String.fromCharCode.apply(null, h.subarray(0, Math.min(h.length, 16)));
    if (h[0] === 0xFF && h[1] === 0xD8) return 'bild';
    if (s.indexOf('\x89PNG') === 0 || s.indexOf('GIF8') === 0 || (s.indexOf('RIFF') === 0 && s.slice(8, 12) === 'WEBP') || /^ftyp(heic|heix|mif1|msf1|avif)/.test(s.slice(4, 12))) return 'bild';
    if (s.indexOf('%PDF') === 0) return 'pdf';
    if (s.indexOf('PK\x03\x04') === 0) return 'zip';
    var txt = 0; for (var i = 0; i < h.length; i++) { var c = h[i]; if ((c >= 32 && c < 127) || c === 9 || c === 10 || c === 13) txt++; }
    if (h.length >= 32 && txt === h.length && s.indexOf('ID3') !== 0) return 'text';
    return '';
  }
  /* als AudioBuffer-ähnliches Objekt, damit der Video-Abgleich und die Beispiel-Erkennung weiterlaufen */
  function asBuffer(r) { return { duration: r.dur, sampleRate: SR, numberOfChannels: 1, length: r.pcm.length, getChannelData: function () { return r.pcm; } }; }
  G.KTAudio = { read: read, asBuffer: asBuffer, LIM: LIM, SR: SR, _parseMoov: parseMoov, _sniff: sniff };
})(typeof self !== 'undefined' ? self : this);
