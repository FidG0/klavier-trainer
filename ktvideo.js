/* Klavier Trainer: Noten direkt aus Falling-Notes-Videos lesen (Synthesia-Stil).
   Läuft im Browser (Bilder aus einem <video>) und in Node (Bilder aus ffmpeg) mit demselben Code. */
(function (G) {
  'use strict';
  var BLK = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0];
  function isB(m) { return BLK[((m % 12) + 12) % 12] === 1; }
  function med(a) { if (!a.length) return NaN; var s = a.slice().sort(function (x, y) { return x - y; }); return s[s.length >> 1]; }
  function pct(a, q) { if (!a.length) return NaN; var s = a.slice().sort(function (x, y) { return x - y; }); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; }
  /* Helligkeit = stärkster Farbkanal (rote, goldene, blaue Blöcke zählen gleich) */
  function lumMap(fr) {
    var d = fr.data, n = fr.width * fr.height, out = new Uint8Array(n);
    for (var i = 0, j = 0; i < n; i++, j += 4) { var r = d[j], g = d[j + 1], b = d[j + 2]; out[i] = r > g ? (r > b ? r : b) : (g > b ? g : b); }
    return out;
  }
  /* weiße Tasten: A0 = 0 ... C8 = 51 */
  var WIDX = {}, WMIDI = [];
  (function () { var w = 0; for (var m = 21; m <= 108; m++) if (!isB(m)) { WIDX[m] = w; WMIDI.push(m); w++; } })();

  /* ---------- Kalibrierung: Tastatur finden, Tasten vermessen ---------- */
  function medianImage(L, n) {
    var F = L.length, M = new Uint8Array(n), buf = new Array(F);
    for (var i = 0; i < n; i++) { for (var f = 0; f < F; f++) buf[f] = L[f][i]; buf.sort(function (a, b) { return a - b; }); M[i] = buf[F >> 1]; }
    return M;
  }
  /* 22.12.2026: Drei häufige Videoarten fielen bisher durch: Querformat-Video mitten in einem Hochkant-Bild mit Text darüber (TikTok, Reels),
     heller Hintergrund, Blöcke nur als Rahmen. Statt die ganze Erkennung umzubauen, wird das Bild vorher in die gewohnte Form gebracht
     (view): oben und unten abgeschnitten, Hintergrund abgezogen, Rahmen gefüllt. Was schon ohne das lesbar ist und dunklen Grund hat, wird nicht zugeschnitten. */
  function calibrate(frames, opt) {
    opt = opt || {};
    var W = frames[0].width, H = frames[0].height, M = medianImage(frames.map(lumMap), W * H), z = zone(M, W, H);
    var tries = [{}], cal = null, first = null;
    if (z) {
      var norm = z.top === 0 && z.bot === H, hell = lightBg(frames, z);
      if (!norm || hell) {
        var vw = { top: norm ? 0 : z.top, bot: norm ? H : z.bot, hell: hell, kt: z.kt - (norm ? 0 : z.top), kb: z.kb - (norm ? 0 : z.top) };
        /* heller Hintergrund ist eindeutig: zuerst so. Ein Rand nicht (Querlinie oder Titelleiste sieht genauso aus und der Zuschnitt nähme die
           halbe Fallfläche weg): zuerst wie immer, Zuschnitt nur, wenn das scheitert */
        tries = hell ? [vw, {}] : [{}, vw];
      } else tries.push({ top: 0, bot: H, kt: z.kt, kb: z.kb });
    }
    for (var i = 0; i < tries.length; i++) {
      var o = tries[i], fs = o.bot ? frames.map(function (f) { return view(o, f); }) : frames;
      cal = calib0(fs, o.bot ? { kt: o.kt, kb: o.kb } : opt); first = first || cal;
      if (cal.ok) {
        cal.view = o.bot && (o.top || o.bot < H || o.hell) ? o : null;
        if (hollow(fs, cal)) { cal.view = cal.view || { top: 0, bot: H }; cal.view.hohl = cal.blkW1; cal.view.th = cal.th; cal.view.y1 = cal.kt; }
        return cal;
      }
    }
    return first;
  }
  /* Tastatur unabhängig von Bildhöhe und Hintergrund suchen: ein Band aus Zeilen mit vielen schmalen dunklen Lücken in Hellem (schwarze Tasten),
     darunter weiter hell. Dazu die Grenzen des eigentlichen Videos, falls es in einem größeren Bild sitzt. */
  function zone(M, W, H) {
    var y, x, rows = [];
    for (y = 0; y < H; y++) {
      var h = new Uint32Array(256), s = 0, p90 = 0; for (x = 0; x < W; x++) h[M[y * W + x]]++;
      for (p90 = 255; p90 > 0; p90--) { s += h[p90]; if (s >= W * 0.1) break; }
      var th = Math.max(40, p90 * 0.5), br = 0, tr = 0, st = -1;
      for (x = 0; x <= W; x++) { var on = x < W && M[y * W + x] > th; if (on) br++; else if (st < 0) st = x; if (on && st >= 0) { var g = x - st; if (st > 0 && g >= 2 && g <= W / 20) tr++; st = -1; } }
      rows.push({ ok: p90 > 90 && br > W * 0.3 && br < W * 0.88 && tr >= 9, hell: p90 > 90 && br > W * 0.6 });
    }
    var best = null, cur = null;
    for (y = 0; y <= H; y++) { if (y < H && rows[y].ok) { if (!cur) cur = { a: y, b: y }; cur.b = y; } else if (cur && (y === H || y - cur.b > 2)) { if (!best || cur.b - cur.a > best.b - best.a) best = cur; cur = null; } }
    if (!best || best.b - best.a < 10) return null;
    var bh = best.b - best.a + 1, kt = best.a, kb = best.b;
    while (kb + 1 < H && kb - kt < bh * 2 && rows[kb + 1].hell) kb++;
    /* waagerechte Kante über fast die ganze Breite: Rand des eingesetzten Videos */
    function edge(y) { var c = 0; for (var x = 0; x < W; x += 2) if (Math.abs(M[y * W + x] - M[(y - 1) * W + x]) > 5) c++; return c > W / 2 * 0.8; }
    var top = 0, bot = H;
    for (y = Math.round(kt - bh * 1.5); y > 1; y--) if (edge(y)) { top = y; break; }
    if (top && kt - top < bh * 1.5) top = 0;
    /* unten nur abschneiden, wenn auch oben ein Rand ist (gefilmte Klaviere haben unter den Tasten Holz und Hände) */
    if (top) bot = Math.min(H, kb + 2);
    return { kt: kt, kb: kb, top: top, bot: bot };
  }
  /* heller Hintergrund in der Fallfläche: Farbe zurückgeben, sonst null */
  function lightBg(frames, z) {
    var c = [[], [], []], hit = 0, all = 0, W = frames[0].width, y0 = z.top + Math.round((z.kt - z.top) * 0.12), y1 = z.top + Math.round((z.kt - z.top) * 0.85);
    frames.forEach(function (f) { for (var y = y0; y < y1; y += 5) for (var x = 0; x < W; x += 5) { var j = (y * W + x) * 4; for (var q = 0; q < 3; q++) c[q].push(f.data[j + q]); } });
    var m = c.map(med); if (Math.min(m[0], m[1], m[2]) < 135) return null;
    for (var i = 0; i < c[0].length; i++) { all++; if (Math.abs(c[0][i] - m[0]) + Math.abs(c[1][i] - m[1]) + Math.abs(c[2][i] - m[2]) < 75) hit++; }
    return hit > all * 0.6 ? m : null;
  }
  /* Bild in die gewohnte Form bringen */
  function view(o, fr) {
    var W = fr.width, H = o.bot - o.top, src = fr.data.subarray(o.top * W * 4, o.bot * W * 4);
    if (!o.hell && !o.hohl) return { data: src, width: W, height: H };
    var d = new Uint8ClampedArray(src), x, y, j;
    if (o.hell) {
      /* Abstand zum Hintergrund wird Helligkeit, der Farbton des Blocks bleibt */
      var a = o.hell, E = o.kt - 1; for (j = 0; j < E * W * 4; j += 4) {
        var R = d[j], Gg = d[j + 1], B = d[j + 2], df = Math.max(Math.abs(R - a[0]), Math.abs(Gg - a[1]), Math.abs(B - a[2])), mx = Math.max(R, Gg, B, 1), k = df < 40 ? 0 : Math.min(255, df * 1.7) / mx;
        d[j] = R * k; d[j + 1] = Gg * k; d[j + 2] = B * k;
      }
      /* dunkle, fast farblose Umrandung bekommt die Farbe des Blocks daneben: sonst bleibt von schmalen Blöcken (schwarze Tasten) zu wenig
         Farbe übrig und sie fallen als Schrift oder Funken heraus */
      var c0 = new Uint8ClampedArray(d.subarray(0, Math.max(0, E) * W * 4)), sat = function (q) { return Math.max(c0[q], c0[q + 1], c0[q + 2]) - Math.min(c0[q], c0[q + 1], c0[q + 2]); };
      for (y = 0; y < E; y++) for (x = 0; x < W; x++) {
        j = (y * W + x) * 4; if (!(c0[j] || c0[j + 1] || c0[j + 2])) continue;
        var best = sat(j), bj = -1;
        for (var e = -2; e <= 2; e++) { if (x + e < 0 || x + e >= W) continue; var q2 = j + e * 4, sv = sat(q2); if (sv > best * 1.6 && sv > 60) { best = sv; bj = q2; } }
        if (bj >= 0) { d[j] = c0[bj]; d[j + 1] = c0[bj + 1]; d[j + 2] = c0[bj + 2]; }
      }
    }
    if (o.hohl) {
      /* zwei schmale helle Striche im Abstand einer Blockbreite sind linker und rechter Rand: dazwischen füllen */
      var lim = o.hohl * 1.25, thin = o.hohl * 0.45;
      for (y = 0; y < o.y1; y++) {
        var ls = -1, le = -1, st = -1, b = y * W * 4;
        for (x = 0; x <= W; x++) {
          var on = false; if (x < W) { j = b + x * 4; on = Math.max(d[j], d[j + 1], d[j + 2]) > o.th; }
          if (on && st < 0) st = x;
          else if (!on && st >= 0) {
            if (x - st > thin) ls = -1;
            else if (ls >= 0 && x - ls <= lim && x - ls >= o.hohl * 0.35) { var jm = b + ((st + x - 1) >> 1) * 4, r0 = d[jm], g0 = d[jm + 1], b0 = d[jm + 2]; for (var q = le; q < st; q++) { j = b + q * 4; d[j] = r0; d[j + 1] = g0; d[j + 2] = b0; } ls = -1; }
            else { ls = st; le = x; }
            st = -1;
          }
        }
      }
    }
    return { data: d, width: W, height: H };
  }
  /* Blöcke nur als Rahmen? Dann bestehen die meisten Zeilen eines Blocks aus zwei schmalen Strichen statt einem breiten Streifen */
  function hollow(frames, c) {
    var pair = 0, full = 0, W = c.W;
    frames.forEach(function (f) {
      var d = f.data; for (var y = c.y0; y < c.y1; y += 3) {
        var st = -1, last = -1; for (var x = 0; x <= W; x++) {
          var on = false; if (x < W) { var j = (y * W + x) * 4; on = Math.max(d[j], d[j + 1], d[j + 2]) > c.th; }
          if (on && st < 0) st = x;
          else if (!on && st >= 0) { var w = x - st; if (w > c.ww * 0.45) { full++; last = -1; } else if (last >= 0 && x - last > c.ww * 0.35 && x - last < c.ww * 1.3) { pair++; last = -1; } else last = st; st = -1; }
        }
      }
    });
    return pair > 60 && pair > full * 1.5;
  }
  function calib0(frames, opt) {
    opt = opt || {};
    var W = frames[0].width, H = frames[0].height, n = W * H, F = frames.length, L = frames.map(lumMap), i, f, M = medianImage(L, n);
    /* Zeilen, die nach Tastatur aussehen: viel Helles, viele Hell-Dunkel-Wechsel */
    var rowInfo = [];
    for (var y = 0; y < H; y++) {
      var row = M.subarray(y * W, y * W + W), arr = Array.prototype.slice.call(row), p90 = pct(arr, 0.9), th = Math.max(40, p90 * 0.5), br = 0, tr = 0, prev = false;
      for (var x = 0; x < W; x++) { var on = row[x] > th; if (on) br++; if (on && !prev) tr++; prev = on; }
      rowInfo.push({ p90: p90, br: br / W, tr: tr });
    }
    var keyLike = rowInfo.map(function (r, y) { return y > H * 0.25 && r.p90 > 90 && r.br > 0.35; });
    var best = null, cur = null;
    for (y = 0; y < H; y++) {
      if (keyLike[y]) { if (!cur) cur = { a: y, b: y }; cur.b = y; }
      else if (cur && y - cur.b > 3) { if (!best || cur.b - cur.a > best.b - best.a) best = cur; cur = null; }
    }
    if (cur && (!best || cur.b - cur.a > best.b - best.a)) best = cur;
    if (opt.kt != null) best = { a: opt.kt, b: opt.kb };
    if (!best || (opt.kt == null && best.b - best.a < H * 0.06)) return { ok: false, why: 'keine Tastatur gefunden' };
    var kt = best.a, kb = best.b, keyH = kb - kt + 1;
    /* Schwarze Tasten: dunkle Lücken in einer Zeile im oberen Drittel der Tasten */
    var cands = [];
    for (var yy = Math.round(kt + keyH * 0.18); yy <= Math.round(kt + keyH * 0.5); yy += 2) {
      var row2 = M.subarray(yy * W, yy * W + W), runs = [], st = -1;
      for (x = 0; x < W; x++) {
        var lo = Math.max(0, x - 24), hi = Math.min(W - 1, x + 24), mx = 0;
        for (var q = lo; q <= hi; q += 3) if (row2[q] > mx) mx = row2[q];
        var dark = mx > 50 && row2[x] < mx * 0.45;
        if (dark && st < 0) st = x;
        if ((!dark || x === W - 1) && st >= 0) { var wd = x - st; if (wd >= 3 && wd <= W / 30) runs.push((st + x - 1) / 2); st = -1; }
      }
      cands.push({ y: yy, c: runs });
    }
    cands.sort(function (a, b) { return b.c.length - a.c.length; });
    /* Gruppen 2 (Cis Dis) und 3 (Fis Gis Ais) abwechselnd */
    function grp(bc) {
      if (bc.length < 7) return null;
      var gaps = []; for (var i = 1; i < bc.length; i++) gaps.push(bc[i] - bc[i - 1]);
      var gm = med(gaps), groups = [[bc[0]]];
      for (i = 1; i < bc.length; i++) { if (gaps[i - 1] > gm * 1.33) groups.push([bc[i]]); else groups[groups.length - 1].push(bc[i]); }
      var inner = groups.slice(1, -1);
      if (inner.length < 2 || !inner.every(function (g, k) { return (g.length === 2 || g.length === 3) && (k === 0 || g.length !== inner[k - 1].length); })) return null;
      return groups;
    }
    /* 13.12. (eigene Testvideos „gefilmtes Klavier“): Liegt eine Hand in den meisten Kalibrierbildern still auf den Tasten, wird eine
       verdeckte weiße Taste zur dunklen Lücke, die wie eine schwarze Taste aussieht, und das Muster 2-3-2-3 bricht. Dann andere Zeilen
       und Muster ohne je eine Lücke probieren. */
    var bc = null, bkY = 0, groups = null;
    for (var ci = 0; ci < Math.min(6, cands.length) && !groups; ci++) { groups = grp(cands[ci].c); if (groups) { bc = cands[ci].c; bkY = cands[ci].y; } }
    for (ci = 0; ci < Math.min(6, cands.length) && !groups; ci++) {
      var cc = cands[ci].c;
      for (var drop = 0; drop < cc.length && !groups; drop++) { var c2 = cc.slice(0, drop).concat(cc.slice(drop + 1)); groups = grp(c2); if (groups) { bc = c2; bkY = cands[ci].y; } }
    }
    if (!groups) return { ok: false, why: cands[0].c.length < 7 ? 'zu wenige schwarze Tasten' : 'Tastenmuster unklar' };
    var refIdx = -1; for (i = 1; i < groups.length - 1; i++) if (groups[i].length === 2) { refIdx = i; break; }
    if (refIdx < 0) return { ok: false, why: 'kein Cis-Dis-Paar' };
    /* jedem erkannten schwarzen Ton eine relative Note geben (Cis der Referenzgruppe = 0) */
    var named = [], NAMES2 = [1, 3], NAMES3 = [6, 8, 10];
    for (var gi = 0; gi < groups.length; gi++) {
      var d = gi - refIdx, oct = Math.floor(d / 2), isTwo = ((d % 2) + 2) % 2 === 0, g = groups[gi], names = isTwo ? NAMES2 : NAMES3;
      var off = 0;
      if (g.length < names.length) { if (gi === 0) off = names.length - g.length; }
      for (var k = 0; k < g.length; k++) named.push({ x: g[k], rel: oct * 12 + names[k + off] });
    }
    /* weißes Raster: schwarze Taste rel liegt zwischen weißer j und j+1 → x = x0 + (j+1)*ww */
    function wBefore(rel) { var o = Math.floor(rel / 12), pc = ((rel % 12) + 12) % 12, wi = { 1: 0, 3: 1, 6: 3, 8: 4, 10: 5 }[pc]; return o * 7 + wi; }
    var sx = 0, sy = 0, sxx = 0, sxy = 0;
    named.forEach(function (b) { var j = wBefore(b.rel) + 1; sx += j; sy += b.x; sxx += j * j; sxy += j * b.x; });
    var nn = named.length, ww = (nn * sxy - sx * sy) / (nn * sxx - sx * sx), x0 = (sy - ww * sx) / nn;
    /* Versatz je schwarzem Tastentyp (Cis links, Dis rechts …) */
    var offs = {}; named.forEach(function (b) { var pc = ((b.rel % 12) + 12) % 12, j = wBefore(b.rel) + 1; (offs[pc] = offs[pc] || []).push(b.x - (x0 + j * ww)); });
    var offPc = {}; [1, 3, 6, 8, 10].forEach(function (pc) { offPc[pc] = offs[pc] ? med(offs[pc]) : 0; });
    /* absolute Oktave: volle 88er-Tastatur, wenn sie ungefähr ins Bild passt; sonst C4 nahe der Mitte */
    var full = Math.abs(W / ww - 52) < 4, cands2 = [];
    for (var o = 0; o <= 7; o++) {
      var c0 = 24 + o * 12, cW = WIDX[c0], xA0 = x0 - cW * ww;    /* rel 0 → C(o), linke Kante von A0 */
      var visLo = Math.ceil(-xA0 / ww), visHi = Math.floor((W - xA0) / ww) - 1;
      if (visLo < -1 || visHi > 52) continue;
      var score = full ? -Math.abs(xA0) : -Math.abs((x0 + (WIDX[60] - cW + 0.5) * ww) - W * 0.48);
      cands2.push({ base: c0, score: score });
    }
    if (!cands2.length) return { ok: false, why: 'Oktave unklar' };
    cands2.sort(function (a, b) { return b.score - a.score; });
    var base = cands2[0].base, cW0 = WIDX[base];
    function keyX(m) {
      if (!isB(m)) return x0 + (WIDX[m] - cW0 + 0.5) * ww;
      return x0 + (WIDX[m - 1] - cW0 + 1) * ww + offPc[m % 12];
    }
    var keys = [];
    for (var m = 21; m <= 108; m++) { var kx = keyX(m); if (kx > -ww * 0.3 && kx < W + ww * 0.3) keys.push({ m: m, x: kx, b: isB(m) }); }
    /* Bereich für fallende Blöcke + Schwelle */
    var y0 = Math.round(kt * 0.12), y1 = Math.round(kt * 0.66);
    var vals = [];
    for (f = 0; f < F; f++) for (y = y0; y < y1; y += 3) for (x = 0; x < W; x += 3) vals.push(L[f][y * W + x]);
    var bg = pct(vals, 0.5), hiv = pct(vals, 0.985), th2 = Math.max(bg + 40, Math.min(150, bg + (hiv - bg) * 0.45));
    /* 13.12. (Old Doll): Sind die Blöcke kräftig farbig, zählen fast farblose helle Pixel (weißer Rauch, Funken, Schrift) nicht als Block.
       Old Doll: Blöcke Sättigung um 0,7, der Rauch-Effekt um die Blöcke 0,1 bis 0,4; der Rauch verlängerte Blöcke und machte Scheintöne. */
    var sv2 = [];
    for (f = 0; f < F; f++) { var fd = frames[f].data; for (y = y0; y < y1; y += 3) for (x = 0; x < W; x += 3) { var jq = (y * W + x) * 4, a1 = fd[jq], a2 = fd[jq + 1], a3 = fd[jq + 2], mxq = Math.max(a1, a2, a3); if (mxq > th2) sv2.push((mxq - Math.min(a1, a2, a3)) / mxq); } }
    var blkSat = sv2.length > 200 ? med(sv2) : 0, satMin = blkSat > 0.45 ? blkSat * 0.5 : 0;
    /* Breite eines einzelnen Blocks über einer weißen Taste. Daraus folgt, wie viele nebeneinander liegende Blöcke ein heller Streifen enthält.
       13.12. (Old Doll): Dort sind die Blöcke breiter als die Taste (1,15 Tastenbreiten). Mit fest 0,86 wurde ein Block mit etwas Glühen
       (16 statt 14 Pixel) in zwei Töne geteilt: 70 Scheintöne auf der Nachbartaste. */
    var wh = new Float32Array(Math.ceil(ww * 1.6) + 2);
    for (f = 0; f < F; f++) {
      var fd2 = frames[f].data;
      for (y = y0; y < y1; y += 4) {
        var st3 = -1;
        for (x = 0; x <= W; x++) {
          var on3 = false;
          if (x < W) { var jr = (y * W + x) * 4, b1 = fd2[jr], b2 = fd2[jr + 1], b3 = fd2[jr + 2], mx3 = Math.max(b1, b2, b3); on3 = mx3 > th2 && (!satMin || mx3 - Math.min(b1, b2, b3) > satMin * mx3); }
          if (on3 && st3 < 0) st3 = x; else if (!on3 && st3 >= 0) { var w3 = x - st3; if (w3 >= ww * 0.72 && w3 <= ww * 1.5) wh[w3]++; st3 = -1; }
        }
      }
    }
    var wbBest = 0, wbN = 0, wbTot = 0;
    for (var wq = 1; wq < wh.length - 1; wq++) { var sm3 = wh[wq - 1] + wh[wq] + wh[wq + 1]; wbTot += wh[wq]; if (sm3 > wbN) { wbN = sm3; wbBest = wq; } }
    var blkW1 = wbTot > 60 ? Math.max(ww * 0.8, Math.min(ww * 1.4, wbBest)) : ww * 0.86;
    /* Hintergrund der Tastatur (ohne Hände) für die Handerkennung */
    /* 13.12. (Old Doll): Bereich von der oberen Tastenhälfte bis unter die Tastatur. Bei gefilmten Klavieren liegen die Finger
       auf den Tasten und Hand und Arm darunter. */
    var hy0 = Math.round(kt + keyH * 0.25), hy1 = Math.min(H - 1, Math.round(kb + keyH * 0.6));
    var bgK = new Uint8Array((hy1 - hy0 + 1) * W);
    for (y = hy0; y <= hy1; y++) for (x = 0; x < W; x++) bgK[(y - hy0) * W + x] = M[y * W + x];
    var refRow = new Float32Array(W); for (x = 0; x < W; x++) refRow[x] = M[bkY * W + x];
    /* 13.12. (Old Doll): Zeilenprofil als Median statt Mittelwert. Bei großen Akkorden leuchten viele Tasten und Blöcke glühen über der
       Tastatur; der Mittelwert verschob sich dann so, dass die Prüfung „Tastatur an derselben Stelle“ scheiterte und gut ein Viertel
       aller Bilder verworfen wurde, ausgerechnet die mit den meisten Tönen. */
    var refV = []; for (y = Math.max(0, kt - 12); y <= Math.min(H - 1, kt + 12); y++) { var rr = []; for (x = 0; x < W; x += 4) rr.push(M[y * W + x]); refV.push(med(rr)); }
    var whiteS = []; groups.forEach(function (g) { for (var q = 1; q < g.length; q++) whiteS.push((g[q] + g[q - 1]) / 2); });
    return { ok: true, refRow: refRow, refV: refV, bkY: bkY, blackS: bc, whiteS: whiteS, W: W, H: H, kt: kt, kb: kb, keyH: keyH, ww: ww, x0: x0, base: base, keys: keys, y0: y0, y1: y1, th: th2, bg: bg, full: full, nBlack: bc.length, hy0: hy0, hy1: hy1, bgK: bgK, offPc: offPc, blkSat: blkSat, satMin: satMin, blkW1: blkW1 };
  }

  /* ---------- Blöcke über viele Bilder verfolgen ---------- */
  function Extractor(cal) {
    this.c = cal; this.obs = []; this.hands = []; this.frames = 0; this.hue = [];
    var W = cal.W, keyOf = new Int16Array(W).fill(-1), ks = cal.keys;
    for (var x = 0; x < W; x++) { var bi = -1, bd = 1e9; for (var i = 0; i < ks.length; i++) { var dd = Math.abs(ks[i].x - x); if (dd < bd) { bd = dd; bi = i; } } if (bd < cal.ww * 0.75) keyOf[x] = bi; }
    this.keyOf = keyOf;
  }
  /* Ist die Tastatur zu sehen? (Titelbilder, Abblenden überspringen) */
  Extractor.prototype.kbVisible = function (fr) {
    var c = this.c, d = fr.data, W = c.W, row = c.bkY * W * 4;
    function lv(j) { return Math.max(d[j], d[j + 1], d[j + 2]); }
    /* farbiges Tastenlicht (gedrückte Tasten leuchten in Blockfarbe) zählt bei den Vergleichen nicht mit */
    function lit(j) { var mx = Math.max(d[j], d[j + 1], d[j + 2]), mn = Math.min(d[j], d[j + 1], d[j + 2]); return mx > 60 && mx - mn > 0.35 * mx; }
    var wv = [], bv = [];
    c.whiteS.forEach(function (x) { var j = row + Math.round(x) * 4; if (!lit(j)) wv.push(lv(j)); }); c.blackS.forEach(function (x) { var j = row + Math.round(x) * 4; if (!lit(j)) bv.push(lv(j)); });
    if (wv.length < c.whiteS.length * 0.4 || bv.length < c.blackS.length * 0.4) return false;
    var wm = med(wv), bm = med(bv);
    if (!(wm > 80 && wm - bm > 50)) return false;
    /* waagerecht: Tastenmuster muss genau an der kalibrierten Stelle liegen (keine Kamerafahrt) */
    var cur = new Float32Array(W), use = new Uint8Array(W); for (var x = 0; x < W; x++) { cur[x] = lv(row + x * 4); use[x] = lit(row + x * 4) ? 0 : 1; }
    var best = -2, bs = 0;
    for (var sh = -4; sh <= 4; sh++) {
      var sxy = 0, sxx = 0, syy = 0, mx = 0, my = 0, n = 0;
      for (x = 8; x < W - 8; x += 2) if (use[x + sh]) { mx += cur[x + sh]; my += c.refRow[x]; n++; }
      if (n < 20) continue;
      mx /= n; my /= n;
      for (x = 8; x < W - 8; x += 2) if (use[x + sh]) { var a = cur[x + sh] - mx, b = c.refRow[x] - my; sxy += a * b; sxx += a * a; syy += b * b; }
      var cc = sxy / Math.sqrt(sxx * syy + 1e-9); if (cc > bs) { bs = cc; best = sh; }
    }
    this.lastWhy = [wm, bm, bs, best];
    if (bs < 0.6 || Math.abs(best) > 1) return false;
    /* senkrecht: Oberkante der Tastatur an derselben Höhe (Median je Zeile, siehe refV) */
    var rv = c.refV, n2 = rv.length, y0 = Math.max(0, c.kt - 12), vb = -9, vs = -1;
    var prof = []; for (var y = y0 - 4; y < y0 + n2 + 4; y++) { var rr = []; if (y >= 0 && y < c.H) for (x = 0; x < W; x += 4) rr.push(lv((y * W + x) * 4)); prof.push(rr.length ? med(rr) : 0); }
    /* Vergleich als Korrelation: die Helligkeit der ganzen Tastatur schwankt bei gefilmten Klavieren mit dem Licht (Old Doll: 44 bis 95),
       die Form der Kante bleibt */
    for (sh = -4; sh <= 4; sh++) {
      var ma = 0, mb = 0, q; for (q = 0; q < n2; q++) { ma += prof[q + 4 + sh]; mb += rv[q]; } ma /= n2; mb /= n2;
      var sab = 0, saa = 0, sbb = 0; for (q = 0; q < n2; q++) { var da = prof[q + 4 + sh] - ma, db = rv[q] - mb; sab += da * db; saa += da * da; sbb += db * db; }
      var sc = sab / Math.sqrt(saa * sbb + 1e-9); if (vb === -9 || sc > vs) { vs = sc; vb = sh; }
    }
    this.lastWhy.push(+vs.toFixed(2));
    if (vs < 0.8) return false;
    this.lastWhy.push(vb);
    return Math.abs(vb) <= 1;
  };
  Extractor.prototype.add = function (t, fr) {
    if (this.c.view) fr = view(this.c.view, fr);
    if (!this.kbVisible(fr)) { this.skipped = (this.skipped || 0) + 1; (this.skipT = this.skipT || []).push(t); return; }
    if (this.tFirst == null) this.tFirst = t; this.tLast = t;
    var c = this.c, W = c.W, d = fr.data, ks = c.keys, nk = ks.length, th = c.th, ww = c.ww;
    /* 13.12.: In den ersten 2 s tiefer lesen. Ein Ton, der beim Videostart schon unter dem Lesebereich hängt, wurde sonst nie gesehen
       (Test Hochformat: die ersten Töne jedes Videos fehlten). Danach wieder nur bis 66 %, dort stören Funken und Glühen an der Linie nicht. */
    var rows = (t - this.tFirst < 2 ? Math.round(c.kt * 0.86) : c.y1) - c.y0;
    var lit = new Uint8Array(nk * rows), cxs = new Float32Array(nk * rows), hueR = new Float32Array(nk), hueG = new Float32Array(nk), hueB = new Float32Array(nk), hueN = new Float32Array(nk);
    var minW = ww * 0.42, blkW1 = c.blkW1 || ww * 0.86, satMin = c.satMin || 0;
    for (var r = 0; r < rows; r++) {
      var y = c.y0 + r, base = y * W * 4, st = -1;
      for (var x = 0; x <= W; x++) {
        var on = false;
        if (x < W) { var j = base + x * 4, R = d[j], Gg = d[j + 1], B = d[j + 2], v = R > Gg ? (R > B ? R : B) : (Gg > B ? Gg : B); on = v > th && (!satMin || v - (R < Gg ? (R < B ? R : B) : (Gg < B ? Gg : B)) > satMin * v); }
        if (on && st < 0) st = x;
        else if (!on && st >= 0) {
          var w = x - st;
          if (w >= minW) {
            var nb = Math.max(1, Math.round((w - blkW1) / ww) + 1);
            for (var q = 0; q < nb; q++) {
              var cx = st + (q + 0.5) * w / nb, ki = -1, bd = 1e9;
              /* nächste Taste nach Mitte des Blocks */
              var k0 = this.keyOf[Math.max(0, Math.min(W - 1, Math.round(cx)))];
              if (k0 < 0) continue;
              for (var kk = Math.max(0, k0 - 2); kk <= Math.min(nk - 1, k0 + 2); kk++) { var dd = Math.abs(ks[kk].x - cx); if (dd < bd) { bd = dd; ki = kk; } }
              if (bd > ww * 0.42) continue;
              lit[ki * rows + r] = 1; cxs[ki * rows + r] = cx;
              var jc = base + Math.round(cx) * 4; hueR[ki] += d[jc]; hueG[ki] += d[jc + 1]; hueB[ki] += d[jc + 2]; hueN[ki]++;
            }
          }
          st = -1;
        }
      }
    }
    /* Nahtstellen zwischen direkt aufeinanderfolgenden Blöcken (gleiche Taste, kurz nacheinander).
       Eine echte Naht ist über die ganze Blockbreite dunkel. Ein dunkler Fleck in einer Block-Struktur (z. B. Lava-Muster)
       trifft nur einzelne Spalten: der darf den Ton nicht in zwei teilen. Deshalb fünf Spalten quer über den Block prüfen. */
    var colv = new Float32Array(rows * 5), OFS = [-0.3, -0.15, 0, 0.15, 0.3];
    for (var k = 0; k < nk; k++) {
      var any = 0, sxk = 0; for (r = 0; r < rows; r++) if (lit[k * rows + r]) { any++; sxk += cxs[k * rows + r]; }
      if (any < 4) continue;
      var xc = sxk / any, bw = ks[k].b ? ww * 0.55 : ww * 0.85;
      for (var ci = 0; ci < 5; ci++) {
        var xcol = Math.max(0, Math.min(W - 1, Math.round(xc + OFS[ci] * bw)));
        for (r = 0; r < rows; r++) { var jj = ((c.y0 + r) * W + xcol) * 4, R2 = d[jj], G2 = d[jj + 1], B2 = d[jj + 2]; colv[ci * rows + r] = R2 > G2 ? (R2 > B2 ? R2 : B2) : (G2 > B2 ? G2 : B2); }
      }
      for (r = 1; r < rows - 1; r++) {
        if (!lit[k * rows + r]) continue;
        var dips = 0;
        for (ci = 0; ci < 5; ci++) {
          var o0 = ci * rows, ml = 0, mr = 0;
          for (var q2 = Math.max(0, r - 3); q2 < r; q2++) if (colv[o0 + q2] > ml) ml = colv[o0 + q2];
          for (q2 = r + 1; q2 <= Math.min(rows - 1, r + 3); q2++) if (colv[o0 + q2] > mr) mr = colv[o0 + q2];
          if (colv[o0 + r] < 0.72 * Math.min(ml, mr)) dips++;
        }
        if (dips >= 4) lit[k * rows + r] = 0;
      }
    }
    /* Löcher im Block schließen: Ist eine Zeile innen dunkel, aber an beiden Rändern des Blocks noch hell, ist das ein Fleck
       im Muster des Blocks oder der Rand eines Nachbarblocks, und keine Naht (echte Blöcke haben runde Ecken: an einer Naht
       werden zuerst die Ränder dunkel). */
    for (k = 0; k < nk; k++) {
      var any2 = 0, sx2 = 0; for (r = 0; r < rows; r++) if (lit[k * rows + r]) { any2++; sx2 += cxs[k * rows + r]; }
      if (any2 < 4) continue;
      var xm = sx2 / any2, bw2 = ks[k].b ? ww * 0.55 : ww * 0.85, xl = Math.max(0, Math.round(xm - 0.36 * bw2)), xr = Math.min(W - 1, Math.round(xm + 0.36 * bw2));
      for (r = 1; r < rows - 1; r++) {
        if (lit[k * rows + r]) continue;
        var up = -1, dn = -1;
        for (var q3 = r - 1; q3 >= Math.max(0, r - 3); q3--) if (lit[k * rows + q3]) { up = q3; break; }
        for (q3 = r + 1; q3 <= Math.min(rows - 1, r + 3); q3++) if (lit[k * rows + q3]) { dn = q3; break; }
        if (up < 0 || dn < 0) continue;
        var edgesBright = true;
        for (q3 = up + 1; q3 < dn; q3++) {
          var yy = c.y0 + q3, jl = (yy * W + xl) * 4, jr = (yy * W + xr) * 4;
          var vl = Math.max(d[jl], d[jl + 1], d[jl + 2]), vr = Math.max(d[jr], d[jr + 1], d[jr + 2]);
          if (!(vl > th && vr > th)) { edgesBright = false; break; }
        }
        if (edgesBright) for (q3 = up + 1; q3 < dn; q3++) { lit[k * rows + q3] = 1; cxs[k * rows + q3] = xm; }
      }
    }
    /* senkrechte Läufe je Taste → Unterkante (Notenanfang) und Oberkante (Notenende) */
    for (k = 0; k < nk; k++) {
      var a = -1, gap = 0;
      for (r = 0; r <= rows; r++) {
        var on2 = r < rows && lit[k * rows + r];
        if (on2) { if (a < 0) a = r; gap = 0; }
        else if (a >= 0) {
          gap++;
          if (gap > 0 || r === rows) {
            var b = r - gap; /* letzte helle Zeile */
            if (b - a >= 2) {
              var col = hueN[k] ? [hueR[k] / hueN[k], hueG[k] / hueN[k], hueB[k] / hueN[k]] : null, sx = 0, nx = 0;
              for (var rr = a; rr <= b; rr++) if (lit[k * rows + rr]) { sx += cxs[k * rows + rr]; nx++; }
              var mx = nx ? sx / nx : ks[k].x;
              if (b < rows - 2) this.obs.push({ k: k, x: mx, t: t, y: c.y0 + b + 0.5, s: 1, col: col });
              if (a > 1) this.obs.push({ k: k, x: mx, t: t, y: c.y0 + a - 0.5, s: 0, col: col });
            }
            a = -1; gap = 0;
          }
        }
      }
    }
    this.frames++;
    this.addHands(t, fr);
  };
  /* Hände: was vom leeren Tastatur-Hintergrund abweicht und kein farbiges Tastenlicht ist.
     13.12. (Old Doll, gefilmtes Klavier unter lila Licht): Vorher zählte nur Hautfarbe bei gutem Licht (Rot klar über Blau, hell genug).
     Unter farbigem Licht sind Hände dunkelbraun (etwa 55, 25, 20) oder lila überstrahlt (140, 120, 135), das fiel komplett durch:
     die App sah nie eine Hand und riet die Hände. Jetzt zwei Fälle:
     - über hellen Tasten: deutlich dunkler als die leere Taste und kein kräftiges Blau oder Grün (gedrückte Tasten leuchten in Blockfarbe)
     - über dunklem Grund (schwarze Tasten, unter der Tastatur): heller als der Grund, rötlich oder grau, und nicht so hell und satt wie
       eine leuchtende Taste */
  function handPix(R, Gg, B, bgv) {
    var mx = R > Gg ? (R > B ? R : B) : (Gg > B ? Gg : B), mn = R < Gg ? (R < B ? R : B) : (Gg < B ? Gg : B), dd = mx - mn, sat = mx ? dd / mx : 0, h = 0;
    if (dd > 0) { if (mx === R) h = ((Gg - B) / dd) % 6; else if (mx === Gg) h = (B - R) / dd + 2; else h = (R - Gg) / dd + 4; h = (h * 60 + 360) % 360; }
    /* alte Regel (Haut bei gutem Licht) gilt weiter */
    if (Math.abs(mx - bgv) > 38 && R > 55 && R >= Gg && Gg >= B * 0.85 && R - B > 22 && R - B < 150) return true;
    var skin = h >= 300 || h <= 55 || sat < 0.25;
    if (!skin) return false;
    /* über hellen Tasten: kräftig satte Farben nur, wenn sie dunkel sind (rot leuchtende Taste ist keine Hand) */
    if (bgv > 100) return mx < bgv * 0.7 && (sat < 0.6 || mx < 110);
    if (mx <= bgv + 28) return false;
    return sat > 0.55 ? mx < 110 : (mx < 200 || sat < 0.3);
  }
  Extractor.prototype.addHands = function (t, fr) {
    var c = this.c, W = c.W, d = fr.data, y0 = c.hy0, y1 = c.hy1, colc = new Float32Array(W), nr = y1 - y0 + 1;
    for (var y = y0; y <= y1; y += 2) {
      for (var x = 0; x < W; x++) {
        var j = (y * W + x) * 4;
        if (handPix(d[j], d[j + 1], d[j + 2], c.bgK[(y - y0) * W + x])) colc[x]++;
      }
    }
    var thr = Math.max(2, nr / 2 * 0.12), blobs = [], st = -1, gap = 0, mass = 0;
    for (x = 0; x <= W; x++) {
      var on = x < W && colc[x] >= thr;
      if (on) { if (st < 0) { st = x; mass = 0; } gap = 0; mass += colc[x]; }
      else if (st >= 0) { gap++; if (gap > c.ww * 0.6 || x === W) { var e = x - gap; if (e - st > c.ww * 1.2) blobs.push([st, e, mass]); st = -1; gap = 0; } }
    }
    blobs.sort(function (a, b) { return b[2] - a[2]; });
    this.hands.push({ t: t, b: blobs.slice(0, 3) });
  };
  /* Raster der Blöcke selbst vermessen: Blöcke liegen oft nicht exakt über den gefilmten Tasten */
  Extractor.prototype.refineGrid = function () {
    var c = this.c, obs = this.obs, ww = c.ww, W = c.W;
    if (obs.length < 200) return c.keys;
    var cW0 = WIDX[c.base], a = c.x0 - cW0 * ww, b = ww, d = { 1: c.offPc[1], 3: c.offPc[3], 6: c.offPc[6], 8: c.offPc[8], 10: c.offPc[10] };
    function u(m) { return isB(m) ? WIDX[m - 1] + 1 : WIDX[m] + 0.5; }
    function X(m) { return a + b * u(m) + (isB(m) ? d[m % 12] : 0); }
    var xs = obs.map(function (o) { return o.x; }), it, ms = [];
    for (it = 0; it < 6; it++) {
      var keysX = []; for (var m = 21; m <= 108; m++) keysX.push(X(m));
      var asg = [];
      for (var i = 0; i < xs.length; i += 1) {
        var x = xs[i], mi = Math.round((x - a) / b), best = -1, bd = 1e9;
        /* Kandidaten um die grobe Position */
        var lo = 0, hi = 87, mid = 0;
        while (lo < hi) { mid = (lo + hi) >> 1; if (keysX[mid] < x) lo = mid + 1; else hi = mid; }
        for (var q = Math.max(0, lo - 2); q <= Math.min(87, lo + 2); q++) { var dd = Math.abs(keysX[q] - x); if (dd < bd) { bd = dd; best = q; } }
        if (bd < b * 0.3) asg.push([x, best + 21]);
      }
      /* a, b aus allen Zuordnungen (ohne Schwarz-Versatz) */
      var n = 0, su = 0, sx = 0, suu = 0, sux = 0;
      asg.forEach(function (p) { var mm = p[1], uu = u(mm), xx = p[0] - (isB(mm) ? d[mm % 12] : 0); n++; su += uu; sx += xx; suu += uu * uu; sux += uu * xx; });
      var den = n * suu - su * su; if (n < 50 || den <= 0) break;
      b = (n * sux - su * sx) / den; a = (sx - b * su) / n;
      var res = { 1: [], 3: [], 6: [], 8: [], 10: [] };
      asg.forEach(function (p) { var mm = p[1]; if (isB(mm)) res[mm % 12].push(p[0] - (a + b * u(mm))); });
      [1, 3, 6, 8, 10].forEach(function (pc) { if (res[pc].length > 20) d[pc] = Math.max(-0.16 * b, Math.min(0.16 * b, med(res[pc]))); });
      ms = asg;
    }
    var keys = [];
    for (var m2 = 21; m2 <= 108; m2++) { var kx = X(m2); if (kx > -b * 0.3 && kx < W + b * 0.3) keys.push({ m: m2, x: kx, b: isB(m2) }); }
    this.grid = { a: a, b: b, d: d, n: ms.length }; this.keysFinal = keys;
    /* jede Beobachtung der nächsten Taste im neuen Raster zuordnen */
    obs.forEach(function (o) {
      var bi = 0, bd = 1e9; for (var q = 0; q < keys.length; q++) { var dd = Math.abs(keys[q].x - o.x); if (dd < bd) { bd = dd; bi = q; } }
      o.k = bi;
    });
    return keys;
  };
  Extractor.prototype.finish = function (opt) {
    opt = opt || {};
    var c = this.c, obs = this.obs;
    var ks = this.refineGrid();
    /* Fallgeschwindigkeit aus aufeinanderfolgenden Beobachtungen derselben Kante */
    var byKS = {};
    obs.forEach(function (o) { (byKS[o.k * 2 + o.s] = byKS[o.k * 2 + o.s] || []).push(o); });
    /* Kanten zu Spuren verbinden und Steigung je Spur per Ausgleichsgerade */
    var vs = [], vw = [];
    Object.keys(byKS).forEach(function (key) {
      var L = byKS[key]; L.sort(function (a, b) { return a.t - b.t; });
      var tracks = [], open = [];
      L.forEach(function (o) {
        var bestT = null, bd = 1e9;
        open.forEach(function (tr) { var l = tr[tr.length - 1], dt = o.t - l.t, dy = o.y - l.y; if (dt > 0.001 && dt < 0.35 && dy >= 0 && dy < 0.5 * c.H * dt + 4) { var sc = dt; if (sc < bd) { bd = sc; bestT = tr; } } });
        if (bestT) bestT.push(o); else { var tr = [o]; tracks.push(tr); open.push(tr); }
        open = open.filter(function (tr) { return o.t - tr[tr.length - 1].t < 0.35; });
      });
      tracks.forEach(function (tr) {
        if (tr.length < 4 || tr[tr.length - 1].t - tr[0].t < 0.25) return;
        var n = tr.length, st = 0, sy = 0, stt = 0, sty = 0;
        tr.forEach(function (o) { st += o.t; sy += o.y; stt += o.t * o.t; sty += o.t * o.y; });
        var den = n * stt - st * st; if (den <= 0) return;
        vs.push((n * sty - st * sy) / den);
      });
    });
    var v = med(vs);
    if (!(v > 5)) return { notes: [], v: v, why: 'keine Bewegung' };
    var vv = vs.filter(function (x) { return Math.abs(x - v) < v * 0.08; }); if (vv.length > 10) { var s = 0; vv.forEach(function (x) { s += x; }); v = s / vv.length; }
    if (opt.v) v = opt.v;
    var yhit = opt.yhit != null ? opt.yhit : c.kt;
    /* Zeitstempel einzelner Bilder korrigieren: Im Browser zeigt ein Bild manchmal einen späteren Moment als gemeldet.
       Alle Kanten eines Bildes müssen zu den Kanten der Nachbarbilder passen. */
    (function fixFrameTimes() {
      for (var pass = 0; pass < 2; pass++) {
        var res = {};
        Object.keys(byKS).forEach(function (key) {
          var L = byKS[key].map(function (o) { return { o: o, ta: o.t + (yhit - o.y) / v }; }).sort(function (a, b) { return a.ta - b.ta; }), cl = [], cur = null;
          L.forEach(function (q) { if (cur && q.ta - cur[cur.length - 1].ta < 0.12) cur.push(q); else { cur = [q]; cl.push(cur); } });
          cl.forEach(function (cc) {
            if (cc.length < 4) return;
            var m = med(cc.map(function (q) { return q.ta; }));
            cc.forEach(function (q) { var kk = q.o.t.toFixed(4); (res[kk] = res[kk] || []).push(q.ta - m); });
          });
        });
        var fix = {}, nfix = 0;
        Object.keys(res).forEach(function (kk) { var r = res[kk]; if (r.length >= 2) { var m = med(r); if (Math.abs(m) > 0.012) { fix[kk] = m; nfix++; } } });
        if (!nfix) break;
        obs.forEach(function (o) { var kk = o.t.toFixed(4), f = fix[kk]; if (f != null) o.t -= f; });
        this.fixedFrames = (this.fixedFrames || 0) + nfix;
      }
    }).call(this);
    /* Ankunftszeiten bündeln */
    var rate = this.frames / Math.max(1, (this.tLast - this.tFirst)), notes = [], minObs = opt.minObs || (rate < 9 ? 2 : 3);
    function clusters(L) {
      var arr = L.map(function (o) { return { ta: o.t + (yhit - o.y) / v, col: o.col, t: o.t, y: o.y }; }).sort(function (a, b) { return a.ta - b.ta; }), out = [], cur = null;
      arr.forEach(function (o) {
        if (cur && o.ta - cur.first < 0.09 && o.ta - cur.last < 0.05) { cur.v.push(o.ta); cur.o.push(o); cur.last = o.ta; if (o.col) cur.cols.push(o.col); }
        else { cur = { v: [o.ta], o: [o], first: o.ta, last: o.ta, cols: o.col ? [o.col] : [] }; out.push(cur); }
      });
      return out.filter(function (q) {
        if (q.v.length < minObs) return false;
        /* echte Kanten fallen mit der Geschwindigkeit v; stehende Schrift, Funken usw. nicht */
        var ts = q.o.map(function (o) { return o.t; }), t0 = Math.min.apply(null, ts), t1 = Math.max.apply(null, ts);
        if (t1 - t0 < 0.1) return true;
        var n = q.o.length, st = 0, sy = 0, stt = 0, sty = 0;
        q.o.forEach(function (o) { st += o.t; sy += o.y; stt += o.t * o.t; sty += o.t * o.y; });
        var den = n * stt - st * st, sl = den > 0 ? (n * sty - st * sy) / den : 0;
        return Math.abs(sl - v) < v * 0.25;
      }).map(function (q) { return { t: med(q.v), n: q.v.length, cols: q.cols }; });
    }
    for (var k = 0; k < ks.length; k++) {
      var S = clusters(byKS[k * 2 + 1] || []), E = clusters(byKS[k * 2] || []);
      for (var i = 0; i < S.length; i++) {
        var s0 = S[i].t, nxt = i + 1 < S.length ? S[i + 1].t : 1e9, e0 = null;
        for (var j = 0; j < E.length; j++) if (E[j].t > s0 + 0.04 && E[j].t < nxt + 0.03) { e0 = E[j].t; break; }
        if (e0 == null) e0 = Math.min(s0 + 0.35, nxt - 0.03);
        e0 = Math.min(e0, nxt - 0.01);
        var cl = S[i].cols, rgb = null;
        if (cl.length) { rgb = [0, 0, 0]; cl.forEach(function (q) { rgb[0] += q[0]; rgb[1] += q[1]; rgb[2] += q[2]; }); rgb = rgb.map(function (x) { return x / cl.length; }); }
        notes.push({ s: s0, e: Math.max(e0, s0 + 0.05), p: ks[k].m, rgb: rgb, x: ks[k].x, n: S[i].n });
      }
    }
    notes.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
    /* Weiße Schrift (Titel, Name des Kanals), die über die farbigen Blöcke läuft, ist kein Ton:
       sind die Blöcke eines Videos deutlich farbig, fallen fast farblose „Töne“ heraus. */
    function sat(q) { if (!q) return null; var mx = Math.max(q[0], q[1], q[2]), mn = Math.min(q[0], q[1], q[2]); return mx > 0 ? (mx - mn) / mx : 0; }
    var sats = notes.map(function (q) { return sat(q.rgb); }).filter(function (x) { return x != null; }).sort(function (x, y) { return x - y; });
    var satMed = sats.length ? sats[sats.length >> 1] : 0;
    if (sats.length > 40 && satMed > 0.45) { var nb0 = notes.length; var lim = Math.min(0.25, satMed * 0.4), wd = []; notes = notes.filter(function (q) { var s1 = sat(q.rgb); if (s1 != null && s1 <= lim) { wd.push([+q.s.toFixed(2), q.p, +s1.toFixed(2)]); return false; } return true; }); this.whiteDropped = wd; }
    /* Artefakte: kurze Splitter neben einem Nachbarton, der gleichzeitig beginnt */
    var expObs = (c.y1 - c.y0) / v * (this.frames / Math.max(1, (this.tLast - this.tFirst))), drop = [];
    notes.forEach(function (n, i) {
      var dn = n.e - n.s;
      if (n.n < Math.max(3, expObs * 0.2) && dn < 0.12) { drop.push(i); return; }
      for (var j = Math.max(0, i - 12); j < Math.min(notes.length, i + 12); j++) {
        var m = notes[j]; if (j === i || Math.abs(m.p - n.p) !== 1) continue;
        if (Math.abs(m.s - n.s) < 0.05 && dn < 0.13 && (m.e - m.s) > 1.6 * dn) { drop.push(i); return; }
      }
    });
    notes = notes.filter(function (n, i) { return drop.indexOf(i) < 0; });
    this.dropped = drop.length;
    this.assignHands(notes);
    return { notes: notes, v: v, cal: c, frames: this.frames, grid: this.grid };
  };
  /* Hände zuordnen: echte Hände im Video, sonst Blockfarben, sonst später per Logik */
  Extractor.prototype.assignHands = function (notes) {
    /* Lücken werden am Ende nachgelesen: deren Bilder kommen zeitlich ungeordnet dazu */
    this.hands.sort(function (p, q) { return p.t - q.t; });
    var c = this.c, H = this.hands, ww = c.ww;
    var with2 = H.filter(function (h) { return h.b.length >= 2 || (h.b.length === 1 && h.b[0][1] - h.b[0][0] > ww * 2); }).length;
    var mode = 'none';
    if (H.length && with2 / H.length > 0.4) mode = 'video';
    if (mode === 'video') {
      /* Spur beider Handmitten über die Zeit */
      var track = [], lastL = null, lastR = null;
      H.forEach(function (h) {
        var b = h.b.slice(0, 2).sort(function (p, q) { return p[0] - q[0]; }), Lc = null, Rc = null, Lr = null, Rr = null;
        if (b.length === 2 && b[1][2] > b[0][2] * 0.15 && b[0][2] > b[1][2] * 0.15) { Lr = b[0]; Rr = b[1]; }
        else if (b.length >= 1) {
          var one = h.b[0], cx = (one[0] + one[1]) / 2;
          if (lastL != null && lastR != null) { if (Math.abs(cx - lastL) < Math.abs(cx - lastR)) Lr = one; else Rr = one; }
        }
        if (Lr) Lc = (Lr[0] + Lr[1]) / 2; if (Rr) Rc = (Rr[0] + Rr[1]) / 2;
        if (Lc != null) lastL = Lc; if (Rc != null) lastR = Rc;
        track.push({ t: h.t, L: Lr, R: Rr, Lc: lastL, Rc: lastR });
      });
      var ti = 0;
      notes.forEach(function (n) {
        while (ti + 1 < track.length && track[ti + 1].t <= n.s + 0.05) ti++;
        var sc = { L: 0, R: 0 };
        for (var q = Math.max(0, ti - 3); q <= Math.min(track.length - 1, ti + 3); q++) {
          var T = track[q], wgt = 1 / (1 + Math.abs(T.t - n.s) * 4);
          ['L', 'R'].forEach(function (hk) {
            var r = T[hk], cc = T[hk + 'c'];
            if (r && n.x >= r[0] - ww * 0.6 && n.x <= r[1] + ww * 0.6) sc[hk] += 2 * wgt;
            if (cc != null) sc[hk] += wgt * Math.max(0, 1 - Math.abs(n.x - cc) / (ww * 7));
          });
        }
        if (Math.abs(sc.L - sc.R) > 0.15) n.h = sc.L > sc.R ? 'L' : 'R';
      });
      this.handMode = 'video';
      return;
    }
    /* Farben: zwei deutlich verschiedene Farbtöne → zwei Hände.
       13.12.: Abstand der beiden Farbgruppen wurde verkehrt herum gespeichert (180 minus Abstand). Dadurch galt ein einfarbiges Video
       als zweifarbig und die Hände wurden zufällig nach Farbrauschen geteilt (Test einfarbig: 50 bis 74 % richtig). Jetzt zählt der echte
       Abstand, die Gruppen müssen in sich eng sein, und eine Hand darf auch nur wenige Töne haben (Läufe rechts, wenige Bässe links). */
    var hs = notes.filter(function (n) { return n.rgb; }).map(function (n) { return hueOf(n.rgb); }).filter(function (h) { return h >= 0; });
    if (hs.length > 20) {
      var bestSplit = null, minG = Math.max(5, hs.length * 0.05);
      for (var a = 0; a < 360; a += 10) {
        var g1 = [], g2 = [];
        hs.forEach(function (h) { var dd = ((h - a) % 360 + 360) % 360; (dd < 180 ? g1 : g2).push(h); });
        if (g1.length < minG || g2.length < minG) continue;
        var m1 = circMean(g1), m2 = circMean(g2), sep = hueDist(m1, m2);
        var spread = med(hs.map(function (h) { return Math.min(hueDist(h, m1), hueDist(h, m2)); }));
        if (spread > sep * 0.25) continue;
        if (!bestSplit || sep > bestSplit.sep) bestSplit = { a: a, m1: m1, m2: m2, sep: sep };
      }
      if (bestSplit && bestSplit.sep > 35) {
        var p1 = [], p2 = [];
        notes.forEach(function (n) { if (!n.rgb) return; var h = hueOf(n.rgb); (hueDist(h, bestSplit.m1) < hueDist(h, bestSplit.m2) ? p1 : p2).push(n.p); });
        var lowIs1 = (p1.reduce(function (s, x) { return s + x; }, 0) / Math.max(1, p1.length)) < (p2.reduce(function (s, x) { return s + x; }, 0) / Math.max(1, p2.length));
        notes.forEach(function (n) { if (!n.rgb) return; var h = hueOf(n.rgb), is1 = hueDist(h, bestSplit.m1) < hueDist(h, bestSplit.m2); n.h = (is1 === lowIs1) ? 'L' : 'R'; });
        this.handMode = 'color'; return;
      }
    }
    this.handMode = 'none';
  };
  /* 13.12.: Hände aus dem Video für Töne aus der Tonerkennung (gefilmtes Klavier ohne fallende Blöcke, z. B. Tutorial-Aufnahmen von oben).
     Die Tastatur ist vermessen, die Hände werden in jedem Bild gesucht; nur die Oktave der Tastatur ist bei einem Ausschnitt unsicher.
     Darum die Verschiebung wählen, bei der die meisten Töne unter einer gefundenen Hand liegen. Gibt null zurück, wenn das Video keine
     zwei Hände zeigt oder die Lage nicht eindeutig ist; dann bleibt es bei der Zuordnung nach Logik. */
  Extractor.prototype.handsForNotes = function (notes) {
    this.hands.sort(function (p, q) { return p.t - q.t; });
    var c = this.c, H = this.hands, ww = c.ww, ks = this.keysFinal || c.keys, X = {};
    if (!H || H.length < 20 || !notes || notes.length < 10) return null;
    ks.forEach(function (k) { X[k.m] = k.x; });
    var ti, best = null, second = null, offs = [-36, -24, -12, 0, 12, 24, 36];
    var srt = notes.slice().sort(function (a, b) { return a.s - b.s; });
    function covered(n, o) {
      var x = X[n.p + o]; if (x == null) return -1;
      while (ti + 1 < H.length && H[ti + 1].t <= n.s) ti++;
      var hb = H[ti].b; if (Math.abs(H[ti].t - n.s) > 0.4) return -1;
      for (var q = 0; q < hb.length; q++) if (x >= hb[q][0] - ww * 0.6 && x <= hb[q][1] + ww * 0.6) return 1;
      return 0;
    }
    offs.forEach(function (o) {
      var hit = 0, vis = 0; ti = 0;
      srt.forEach(function (n) { var r = covered(n, o); if (r >= 0) { vis++; hit += r; } });
      var sc = { o: o, hit: hit, vis: vis, f: vis ? hit / vis : 0 };
      if (vis < notes.length * 0.5) return;
      if (!best || sc.hit > best.hit) { second = best; best = sc; } else if (!second || sc.hit > second.hit) second = sc;
    });
    if (!best || best.f < 0.5 || (second && second.hit > best.hit * 0.85)) return { mode: 'none', why: 'Lage unklar', best: best, second: second };
    var tmp = srt.map(function (n) { return { s: n.s, e: n.e, p: n.p, x: X[n.p + best.o], ref: n }; }).filter(function (q) { return q.x != null; });
    this.assignHands(tmp);
    if (this.handMode !== 'video') return { mode: this.handMode, o: best.o };
    var cnt = 0; tmp.forEach(function (q) { if (q.h) { q.ref.h = q.h; cnt++; } });
    return { mode: 'video', o: best.o, f: best.f, n: cnt };
  };
  function hueOf(c) {
    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (d < 0.08) return -1; var h;
    if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
    return (h * 60 + 360) % 360;
  }
  function hueDist(a, b) { var d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
  function circMean(a) { var s = 0, c = 0; a.forEach(function (h) { s += Math.sin(h * Math.PI / 180); c += Math.cos(h * Math.PI / 180); }); return (Math.atan2(s, c) * 180 / Math.PI + 360) % 360; }

  /* ---------- Ton als Prüfstein: Zeitversatz und Oktave aus der Tonspur ---------- */
  function onsetEnv(x, sr) {
    var N = 1024, hop = 256, nf = Math.floor((x.length - N) / hop), win = new Float32Array(N), prev = new Float32Array(N / 2), env = new Float32Array(Math.max(0, nf));
    for (var i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
    var re = new Float32Array(N), im = new Float32Array(N);
    for (var f = 0; f < nf; f++) {
      for (i = 0; i < N; i++) { re[i] = x[f * hop + i] * win[i]; im[i] = 0; }
      fft(re, im);
      var s = 0;
      for (i = 1; i < N / 2; i++) { var m = Math.log(1 + 100 * Math.sqrt(re[i] * re[i] + im[i] * im[i])), dd = m - prev[i]; if (dd > 0) s += dd; prev[i] = m; }
      env[f] = s;
    }
    /* gleitenden Mittelwert abziehen */
    var out = new Float32Array(nf), acc = 0, Wn = 30, q = [];
    for (f = 0; f < nf; f++) { acc += env[f]; q.push(env[f]); if (q.length > Wn) acc -= q.shift(); out[f] = Math.max(0, env[f] - acc / q.length); }
    return { env: out, fr: sr / hop, t0: N / 2 / sr };
  }
  function fft(re, im) {
    var n = re.length, i, j = 0, k, t;
    for (i = 1; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (var len = 2; len <= n; len <<= 1) {
      var ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang);
      for (i = 0; i < n; i += len) {
        var cr = 1, ci = 0;
        for (k = 0; k < len / 2; k++) {
          var ar = re[i + k + len / 2] * cr - im[i + k + len / 2] * ci, ai = re[i + k + len / 2] * ci + im[i + k + len / 2] * cr;
          re[i + k + len / 2] = re[i + k] - ar; im[i + k + len / 2] = im[i + k] - ai; re[i + k] += ar; im[i + k] += ai;
          t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
  }
  /* 13.12.: Anschläge je Tonhöhe. Für jedes Zeitfenster (512 Proben, 23 ms) und jede der 88 Tasten: wie stark steigt die Energie im Band
     dieser Taste gegenüber dem Fenster davor. Damit prüft der Abgleich nicht nur „hier ist ein Anschlag“, sondern „hier beginnt
     genau dieser Ton“. Bei gleichmäßigem Rhythmus (Läufe, Begleitmuster) passt sonst auch ein um einen Ton verschobener Versatz. */
  function pitchFlux(x, sr) {
    var N = 2048, hop = 512, nf = Math.max(0, Math.floor((x.length - N) / hop)), win = new Float32Array(N), i, f, k;
    for (i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
    /* Band je Taste: Bins zwischen den Halbtonmitten, unter etwa 60 Hz zu grob, dort Band der Oktave darüber mitnehmen */
    var lo = new Int16Array(88), hi = new Int16Array(88);
    for (k = 0; k < 88; k++) { var fm = 440 * Math.pow(2, (k + 21 - 69) / 12); lo[k] = Math.max(1, Math.floor(fm * Math.pow(2, -0.5 / 12) * N / sr)); hi[k] = Math.max(lo[k], Math.min(N / 2 - 1, Math.ceil(fm * Math.pow(2, 0.5 / 12) * N / sr))); }
    var re = new Float32Array(N), im = new Float32Array(N), prev = new Float32Array(88), cur = new Float32Array(88), out = new Float32Array(nf * 88);
    for (f = 0; f < nf; f++) {
      for (i = 0; i < N; i++) { re[i] = x[f * hop + i] * win[i]; im[i] = 0; }
      fft(re, im);
      for (k = 0; k < 88; k++) { var m = 0; for (i = lo[k]; i <= hi[k]; i++) { var v = re[i] * re[i] + im[i] * im[i]; if (v > m) m = v; } cur[k] = Math.log(1 + 100 * Math.sqrt(m)); }
      for (k = 0; k < 88; k++) { var dd = cur[k] - prev[k]; out[f * 88 + k] = dd > 0 ? dd : 0; prev[k] = cur[k]; }
    }
    return { F: out, n: nf, fr: sr / hop, t0: N / 2 / sr };
  }
  /* Zeitversatz der Notenanfänge gegen die Anschläge in der Tonspur: global und abschnittsweise */
  function alignAudio(notes, x, sr) {
    var O = onsetEnv(x, sr), env = O.env, fr = O.fr, ons = [], last = -1;
    notes.forEach(function (n) { if (n.s - last > 0.03) { ons.push(n.s); last = n.s; } });
    if (ons.length < 10) return { d: 0, conf: 0, curve: null };
    var PF = pitchFlux(x, sr), srt = notes.slice().sort(function (a, b) { return a.s - b.s; });
    /* Tonhöhen-Treffer: Energieanstieg im Band des Tons (und eine Oktave darüber und darunter, falls die Oktave noch nicht stimmt) */
    function pscore(t0, t1, d) {
      var s = 0, F = PF.F, nf = PF.n;
      for (var i = 0; i < srt.length; i++) {
        var n = srt[i]; if (n.s < t0) continue; if (n.s >= t1) break;
        var fi = Math.round((n.s + d - PF.t0) * PF.fr), k = n.p - 21, m = 0;
        if (fi < 1 || fi >= nf - 1) continue;
        for (var q = fi - 1; q <= fi + 1; q++) for (var o = -12; o <= 12; o += 12) { var kk = k + o; if (kk >= 0 && kk < 88) { var v = F[q * 88 + kk]; if (v > m) m = v; } }
        s += m;
      }
      return s;
    }
    function escore(list, d) { var s = 0; for (var i = 0; i < list.length; i++) { var fi = Math.round((list[i] + d - O.t0) * fr); if (fi < 1 || fi >= env.length - 1) continue; s += Math.max(env[fi - 1], env[fi], env[fi + 1]); } return s; }
    /* beides zusammen: Anschlag überhaupt (Hüllkurve) mal Anschlag genau dieses Tons */
    function bestD(list, lo, hi) {
      var t0 = list[0] - 1e-6, t1 = list[list.length - 1] + 1e-6, D = [], E = [], P = [];
      for (var d = lo; d <= hi + 1e-9; d += 0.005) { D.push(d); E.push(escore(list, d)); P.push(pscore(t0, t1, d)); }
      var mE = Math.max(1e-9, med(E)), mP = Math.max(1e-9, med(P)), b = null, all = [];
      for (var i = 0; i < D.length; i++) { var sc = (E[i] / mE) * (P[i] / mP); all.push(sc); if (!b || sc > b.s) b = { d: D[i], s: sc }; }
      b.conf = b.s / Math.max(1e-9, med(all)); b.all = all; b.D = D; return b;
    }
    var g = bestD(ons, -0.6, 0.6);
    /* Bild und Ton kommen aus derselben Datei und laufen fast immer gleich: nahe null gewinnt bei Gleichstand */
    var i0 = -1; g.D.forEach(function (d, i) { if (Math.abs(d) <= 0.04 + 1e-9 && (i0 < 0 || g.all[i] > g.all[i0])) i0 = i; });
    if (i0 >= 0 && g.all[i0] >= 0.85 * g.s) g = { d: g.D[i0], s: g.all[i0], conf: g.all[i0] / Math.max(1e-9, med(g.all)) };
    /* Abschnitte von 8 s: kleine Korrekturen um den globalen Wert (z. B. Kamerafahrt am Anfang).
       Nur übernehmen, wenn der Abschnitt mit dem eigenen Wert klar besser passt als mit dem globalen (sonst rutschen
       schnelle gleichmäßige Läufe um einen ganzen Ton nach vorn). */
    var T = ons[ons.length - 1], pts = [];
    for (var w0 = 0; w0 < T; w0 += 2) {
      var sub = ons.filter(function (t) { return t >= w0 && t < w0 + 8; });
      if (sub.length < 8) continue;
      var b = bestD(sub, g.d - 0.2, g.d + 0.2), sg = bestD(sub, g.d - 0.012, g.d + 0.012);
      if (b.conf > 1.6) pts.push({ t: w0 + 4, d: b.s > 1.25 * sg.s ? b.d : sg.d });
    }
    /* glätten (Median über 3) */
    var sm = pts.map(function (p, i) { var a = pts.slice(Math.max(0, i - 1), i + 2).map(function (q) { return q.d; }); return { t: p.t, d: med(a) }; });
    function curve(t) {
      if (!sm.length) return g.d;
      if (t <= sm[0].t) return sm[0].d;
      for (var i = 1; i < sm.length; i++) if (t <= sm[i].t) { var f = (t - sm[i - 1].t) / (sm[i].t - sm[i - 1].t); return sm[i - 1].d + f * (sm[i].d - sm[i - 1].d); }
      return sm[sm.length - 1].d;
    }
    var th = pct(Array.prototype.slice.call(env), 0.9), hit = 0;
    ons.forEach(function (t) { var dd = curve(t), a = Math.round((t + dd - O.t0 - 0.04) * fr), b = Math.round((t + dd - O.t0 + 0.04) * fr), m = 0; for (var q = Math.max(0, a); q <= Math.min(env.length - 1, b); q++) if (env[q] > m) m = env[q]; if (m > th) hit++; });
    return { d: Math.round(g.d * 1000) / 1000, conf: g.conf, hit: hit / ons.length, curve: curve, pts: sm.length, O: O, th85: pct(Array.prototype.slice.call(env), 0.85) };
  }
  /* Versatz auf alle Noten anwenden, danach jeden Anschlag auf die nächste deutliche Anschlagsspitze ziehen */
  function applyAlign(notes, al) {
    if (!al || !(al.conf > 2)) return;
    notes.forEach(function (n) { var d = al.curve ? al.curve(n.s) : al.d; n.s += d; n.e += d; });
    var O = al.O; if (!O) return;
    var env = O.env, fr = O.fr, th = al.th85, snapped = 0;
    var groups = [], cur = null;
    notes.slice().sort(function (a, b) { return a.s - b.s; }).forEach(function (n) { if (cur && n.s - cur.t < 0.025) cur.n.push(n); else { cur = { t: n.s, n: [n] }; groups.push(cur); } });
    groups.forEach(function (g) {
      var f0 = (g.t - O.t0) * fr, best = null;
      for (var f = Math.max(1, Math.floor(f0 - 0.06 * fr)); f <= Math.min(env.length - 2, Math.ceil(f0 + 0.06 * fr)); f++) {
        if (env[f] > th && env[f] >= env[f - 1] && env[f] >= env[f + 1]) { var dist = Math.abs(f - f0); if (!best || dist < best.dist) best = { f: f, dist: dist }; }
      }
      if (best) { var dt = best.f / fr + O.t0 - g.t; if (Math.abs(dt) > 0.006) { g.n.forEach(function (n) { n.s += dt; n.e += dt; }); snapped++; } }
    });
    al.snapped = snapped;
  }
  /* Tonhöhen-Check: passt die Oktave / der Halbton zur Tonspur?
     13.12.: neu. Vorher wurde jeder Ton mit der Summe seiner Obertöne gegen die Summe der „halben“ Obertöne verglichen; in Akkorden
     liegt dort die Quinte eines Nachbartons, der Check schob richtige Noten eine Oktave nach unten (Test: Akkorde, weite Sprünge),
     und eine falsch erkannte Oktave (Ausschnitt-Tastatur im Hochformat) blieb oft falsch.
     Jetzt je Ton und Verschiebung: Ist der Grundton da (a) und die Oktave darunter leer (b)? Richtig ist nur die Verschiebung, bei der
     beides stimmt: eine Oktave zu tief hat keinen Grundton, eine Oktave zu hoch hat Energie darunter. Töne, deren Grundton oder
     Unteroktave ein anderer gleichzeitig klingender Ton füllt, zählen nicht.
     opt.full: die ganze 88er-Tastatur ist im Bild, dann steht die Oktave fest und es wird nichts verschoben. */
  function pitchCheck(notes, x, sr, opt) {
    opt = opt || {};
    var shifts = [-24, -12, -1, 0, 1, 12, 24], score = {}, cnt = {};
    shifts.forEach(function (s) { score[s] = 0; cnt[s] = 0; });
    if (opt.full) return { shift: 0, score: score, used: 0, full: true };
    var N = 8192, re = new Float32Array(N), im = new Float32Array(N), win = new Float32Array(N), nb = N / 2, i, used = 0;
    for (i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
    var srt = notes.slice().sort(function (a, b) { return a.s - b.s; });
    var step = Math.max(1, Math.floor(srt.length / 200)), mag = new Float32Array(nb);
    function E(f) {
      var b = f * N / sr, w = Math.max(1.2, b * 0.012), b0 = Math.max(1, Math.floor(b - w)), b1 = Math.min(nb - 1, Math.ceil(b + w)), m = 0;
      if (b1 < b0) return 1e-9;
      for (var k = b0; k <= b1; k++) if (mag[k] > m) m = mag[k];
      return m;
    }
    var lastSt = -1;
    for (var q = 0; q < srt.length; q += step) {
      var n = srt[q], t = n.s + 0.03, st = Math.round(t * sr);
      if (st < 0 || st + N >= x.length) continue;
      /* andere Töne, die gerade klingen und Grundton oder Unteroktave füllen könnten */
      var bad = srt.some(function (m) { if (m === n || m.s > t + 0.1 || m.e < t) return false; var d = n.p - m.p; return d === 12 || d === 24 || d === 31 || d === 36 || d === 19 || d === 0; });
      if (bad) continue;
      if (st !== lastSt) {
        for (i = 0; i < N; i++) { re[i] = x[st + i] * win[i]; im[i] = 0; }
        fft(re, im);
        for (i = 0; i < nb; i++) mag[i] = Math.sqrt(re[i] * re[i] + im[i] * im[i]);
        lastSt = st;
      }
      shifts.forEach(function (s) {
        var f0 = 440 * Math.pow(2, (n.p + s - 69) / 12);
        if (f0 < 30 || f0 > 4500) return;
        var a = Math.log(1e-9 + E(f0)), b = Math.log(1e-9 + E(f0 / 2));
        score[s] += Math.max(-4, Math.min(4, a - b)); cnt[s]++;
      });
      used++;
    }
    shifts.forEach(function (s) { score[s] = cnt[s] ? score[s] / cnt[s] : -9; });
    var best = 0;
    if (used >= 8) shifts.forEach(function (s) { var need = Math.abs(s) === 1 ? 1.0 : 0.6; if (score[s] > score[best] + need && cnt[s] >= used * 0.6) best = s; });
    return { shift: best, score: score, used: used };
  }

  var API = { pitchFlux: pitchFlux, calibrate: calibrate, Extractor: Extractor, alignAudio: alignAudio, applyAlign: applyAlign, pitchCheck: pitchCheck, onsetEnv: onsetEnv, isB: isB };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.KTVideo = API;
})(typeof window !== 'undefined' ? window : this);
