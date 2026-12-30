/* Klavier Trainer: Lernvideo aufnehmen. Bild der Ansicht plus eigener Klavierton (nie der Ton des Originalvideos).
   Nur für Stücke, die dir gehören oder gemeinfrei sind. Ton: Salamander Grand Piano, CC BY 3.0 (Namensnennung steht im Video). */
(function () {
'use strict';
var $ = function (id) { return document.getElementById(id); };
/* Namen, die auf geschützte Stücke oder fremde Bearbeitungen hindeuten: keine Aufnahme */
var BLOCK = /c418|aria math|minecraft|gabriel|nintendo|zelda|disney|ghibli|zimmer|yiruma|pokemon|mario|undertale|beanie|chezile|ed sheeran|taylor swift|coldplay|beatles|queen\b/i;
var X = { fmt: 'land', busy: false, blob: null, url: null, ext: 'webm', piano: null, actx: null, len: '15', hook: '', raet: false, marke: true };
/* 30.12. (Paket Clip): kurze Ausschnitte, Hook-Zeile und Bild ohne verdeckte Zonen. Standard aus: S.set.clip30 = true, für einen Aufruf ?clip30=1 (an) oder 0 (aus) */
var CLIP_Q = (/[?&]clip30=([01])/.exec(location.search) || [])[1];
/* 30.12. nah30 (ktnah.js) nur zusammen mit clip30: Bild beginnt nah auf der ersten Hand, Bühne reicht weiter nach unten, Name und Klangangabe stehen dafür oben */
function nahAn() { return clipAn() && !!window.KTNah; }   /* Clips im Hochformat immer nah: sonst liegt die Melodie unter den Knöpfen von TikTok (Prüfer 30.12.) */
function clipAn() { return CLIP_Q ? CLIP_Q === '1' : !!(C() && C().S.set.clip30 === true); }
var VOR = 0.25, AUSKLANG = 0.65;   /* Sekunden im Video: vor dem ersten Ton (Noten fallen schon) und nach dem Ende eines Clips */
function C() { return window.KTCore; }
function pickMime() {
  var L = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1.640028,opus', 'video/mp4;codecs=avc1,opus', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  for (var i = 0; i < L.length; i++) if (window.MediaRecorder && MediaRecorder.isTypeSupported(L[i])) return L[i];
  return '';
}
function isNative() { return !!(window.KTNative && window.KTNative.shareFile); }
function isMobile() { try { return isNative() || (window.matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 700); } catch (e) { return false; } }
var LOCK = null;
function awake(on) {
  try { if (window.KTNative && KTNative.keepAwake) KTNative.keepAwake(!!on); } catch (e) {}
  try {
    if (on && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { LOCK = l; }, function () {});
    else if (!on && LOCK) { LOCK.release(); LOCK = null; }
  } catch (e) {}
}
function fmtT(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
var ENDUNG = /\.(mp4|m4v|mov|webm|mkv|3gp|mp3|m4a|aac|wav|ogg|oga|opus|flac|midi?|kar|rmi)$/i;   /* nur echte Dateiendungen: „Walzer Op.64“ bleibt ganz */
function safeName(s) { return (s || 'Klavier-Lernvideo').replace(ENDUNG, '').replace(/[^A-Za-z0-9ÄÖÜäöüß .-]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60) || 'Klavier-Lernvideo'; }
function shownName() { return (C().songName() || '').trim(); }
function allNames() { var S = C().S; return [S.name, S.preset && S.preset.name, shownName()].filter(Boolean).join(' | '); }
function title() { return safeName(shownName() || C().S.name); }
function fileName() { return title() + (X.priv ? ' privat' : '') + '.' + X.ext; }
/* 30.12.: Titel im Bild ohne Dateiendung. Nur bei „Komponist: Titel“ steht der Name darunter und eine Verzeichnisnummer fällt weg; eigene Namen bleiben, wie sie sind */
function bildTitel() {
  var n = (shownName() || C().S.name || '').replace(ENDUNG, '').replace(/\s+/g, ' ').trim(), m = /^([^:\d]{2,40}):\s*(.+)$/.exec(n);
  var t = m ? m[2].replace(/\s*\(?\b(WoO|BWV|KV|Hob\.?)\s*\d[\w./ -]*\)?\s*$/i, '').trim() : n;
  return { t: t || n || (window.KTt || String)('Klavier-Lernvideo'), von: m ? m[1] : '' };
}
function descText() { var T = window.KTt || String; return (shownName() || title()) + '\n' + T('Lernvideo mit fallenden Noten, erstellt mit dem Klavier Trainer.') + '\n' + T(window.KTPiano.CREDIT) + '\n' + T('Noten: gemeinfrei oder eigenes Stück.'); }

function refresh() {
  var S = C().S, name = allNames(), blocked = BLOCK.test(name), ok = $('xok').checked, has = S.notes && S.notes.length > 20 && !S.demo;
  var d = $('xwarn');
  if (!has) d.textContent = 'Erst ein Video wählen, aus dem die Noten gelesen sind.';
  else if (blocked) d.textContent = 'Geschütztes Stück („' + (shownName() || name).slice(0, 40) + '“): wird als private Aufnahme gespeichert. Zum Üben und für Freunde ok, aber nicht hochladen.';
  else if (!ok) d.textContent = 'Ohne Haken: private Aufnahme, nur für dich.';
  else d.textContent = '';
  d.style.color = blocked ? '' : '#ACA5CC';
  $('xgo').disabled = !has || X.busy;
  $('xgo').textContent = (blocked || !ok) ? 'Privat aufnehmen' : 'Aufnahme starten';
  var tip = (X.fmt === 'land' && window.innerHeight > window.innerWidth) ? 'Für Querformat das Handy quer halten, sonst wird das Bild unscharf. ' : '';
  /* 14.12.: kürzer, der Satz zum Ton stand fast gleich auch im Haken-Text */
  if (clipAn() && has) clipUI();
  var cp = has && clipAn() ? ausschnitt() : null;
  if (cp) $('xinfo').textContent = tip + 'Nimmt ' + Math.round(cp.dauer) + ' Sekunden auf, ab ' + fmtT(cp.a) + (S.speed && S.speed !== 1 ? ', im eingestellten Tempo von ' + Math.round(S.speed * 100) + ' %. ' : '. ') + (isMobile() ? 'Bildschirm dabei anlassen.' : 'Im Vollbild (F11) am schärfsten.');
  else $('xinfo').textContent = tip + 'Spielt das Stück einmal ganz durch' + (S.speed && S.speed !== 1 ? ', im eingestellten Tempo von ' + Math.round(S.speed * 100) + ' %. ' : '. ') + (isMobile() ? 'Bildschirm dabei anlassen.' : 'Im Vollbild (F11) am schärfsten.');
}
function setFmt(f) { X.fmt = f; Array.prototype.forEach.call(document.querySelectorAll('#xfmt button'), function (o) { o.classList.toggle('on', o.dataset.f === f); }); preview(); }
/* ===== 30.12. Clips: welcher Ausschnitt ===== */
/* Anfang und Ende liegen da, wo die Musik Luft holt (langer Ton oder Pause davor), sonst auf einem Schlag. Liefert Zeiten im Stück:
   a erster Ton, e Ende der Musik, halt ab hier steht das Bild (vor dem nächsten Ton, der nicht mehr klingt), dauer Sekunden im Video. null: ganzes Stück */
function ausschnitt() {
  var K = C(), S = K.S, sp = K.v.playbackRate || 1; if (!clipAn() || X.len === 'ganz' || !S.notes || !S.notes.length) return null;
  var N = S.notes.slice().sort(function (p, q) { return p.s - q.s; }), on = [], i;
  N.forEach(function (n) { if (!on.length || n.s - on[on.length - 1] > 0.04) on.push(n.s); });
  var bis = function (k) { var e = 0; for (var j = 0; j < N.length && (k >= on.length || N[j].s < on[k] - 0.001); j++) e = Math.max(e, N[j].e); return e; };
  var ab = X.len === 'ab' && S.A != null && S.B != null && S.B > S.A, ka = 0, ke = on.length, grenze = 1e9;
  if (ab) {
    while (ka < on.length - 1 && on[ka] < S.A - 0.1) ka++;
    for (ke = ka + 1; ke < on.length && on[ke] < S.B - 0.06;) ke++;
    grenze = S.B;
  } else {
    var d = on.slice(1).map(function (x, j) { return x - on[j]; }).sort(function (p, q) { return p - q; }), med = d.length ? Math.max(0.08, d[d.length >> 1]) : 0.5;
    var g = window.__kt && __kt.beatGrid ? __kt.beatGrid() : null, schlag = function (t) { if (!g) return 0; var r = (((t - g.ph) % g.p) + g.p) % g.p; return Math.min(r, g.p - r) < 0.06 ? 1 : 0; };
    var luft = function (k) { return k <= 0 || k >= on.length ? 3 : Math.min(3, (on[k] - on[k - 1]) / med); };
    var musik = ((+X.len || 15) - VOR - AUSKLANG - 0.15) * sp, pos = X.pos == null ? K.T() : X.pos, ende = bis(on.length), best = -1e9, w;
    if (ende - pos < musik * 0.9) pos = Math.max(on[0], ende - musik + 0.4 * sp);   /* kurz vor Schluss: die letzten Sekunden, nicht wieder der Anfang */
    if (pos > on[0] + 0.5 && pos < ende - Math.min(4, musik / 2)) for (i = 0; i < on.length; i++) {
      if (Math.abs(on[i] - pos) > 2.5) continue;
      w = luft(i) + 0.6 * schlag(on[i]) - 0.45 * Math.abs(on[i] - pos); if (w > best) { best = w; ka = i; }
    }
    if (best < -1e8 && pos > on[0] + 0.5 && pos < ende - Math.min(4, musik / 2)) while (ka < on.length - 1 && on[ka] < pos) ka++;   /* lange Pause um die Stelle: ab dem nächsten Ton */
    grenze = on[ka] + musik; best = -1e9; ke = -1;
    for (i = ka + 1; i <= on.length; i++) {
      var ee = Math.min(i < on.length ? on[i] : 1e9, bis(i)); if (on[i - 1] > grenze - 0.3) break;
      if (ee > grenze + 0.02 && i < on.length || ee - on[ka] < musik * 0.86 && i < on.length) continue;
      w = 1.2 * luft(i) + 0.5 * (i < on.length ? schlag(on[i]) : 1) + (ee - on[ka]) / musik; if (w >= best) { best = w; ke = i; }
    }
    if (ke < 0) { for (ke = ka + 1; ke < on.length && on[ke] <= grenze;) ke++; }   /* sehr lange Töne: einfach bis zur Grenze, der Ausklang blendet weich aus */
  }
  var e = Math.min(ke < on.length ? on[ke] : 1e9, bis(ke), grenze);
  return { a: on[ka], e: e, halt: Math.max(on[ke - 1] + 0.05, Math.min(ke < on.length ? on[ke] - 0.03 : 1e9, e + AUSKLANG * sp)), dauer: VOR + (e - on[ka]) / sp + AUSKLANG };
}
/* Vorlagen für die ersten drei Sekunden. Die Zahl der Tasten wird gezählt, damit sie stimmt; sind es mehr als vier, steht dort eine andere Zeile */
function vorlagen() {
  var cp = ausschnitt(), N = C().S.notes.slice().sort(function (p, q) { return p.s - q.s; }), a = cp ? cp.a : (N[0] || {}).s, z = {}, n = 0, spaet = N.length && a > N[0].s + (N[N.length - 1].s - N[0].s) * 0.3;
  N.filter(function (x) { return x.s >= a - 0.02; }).slice(0, 5).forEach(function (x) { if (!z[x.p]) { z[x.p] = 1; n++; } });
  return ['Erkennst du es?', n > 1 && n < 5 ? 'Nur ' + n + ' Tasten am Anfang' : 'Kannst du das nachspielen?', spaet ? 'Kennst du auch diesen Teil?' : 'Wie lange brauchst du dafür?', spaet ? 'Schick das dem, der nur den Anfang kann' : 'Schick das jemandem, der Klavier lernt'];
}
function clipUI() {
  var S = C().S, ab = S.A != null && S.B != null && S.B > S.A, L = vorlagen(); if (X.len === 'ab' && !ab) X.len = '15';
  Array.prototype.forEach.call(document.querySelectorAll('#xlen button'), function (b) { var an = b.dataset.l === X.len; b.classList.toggle('on', an); b.setAttribute('aria-pressed', an); if (b.dataset.l === 'ab') b.setAttribute('aria-disabled', !ab); });
  Array.prototype.forEach.call(document.querySelectorAll('#xhook button'), function (b, i) {
    if (X.vl === i) X.hook = L[i];   /* anderer Ausschnitt, andere Zahl */
    if (b.textContent !== L[i]) b.textContent = L[i]; b.classList.toggle('on', X.vl === i); b.setAttribute('aria-pressed', X.vl === i);
  });
}
function clipInit() {
  if (!$('xclip')) return;
  Array.prototype.forEach.call(document.querySelectorAll('#xlen button'), function (b) { b.onclick = function () {
    if (b.getAttribute('aria-disabled') === 'true') { C().toast('Setze beim Spielen erst A und B, dann geht das hier.'); return; }
    X.len = b.dataset.l; refresh(); preview();
  }; });
  Array.prototype.forEach.call(document.querySelectorAll('#xhook button'), function (b, i) { b.onclick = function () { X.vl = X.vl === i ? null : i; X.hook = ''; X.raet = X.vl === 0; $('xhookt').value = ''; refresh(); preview(); }; });
  $('xhookt').oninput = function () { X.vl = null; X.raet = false; X.hook = this.value.replace(/\s+/g, ' ').trim(); refresh(); preview(); };
  $('xmarke').onchange = function () { X.marke = this.checked; preview(); };
}
/* 26.12. (F49): 0,47 MB hieß „1 MB“. Unter 1 MB in KB, darunter mit einer Kommastelle */
function groesse(b) { return b < 1e6 ? Math.max(1, Math.round(b / 1024)) + ' KB' : (b / 1e6).toFixed(b < 1e7 ? 1 : 0).replace('.', ',') + ' MB'; }
function openSheet() { if (!X.busy && C()) X.pos = C().T(); if ($('xclip')) $('xclip').hidden = !clipAn(); if (!X.touched && !X.busy && !X.blob) setFmt(window.innerHeight > window.innerWidth ? 'port' : 'land'); $('xsheet').style.display = 'block'; $('xsheet').classList.toggle('rec-done', !!X.blob); refresh(); preview(); }
/* 14.12. (Masterprompt Export: „Vorschau prüfen“): vor der Aufnahme ein Standbild, so wie das Video aussehen wird (Format, Titel, Bühne, Namensnennung).
   Ein einziges Bild direkt nach dem nächsten gezeichneten Bild der App (nur dann ist die 3D-Bühne lesbar), danach läuft nichts weiter mit. */
/* 30.12.: Clip im Hochformat: Für das Vorschaubild steht die Bühne kurz so wie bei der Aufnahme (Form und nahe Kamera), verdeckt vom Fenster davor. Sonst zeigte die Vorschau ein anderes Bild als das Video */
function pvBuehne(an) {
  if (!!an === !!X.pvAn) return; X.pvAn = !!an; var K = C(), S = K.S, cp = an ? ausschnitt() : null;
  S.clipCam = an ? { a: cp ? cp.a : S.notes[0].s, halt: cp ? cp.halt : 1e9 } : null; recLayout(!!an); window.dispatchEvent(new Event('resize')); K.dirty();
}
function preview() {
  var pc = $('xpv'), K = C(); if (!pc || !K || X.busy || $('xsheet').style.display !== 'block') return;
  var land = X.fmt === 'land', W = land ? 1920 : 1080, H = land ? 1080 : 1920, k = land ? 0.3 : nahAn() ? 0.34 : 0.22;   /* 15.12.: schärfer, die Vorschau ist größer */
  pc.width = Math.round(W * k); pc.height = Math.round(H * k);
  var g = pc.getContext('2d');
  var paint = function () {
    if (K.post) K.post(null);
    try { compose(g, W, H, k, land); } catch (e) {}
    /* 15.12.: unscharfer Lichtschein des Bilds füllt den Vorschaukasten (vor allem bei Hochformat) */
    try { var bc = $('xpvbg'); if (bc) { bc.width = 96; bc.height = 54; var b2 = bc.getContext('2d'), s = Math.max(96 / pc.width, 54 / pc.height); b2.drawImage(pc, (96 - pc.width * s) / 2, (54 - pc.height * s) / 2, pc.width * s, pc.height * s); } } catch (e) {}
  };
  /* Sicherung, falls kein Bild kommt: nur die eigene Vorschau abmelden, nie den Zeichenaufruf einer inzwischen gestarteten Aufnahme */
  clearTimeout(X.pvT); pvBuehne(false);
  if (nahAn() && !land && K.post && K.v.paused && K.S.notes.length) {
    pvBuehne(true); var seit = performance.now(), n = 0, ruhig = function () {   /* drei Bilder und die Kamera angekommen (0,5 s) */
      if ($('xsheet').style.display !== 'block') { clearTimeout(X.pvT); K.post(null); pvBuehne(false); return; }   /* Fenster inzwischen zu (Zurück-Taste) */
      if (++n < 3 || performance.now() - seit < 700) { K.dirty(); return; }
      clearTimeout(X.pvT); paint(); pvBuehne(false);
    };
    if (document.fonts && document.fonts.load) document.fonts.load('600 40px "Playfair"').catch(function () {});   /* ist nach den 0,7 s da */
    K.post(ruhig); K.dirty(); X.pvT = setTimeout(function () { if (!X.busy) { K.post(null); pvBuehne(false); } }, 4000); return;
  }
  var go = function () { if (X.busy) return; if (K.post) { K.post(paint); K.dirty(); X.pvT = setTimeout(function () { if (K.post && !X.busy) K.post(null); }, 1500); } else paint(); };
  if (document.fonts && document.fonts.load) document.fonts.load('600 40px "Playfair"').then(go, go); else go();   /* Titel im Video in der App-Schrift, nicht in einer Ersatzschrift */
}
/* Bild eines Videobilds zusammensetzen (für Vorschau und Aufnahme gleich): Hintergrund, Bühne mit allen Ebenen, Titel, Namensnennung */
/* uhr: { t: Sekunden seit Anfang des Videos, rest: Sekunden bis zum Ende }, ohne uhr der Anfang (Vorschau) */
function compose(g, W, H, k, land, uhr) {
  var K = C(), cv = K.cv, neu = clipAn(), F = slot(); g.save(); g.setTransform(k, 0, 0, k, 0, 0);
  var bg = g.createLinearGradient(0, 0, 0, H); var tf = grund(); bg.addColorStop(0, rgba(tf, 1, 1)); bg.addColorStop(1, rgba(tf, 0.55, 1)); g.fillStyle = bg;   /* 30.12.: Farbe des Themas statt immer violett */ g.fillRect(0, 0, W, H);
  var top = F.top, bot = F.bot, aw = W, ah = H - top - bot;
  var Ls = K.layers ? K.layers() : null, par = cv.parentNode, pr = par.getBoundingClientRect(), bx = pr.left + par.clientLeft, by = pr.top + par.clientTop, bw = par.clientWidth || pr.width, bh = par.clientHeight || pr.height;
  if (Ls && bw > 0 && bh > 0) {
    var sa = aw / bw, sb = ah / bh, s = neu && !land && Math.max(sa, sb) < Math.min(sa, sb) * 1.35 ? Math.max(sa, sb) : Math.min(sa, sb), ox = (W - bw * s) / 2, oy = top + (ah - bh * s) / 2;
    for (var li = 0; li < Ls.length; li++) {
      var el = Ls[li]; if (!el || !el.width || !el.height || el.style.display === 'none') continue;
      var r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue;
      if (el.ktA != null) g.globalAlpha = el.ktA;   /* 30.12.: Akkordnamen blenden über ihre Deckkraft ein und aus */
      g.drawImage(el, ox + (r.left - bx) * s, oy + (r.top - by) * s, r.width * s, r.height * s); g.globalAlpha = 1;
    }
  }
  if (neu) { textNeu(g, W, H, land, top, bot, uhr || { t: 0, rest: 1e9 }, tf); g.restore(); return; }
  var tt = bildTitel().t, credit = window.KTPiano ? (window.KTt || String)(window.KTPiano.CREDIT) : '';
  g.fillStyle = '#F6EFE3'; g.textBaseline = 'middle'; g.textAlign = land ? 'left' : 'center';
  g.font = '600 ' + (land ? 46 : 62) + 'px "Playfair", Georgia, serif';
  var shown = tt; while (g.measureText(shown).width > W - 96 && shown.length > 4) shown = shown.slice(0, -2); if (shown !== tt) shown += '…';
  g.fillText(shown, land ? 48 : W / 2, land ? top / 2 : top / 2 - 20);
  if (!land) { g.fillStyle = 'rgba(246,239,227,.68)'; g.font = '400 34px system-ui, sans-serif'; g.fillText('Klavier Trainer', W / 2, top / 2 + 50); }
  g.fillStyle = 'rgba(246,239,227,.68)'; g.font = '400 ' + (land ? 22 : 26) + 'px system-ui, sans-serif'; g.textAlign = 'center';
  if (land) g.fillText(credit, W / 2, H - bot / 2); else { g.fillText((window.KTt || String)('Klavierklang: Salamander Grand Piano,'), W / 2, H - bot / 2 - 18); g.fillText('Alexander Holm, CC BY 3.0', W / 2, H - bot / 2 + 18); }
  g.restore();
}
function grund() { var T = window.KTThemes, d = T && (T.THEMES[document.body.dataset.theme] || T.THEMES[T.DEFAULT]); return d ? T.rgb(d.bg) : [18, 14, 31]; }
function rgba(c, f, a) { return 'rgba(' + c.map(function (x) { return Math.round(x * f); }).join(',') + ',' + a + ')'; }
/* Text in höchstens zwei Zeilen und die Schrift so groß, dass er in die Breite passt */
function zeilen(g, txt, br, gr, min, font) {
  for (var p = gr; ; p -= 4) {
    g.font = font(p); var L = [''], w = txt.split(' ');
    w.forEach(function (x) { var l = L[L.length - 1], v2 = l ? l + ' ' + x : x; if (l && g.measureText(v2).width > br) L.push(x); else L[L.length - 1] = v2; });
    var ok = L.length < 3 && L.every(function (l) { return g.measureText(l).width <= br; });
    if (ok || p <= min) { L = L.slice(0, 2).map(function (l) { if (g.measureText(l).width <= br) return l; while (l.length > 3 && g.measureText(l + '…').width > br) l = l.slice(0, -1); return l + '…'; }); return { L: L, p: p }; }
  }
}
/* 30.12.: Hochformat füllt das ganze Bild mit der Bühne. Alle Schrift steht zwischen y 200 und 1540 und zwischen x 150 und 930, darüber, darunter und rechts liegen
   Knöpfe und Beschreibung von TikTok, Reels und Shorts. Erst die Hook-Zeile (3 s), dann der Titel, beim Rätsel erst kurz vor Schluss */
function textNeu(g, W, H, land, top, bot, u, tf) {
  var T = window.KTt || String, bt = bildTitel(), cx = W / 2, br = land ? 1100 : 780, hell = '#F6EFE3', leise = 'rgba(246,239,227,.74)', nah = !land && nahAn();
  var hook = X.hook ? Math.max(0, Math.min(1, (3.2 - u.t) / 0.3)) : 0, tit = 1 - hook; if (X.hook && X.raet) tit = Math.min(tit, Math.max(0, Math.min(1, (2.6 - u.rest) / 0.3)));
  var serif = function (p) { return '600 ' + p + 'px "Playfair", Georgia, serif'; }, y, z;
  g.textBaseline = 'middle'; g.textAlign = 'center';
  if (!land) {
    var a = g.createLinearGradient(0, 0, 0, nah ? 700 : 520); a.addColorStop(0, rgba(tf, 0.6, 0.94)); a.addColorStop(nah ? 0.8 : 0.6, rgba(tf, 0.6, nah ? 0.8 : 0.72)); a.addColorStop(1, rgba(tf, 0.6, 0)); g.fillStyle = a; g.fillRect(0, 0, W, nah ? 700 : 520);
    if (!nah) { var b = g.createLinearGradient(0, 1380, 0, H); b.addColorStop(0, rgba(tf, 0.45, 0)); b.addColorStop(0.25, rgba(tf, 0.45, 0.72)); b.addColorStop(1, rgba(tf, 0.45, 0.96)); g.fillStyle = b; g.fillRect(0, 1380, W, H - 1380); }
  }
  if (hook > 0) {
    g.save(); g.globalAlpha = hook; z = zeilen(g, X.vl == null ? X.hook : T(X.hook), br, land ? 76 : 92, 48, serif); g.fillStyle = hell; g.shadowColor = 'rgba(0,0,0,.75)'; g.shadowBlur = 18;
    y = land ? top + 78 : 308; z.L.forEach(function (l, i) { g.fillText(l, cx, y + (i - (z.L.length - 1) / 2) * z.p * 1.14); }); g.restore();
  }
  if (tit > 0) {
    g.save(); g.globalAlpha = tit; g.fillStyle = hell;
    if (land) { g.textAlign = 'left'; z = zeilen(g, bt.t, 1300, 46, 46, serif); g.fillText(z.L[0], 48, top / 2); }
    else {
      z = zeilen(g, bt.t, br, 84, 56, serif); y = bt.von ? 284 : 300; z.L.forEach(function (l, i) { g.fillText(l, cx, y + (i - (z.L.length - 1) / 2) * z.p * 1.12); });
      if (bt.von) { g.fillStyle = leise; g.font = '400 36px system-ui, sans-serif'; g.fillText(T(bt.von), cx, y + z.L.length * z.p * 0.56 + 34); }
    }
    g.restore();
  }
  g.fillStyle = leise;
  if (land) {
    g.font = '400 22px system-ui, sans-serif'; g.fillText(window.KTPiano ? T(KTPiano.CREDIT) : '', cx, H - bot / 2);
    if (X.marke) { g.textAlign = 'right'; g.font = '600 26px system-ui, sans-serif'; g.fillText('Klavier Trainer', W - 48, top / 2); }
  } else {
    var yk = nah ? 516 : 1486; if (nah) { g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 8; }
    g.font = '400 24px system-ui, sans-serif'; g.fillText(T('Klavierklang: Salamander Grand Piano,'), cx, yk); g.fillText('Alexander Holm, CC BY 3.0', cx, yk + 32);
    if (X.marke) { g.fillStyle = 'rgba(246,239,227,.86)'; g.font = '600 32px system-ui, sans-serif'; g.fillText('Klavier Trainer', cx, yk - 48); }
    g.shadowBlur = 0;
  }
}
function closeSheet() { $('xsheet').style.display = 'none'; pvBuehne(false); }

/* Während der Aufnahme füllt die Zeichenfläche das Fenster im Seitenverhältnis des Videos */
var SLOT = { land: { top: 96, bot: 56, W: 1920, H: 1080 }, port: { top: 220, bot: 150, W: 1080, H: 1920 } };
function slot() { return clipAn() && X.fmt === 'port' ? { top: 0, bot: 0, W: 1080, H: 1920 } : SLOT[X.fmt]; }   /* 30.12.: neues Hochformat, Bühne über das ganze Bild */
function recLayout(on) {
  var sw = $('stagewrap'), b = document.body;
  if (!on) { b.classList.remove('recfull'); sw.style.cssText = ''; return; }
  var f = slot(), a = f.W / (f.H - f.top - f.bot), iw = window.innerWidth, ih = window.innerHeight, bw = Math.min(iw, ih * a), bh = bw / a;
  b.classList.add('recfull');
  sw.style.cssText = 'position:fixed;z-index:20;border-radius:0;left:' + Math.round((iw - bw) / 2) + 'px;top:' + Math.round((ih - bh) / 2) + 'px;width:' + Math.round(bw) + 'px;height:' + Math.round(bh) + 'px;';
}
function ensureAudio(prog) {
  if (X.actx && X.piano && X.piano.ready) return Promise.resolve();
  var AC = window.AudioContext || window.webkitAudioContext; X.actx = new AC();
  X.dest = X.actx.createMediaStreamDestination(); X.piano = new window.KTPiano.Piano(X.actx, X.dest);
  X.piano.out.connect(X.actx.destination);
  return X.actx.resume().then(function () { return X.piano.load('piano/', prog); });
}

function start() {
  clearTimeout(X.pvT); pvBuehne(false);
  var K = C(), S = K.S, v = K.v, cv = K.cv, notes = S.notes.slice().sort(function (a, b) { return a.s - b.s; }), enden = S.ped && window.KTKlang ? KTKlang.enden(notes, 1) : null, staerke = window.KTAusdruck ? KTAusdruck.fuer(notes) : null;   /* 30.12. laut30 */
  X.priv = BLOCK.test(allNames()) || !$('xok').checked; $('xcopy').style.display = X.priv ? 'none' : '';
  var clip = X.clip = ausschnitt(), posVor = X.pos;   /* 30.12.: vor dem Laden festlegen, die Auswahl ist ab hier fest */
  if (clip) { if (enden) enden = enden.filter(function (_, i) { return notes[i].s >= clip.a - 0.03 && notes[i].s < clip.halt; }); if (staerke) staerke = staerke.filter(function (_, i) { return notes[i].s >= clip.a - 0.03 && notes[i].s < clip.halt; }); notes = notes.filter(function (n) { return n.s >= clip.a - 0.03 && n.s < clip.halt; }); }
  S.clipCam = nahAn() && X.fmt === 'port' ? { a: notes[0].s, halt: clip ? clip.halt : 1e9 } : null;   /* 30.12. nah30: eigene Kamerafahrt für den Ausschnitt */
  X.busy = true; refresh(); $('xprog').textContent = 'Klavierklang wird geladen …';
  /* 14.12.: Zurück oder Abbrechen schon beim Laden des Klavierklangs: es ist noch nichts aufgenommen, also einfach sauber beenden */
  var loadStop = false, restore = null; X.stop = function () { loadStop = true; };
  ensureAudio(function (f) { $('xprog').textContent = 'Klavierklang wird geladen … ' + Math.round(f * 100) + ' %'; }).then(function () {
    if (loadStop) { S.clipCam = null; X.stop = null; X.busy = false; refresh(); $('xprog').textContent = 'Aufnahme abgebrochen, nichts gespeichert.'; return; }
    var land = X.fmt === 'land', W = land ? 1920 : 1080, H = land ? 1080 : 1920, ec = document.createElement('canvas'); ec.width = W; ec.height = H;
    var g = ec.getContext('2d'), sp = v.playbackRate || 1;
    /* 30.12.: Die Datei begann mit rund 2 s Stille. Jetzt läuft die App 0,8 s vor, und aufgenommen wird erst kurz vor dem ersten Ton */
    var tS = Math.max(0, notes[0].s - VOR * sp), tE = clip ? clip.e : notes[notes.length - 1].e + 3, pegel = X.piano.out.gain, laut = 0.9; pegel.cancelScheduledValues(0); pegel.value = laut;
    /* 22.12.: eine eingeschaltete Schleife ließ die Aufnahme nie enden, Üben und Schritt-Modus halten das Video an: alles ruht während der Aufnahme */
    if (K.pracStop) K.pracStop();
    var oldFocus = S.focus, oldMuted = K.ton(), oldLoop = S.loopOn, oldStep = S.stepOn; S.loopOn = false; S.stepOn = false; S.stopAt = null;
    restore = function () { doneFlag = true; S.clipCam = null; clearInterval(tick); S.loopOn = oldLoop; S.stepOn = oldStep; K.setFocus(oldFocus); K.ton(oldMuted); window.removeEventListener('resize', turn); document.removeEventListener('visibilitychange', hide); v.removeEventListener('pause', hold); v.removeEventListener('playing', cont); X.actx.resume(); };
    K.setFocus('B'); K.ton(true); v.pause(); K.seekDisp(tS); closeSheet(); recLayout(true); awake(true);
    var mob = isMobile(), dur = tE - tS, strong = (navigator.hardwareConcurrency || 4) >= 8 && (navigator.deviceMemory || 8) >= 6, fps = (!mob || strong) ? 60 : 30, stream = ec.captureStream(fps);
    /* 13.12.: Die Aufnahme zeigt dieselbe 3D-Bühne wie die App (Thema, Neigung, Noten mit Oktavzahl, Hände). Bühne und Hand-Ebene rechnen nur während der Aufnahme
       in Videoauflösung (Bühnenbreite im Video durch Bühnenbreite am Bildschirm), sonst würde ein Handybild von 768 Pixeln auf 1080 hochgezogen und unscharf.
       Schwächere Handys (30 Bilder pro Sekunde) nehmen drei Viertel davon, damit es flüssig bleibt. */
    var sharp = function () { var w0 = $('stagewrap').getBoundingClientRect().width; if (K.stagePr) K.stagePr(Math.max(1, Math.min(6, W / Math.max(1, w0) * (fps === 30 ? 0.75 : 1)))); };
    var turn = function () { if (!doneFlag) { recLayout(true); sharp(); } };   /* Handy gedreht: Bühne wieder ins Fenster einpassen, das Video behält sein Format */
    sharp(); X.fps = fps; X.dest.stream.getAudioTracks().forEach(function (t) { stream.addTrack(t); });
    var mime = pickMime(), rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: fps === 30 ? 8e6 : mob ? 12e6 : (land ? 14e6 : 12e6), audioBitsPerSecond: 192000 } : {}), chunks = [];
    X.ext = /mp4/.test(mime) ? 'mp4' : 'webm';
    rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    var stopReq = false, ni = 0, base = 0, lief = false, endet = 0, bild1 = null, raf = 0, tick = 0, doneFlag = false, held = true, tryT = 0, plan = [], backT = tS, contT = 0, endT = 0, stehen = false, anlauf = 0;
    var bilder = 0, lastD = 0, minGap = 1000 / fps - 3;
    function draw(force) {
      var now = performance.now(); if (!force && now - lastD < minGap) return; lastD = now;   /* auf 120-Hz-Bildschirmen nur jedes zweite Bild, die Aufnahme hat höchstens 60 */
      if (!lief) bilder++;
      var t = lief ? (Math.min(K.T(), clip ? clip.halt : 1e9) - tS) / sp : 0, rest = (tE - tS) / sp + (clip ? AUSKLANG : 0) - t;
      if (endet) { t = (tE - tS) / sp + (now - endet) / 1000; rest = AUSKLANG - (now - endet) / 1000; }
      compose(g, W, H, 1, land, { t: t, rest: rest });
      /* Clip: das letzte Bild geht weich ins erste über, die Wiederholung auf TikTok und Shorts läuft dann ohne Sprung */
      if (clip && lief && !bild1) { bild1 = document.createElement('canvas'); bild1.width = W; bild1.height = H; bild1.getContext('2d').drawImage(ec, 0, 0); }
      if (bild1 && endet && rest < 0.45) { g.save(); g.globalAlpha = Math.max(0, Math.min(1, 1 - (rest - 0.08) / 0.37)); g.drawImage(bild1, 0, 0); g.restore(); }
    }
    function schedule(slack) {
      var K2 = C(), now = X.actx.currentTime;
      if (doneFlag) return;
      if (endet) { K.dirty(); return; }
      if (held) {
        if (stopReq) { finish(); return; }
        if (document.hidden) return;
        /* nur neu anstoßen, wenn das Video wirklich steht: sonst würde der Anlauf bei langsamem Tempo immer wieder abgebrochen */
        if (v.paused) { if (Date.now() - tryT > 900) { tryT = Date.now(); K.seekDisp(Math.max(0, backT - 0.8 * sp)); los(); } }
        else cont();
        return;
      }
      base = now - (K2.T() - tS) / sp;   /* 22.12.: Tempo eingerechnet, vorher lag der Klavierton bei 50 % bis zu 0,8 s daneben */
      plan = plan.filter(function (x) { return x.t > now; });
      /* 30.12.: nach dem Loslaufen springt die Videozeit oft noch. Weit voraus geplante Töne ziehen mit, sonst klängen sie daneben */
      var fern = plan.filter(function (x) { return x.t > now + 0.12; });
      if (fern.length && Math.abs(fern[0].b - base) > 0.035) { fern.forEach(function (x) { try { x.s.stop(0); } catch (e) {} }); ni = fern[0].i; plan = plan.filter(function (x) { return x.t <= now + 0.12; }); }
      while (ni < notes.length) {
        var n = notes[ni], at = base + (n.s - tS) / sp;
        if (at > now + 4) break;   /* 30.12.: 4 statt 1,6 s voraus, sonst fehlen Töne, wenn das Handy beim Aufnehmen länger hakt */
        if (at >= now - (slack || 0.02)) plan.push({ i: ni, t: at, b: base, s: X.piano.note(n.p, Math.max(at, now + (slack ? 0.06 : 0.01)), Math.min(base + ((enden ? enden[ni] : n.e) - tS) / sp, clip ? base + (tE - tS) / sp + 0.1 : 1e9), staerke ? staerke[ni] : n.a > 0 && n.a <= 1 ? n.a : 0.8) });
        ni++;
      }
      $('xtime').textContent = 'Aufnahme ' + fmtT((K2.T() - tS) / sp) + ' / ' + fmtT((tE - tS) / sp);
      if (clip && !stopReq && !doneFlag) { if (K2.T() >= Math.min(tE, clip.halt) - 0.3 * sp || v.ended) schluss(); return; }
      if (!doneFlag && (stopReq || K2.T() >= tE || v.ended)) finish();
    }
    /* 30.12. Ende eines Clips: die Musik blendet ab tE in gut einer halben Sekunde aus, das Bild bleibt vor dem nächsten, nicht mehr klingenden Ton stehen */
    function schluss() {
      if (doneFlag || endet || held) return;
      var t = K.T(), zu = v.ended || t >= clip.halt, da = v.ended || t >= tE;
      if (zu && !v.paused) { stehen = true; v.pause(); }
      if (da || zu) {
        endet = performance.now() + Math.max(0, (tE - t) / sp) * 1000; var ab = X.actx.currentTime + Math.max(0, (tE - t) / sp);
        pegel.setValueAtTime(laut, ab); pegel.linearRampToValueAtTime(0.0001, ab + AUSKLANG - 0.08);
        warten(); return;
      }
      clearTimeout(endT); endT = setTimeout(schluss, 8);
    }
    function warten() {
      if (doneFlag) return;
      if (!v.paused && K.T() >= clip.halt) { stehen = true; v.pause(); }
      if (performance.now() - endet >= AUSKLANG * 1000 || stopReq) { finish(true); return; }
      K.dirty(); endT = setTimeout(warten, 8);
    }
    /* 22.12.: App-Wechsel, Anruf oder Sperrbildschirm halten das Video an. Früher hing die Aufnahme danach für immer. Jetzt pausieren Bild, Ton und Aufnahme zusammen
       und laufen an derselben Stelle weiter, sobald die App wieder vorn ist. */
    /* schon vorgeplante, noch nicht erklungene Töne zurücknehmen (geplant wird 4 s voraus): sonst klingen sie nach dem Anhalten weiter */
    function unplan() { var now = X.actx.currentTime; plan.forEach(function (x) { if (x.t > now) { try { x.s.stop(0); } catch (e) {} ni = Math.min(ni, x.i); } }); plan = []; }
    function hold() {
      if (held || doneFlag || endet || stehen || v.ended || K.T() >= tE) return;
      held = true; tryT = document.hidden ? 0 : Date.now(); backT = K.T(); unplan(); X.actx.suspend(); try { if (rec.state === 'recording') rec.pause(); } catch (e) {}
      $('xtime').textContent = 'Aufnahme pausiert';
    }
    function cont() {
      if (!held || doneFlag || v.paused) return;
      if (document.hidden) { v.pause(); return; }
      if (K.T() < backT - 0.005) { clearTimeout(contT); contT = setTimeout(cont, 8); return; }   /* 0,8 s Anlauf ohne Aufnahme: das Video springt beim Weiterspielen bis zu 0,5 s vor, sonst fehlten Töne */
      /* 30.12.: beim Anlauf gehakt und den ersten Ton schon verpasst: noch nichts aufgenommen, also neu anlaufen (höchstens dreimal) */
      if (!lief && backT > 0.3 && anlauf < 3 && K.T() > notes[0].s - 0.05 * sp) { anlauf++; tryT = 0; v.pause(); return; }
      held = false; X.actx.resume(); if (!lief) { try { rec.start(1000); } catch (e) { X.fehler = 'Die Aufnahme ließ sich nicht starten. Schließe andere Apps und tippe nochmal auf „Aufnahme starten“.'; X.cancel = true; finish(); return; } lief = true; }   /* gezeichnet wird mit dem nächsten Bild der App: außerhalb davon ist die 3D-Bühne schwarz */
      try { if (rec.state === 'paused') rec.resume(); } catch (e) {} awake(true); schedule((K.T() - backT) / sp + 0.05);   /* kein Ton an der Nahtstelle geht verloren, auch wenn das Handy beim Zurückkommen kurz hakt */
    }
    /* Abspielen verweigert (nicht nur unterbrochen): ehrlich melden statt ewig „Aufnahme startet“ */
    function los() { var q = v.play(); if (q && q.catch) q.catch(function (e) { if (e && e.name === 'NotAllowedError' && !doneFlag) { X.fehler = 'Das Handy hat das Abspielen gesperrt. Tippe nochmal auf „Aufnahme starten“.'; X.cancel = !lief; stopReq = true; } }); }
    function hide() { if (document.hidden) { hold(); if (held && !v.paused) v.pause(); } else tryT = 0; }
    function finish(sofort) {
      if (doneFlag) return; doneFlag = true; clearInterval(tick); clearTimeout(contT); clearTimeout(endT); v.pause(); unplan();
      setTimeout(function () { if (rec.state !== 'inactive') rec.stop(); else rec.onstop(); }, sofort || !lief ? 0 : 900);   /* vor dem Start der Aufnahme beendet: nichts zu stoppen */
    }
    rec.onstop = function () {
      cancelAnimationFrame(raf); X.stop = null; pegel.cancelScheduledValues(0); pegel.value = laut; restore(); if (K.post) K.post(null); if (K.stagePr) K.stagePr(0); $('xstop').style.display = 'none';
      if (!chunks.length) X.cancel = true;   /* noch nichts aufgenommen: wie Abbrechen, statt ein leeres Video anzubieten */
      if (X.cancel) {
        chunks = []; recLayout(false); awake(false); X.busy = false; X.cancel = false; K.seekDisp(clip ? posVor : tS); K.dirty();
        $('xprog').textContent = X.fehler || 'Aufnahme abgebrochen, nichts gespeichert.'; $('xprog').classList.toggle('err', !!X.fehler); X.fehler = ''; openSheet();
        if (X.blob) { $('xprev').style.display = 'block'; $('xres').style.display = 'flex'; }   /* eine frühere Aufnahme bleibt speicherbar */
        return;
      }
      var blob = new Blob(chunks, { type: mime || 'video/webm' }); X.blob = blob; if (X.url) URL.revokeObjectURL(X.url); X.url = URL.createObjectURL(blob);
      recLayout(false); awake(false); X.busy = false; K.seekDisp(clip ? posVor : tS); K.dirty();
      var pv = $('xprev'); pv.src = X.url; pv.style.display = 'block'; $('xres').style.display = 'flex';
      $('xprog').classList.remove('err');
      $('xprog').textContent = (X.priv ? 'Private Aufnahme, nicht hochladen. ' : '') + (stopReq ? 'Aufnahme beendet (' + groesse(blob.size) + ').' : 'Fertig (' + groesse(blob.size) + ', ' + X.ext.toUpperCase() + ', ' + X.fps + ' Bilder pro Sekunde).') + ' Tippe auf „Speichern“, dann liegt das Video ' + (isNative() ? 'in deiner Galerie.' : 'in deinen Downloads.');
      openSheet();
    };
    $('xprev').style.display = 'none'; $('xres').style.display = 'none';
    $('xstop').style.display = 'flex'; $('xtime').textContent = 'Aufnahme startet …';
    /* 14.12. (Masterprompt Export: „Abbruch prüfen“): „Fertig“ beendet und behält, was aufgenommen ist; „Abbrechen“ verwirft die Aufnahme. */
    X.cancel = false; X.stop = function (discard) { if (discard) X.cancel = true; stopReq = true; if (!tick && !doneFlag) finish(); };   /* vor dem Start des Videos sofort beenden */
    $('xend').onclick = function () { X.stop(false); }; $('xcancel').onclick = function () { X.stop(true); };
    /* gezeichnet wird direkt nach jedem Bild der App: nur dann ist das Bild der 3D-Bühne noch lesbar (ohne Kopie im Grafikspeicher, die das Spiel bremsen würde) */
    var loop = function () { raf = requestAnimationFrame(loop); draw(); };   /* nur ältere App ohne diesen Aufruf */
    if (K.post) { K.post(draw); K.dirty(); } else loop();
    /* 30.12.: erst anspielen, wenn die Bühne in Videoauflösung wirklich steht (drei Bilder, 3D-Ebene da), spätestens nach 5 s */
    var seit = Date.now(), Sst = S.set.stage3d;
    (function bereit() {
      if (doneFlag) return; var L = K.layers ? K.layers() : [1], w = Date.now() - seit;
      if (w < 5000 && (w < 500 || bilder < 3 || Sst && !L[0]) && !document.hidden) { K.dirty(); setTimeout(bereit, 60); return; }
      tick = setInterval(function () { schedule(); }, 120); tryT = 0; schedule();
    })();
    window.addEventListener('resize', turn); document.addEventListener('visibilitychange', hide); v.addEventListener('pause', hold); v.addEventListener('playing', cont);
  }).catch(function (e) {
    X.stop = null; C().S.clipCam = null; if (restore) restore(); if (C().post) C().post(null); if (C().stagePr) C().stagePr(0); recLayout(false); awake(false); X.busy = false; $('xstop').style.display = 'none';
    /* 14.12.: Fehler mit nächster Aktion statt nur Technik */
    var m = String(e && e.message || e || ''), net = /fetch|network|laden|load/i.test(m);
    $('xprog').classList.add('err');
    $('xprog').textContent = net ? 'Der Klavierklang ließ sich nicht laden. Verbinde dich einmal mit dem Internet und tippe nochmal auf „Aufnahme starten“.' : 'Die Aufnahme ließ sich nicht starten. Schließe andere Apps und tippe nochmal auf „Aufnahme starten“. (' + m.slice(0, 80) + ')';
    openSheet();
  });
}

/* Datei an die Android-Hülle geben (Video und Sicherung). sag(text) zeigt den Stand dort, wo die Person gerade ist */
var NSAG = null;
function nativ(blob, nm, action, sag) {
  if (!isNative()) return false;
  var N = window.KTNative, mime = (blob.type || 'application/octet-stream').split(';')[0], schade = 'Das hat nicht geklappt. Versuch es nochmal.'; NSAG = sag;
  if (N.fileBegin) {   /* neue App-Hülle: in Stücken, ohne Größengrenze */
    if (!N.fileBegin(nm, mime)) { sag(schade); return true; }
    var step = 786432, pos = 0, total = blob.size, tut = action === 'save' ? 'Wird gespeichert … ' : 'Wird vorbereitet … ';
    sag(tut);
    (function next() {
      if (pos >= total) { N.fileEnd(action); return; }
      var fr = new FileReader(); fr.onerror = function () { sag(schade); };
      fr.onload = function () {
        var r = String(fr.result);
        if (!N.fileChunk(r.slice(r.indexOf('base64,') + 7))) { sag(schade); return; }
        pos += step; sag(tut + Math.min(100, Math.round(pos / total * 100)) + ' %');
        setTimeout(next, 0);
      };
      fr.readAsDataURL(blob.slice(pos, pos + step));
    })();
    return true;
  }
  /* ältere App-Hülle: alles auf einmal, nur für kleinere Dateien */
  if (blob.size > 40e6) { C().toast('Bitte die App neu installieren, dann klappt das auch bei großen Videos'); return true; }
  var fr = new FileReader(); fr.onerror = function () { sag(schade); };
  fr.onload = function () { try { var r = String(fr.result); N.shareFile(r.slice(r.indexOf('base64,') + 7), nm, mime); } catch (e) { C().toast('Teilen ging nicht'); } };
  fr.readAsDataURL(blob); return true;
}
function xsag(t) { $('xprog').textContent = t; }
function viaNative(action) { return !!X.blob && nativ(X.blob, fileName(), action, xsag); }
window.KTNativeDone = function (what, info) {
  var sag = NSAG || xsag, vid = sag === xsag;
  if (what === 'gespeichert') { sag(info === 'teilen' ? 'Wähle im Menü, wo es hin soll.' : 'Gespeichert in ' + info + (vid ? ' (in der Galerie zu finden).' : '.')); if (vid) C().toast('Video gespeichert'); }
  else if (what === 'geteilt') sag('Fertig.');
  else sag('Das hat nicht geklappt: ' + info);
};
function save() {
  if (!X.blob || viaNative('save')) return; var a = document.createElement('a'); a.href = X.url; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove();
}
function share() {
  if (!X.blob || viaNative('share')) return;
  var f = new File([X.blob], fileName(), { type: X.blob.type });
  if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share(X.priv ? { files: [f], title: title() } : { files: [f], title: title(), text: descText() }).catch(function () {});
  else { save(); C().toast('Teilen geht hier nicht, die Datei wird gespeichert'); }
}
function copy() {
  var t = descText();
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { C().toast('Beschreibung kopiert'); }, function () { C().toast('Kopieren ging nicht'); });
}
function init() {
  if (!$('xsheet') || !window.KTCore) return;
  $('xopen').onclick = function () { $('sheet').style.display = 'none'; openSheet(); };
  $('xsheet').onclick = function (e) { if (e.target === this && !X.busy) closeSheet(); };
  $('xok').onchange = refresh;
  Array.prototype.forEach.call(document.querySelectorAll('#xfmt button'), function (b) { b.onclick = function () { X.touched = true; setFmt(this.dataset.f); refresh(); }; });
  $('xgo').onclick = function () { $('xprog').classList.remove('err'); start(); }; $('xsave').onclick = save; $('xshare').onclick = share; $('xcopy').onclick = copy;
  clipInit();
  window.KTExport = { ausschnitt: ausschnitt, bild: compose, start: start, refresh: refresh, state: X, open: openSheet, nativ: nativ, titel: title, gesperrt: function () { return BLOCK.test(allNames()); }, stop: function (d) { if (X.stop && X.busy) X.stop(!!d); } };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
