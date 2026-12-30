/* Klavier Trainer: Lernvideo aufnehmen. Bild der Ansicht plus eigener Klavierton (nie der Ton des Originalvideos).
   Nur für Stücke, die dir gehören oder gemeinfrei sind. Ton: Salamander Grand Piano, CC BY 3.0 (Namensnennung steht im Video). */
(function () {
'use strict';
var $ = function (id) { return document.getElementById(id); };
/* Namen, die auf geschützte Stücke oder fremde Bearbeitungen hindeuten: keine Aufnahme */
var BLOCK = /c418|aria math|minecraft|gabriel|nintendo|zelda|disney|ghibli|zimmer|yiruma|pokemon|mario|undertale|beanie|chezile|ed sheeran|taylor swift|coldplay|beatles|queen\b/i;
var X = { fmt: 'land', busy: false, blob: null, url: null, ext: 'webm', piano: null, actx: null };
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
function safeName(s) { return (s || 'Klavier-Lernvideo').replace(/\.[a-z0-9]{2,4}$/i, '').replace(/[^A-Za-z0-9ÄÖÜäöüß .-]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60) || 'Klavier-Lernvideo'; }
function shownName() { return (C().songName() || '').trim(); }
function allNames() { var S = C().S; return [S.name, S.preset && S.preset.name, shownName()].filter(Boolean).join(' | '); }
function title() { return safeName(shownName() || C().S.name); }
function fileName() { return title() + (X.priv ? ' privat' : '') + '.' + X.ext; }
function descText() { var T = window.KTt || String; return title() + '\n' + T('Lernvideo mit fallenden Noten, erstellt mit dem Klavier Trainer.') + '\n' + T(window.KTPiano.CREDIT) + '\n' + T('Noten: gemeinfrei oder eigenes Stück.'); }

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
  $('xinfo').textContent = tip + 'Spielt das Stück einmal ganz durch' + (S.speed && S.speed !== 1 ? ', im eingestellten Tempo von ' + Math.round(S.speed * 100) + ' %. ' : '. ') + (isMobile() ? 'Bildschirm dabei anlassen.' : 'Im Vollbild (F11) am schärfsten.');
}
function setFmt(f) { X.fmt = f; Array.prototype.forEach.call(document.querySelectorAll('#xfmt button'), function (o) { o.classList.toggle('on', o.dataset.f === f); }); preview(); }
/* 26.12. (F49): 0,47 MB hieß „1 MB“. Unter 1 MB in KB, darunter mit einer Kommastelle */
function groesse(b) { return b < 1e6 ? Math.max(1, Math.round(b / 1024)) + ' KB' : (b / 1e6).toFixed(b < 1e7 ? 1 : 0).replace('.', ',') + ' MB'; }
function openSheet() { if (!X.touched && !X.busy && !X.blob) setFmt(window.innerHeight > window.innerWidth ? 'port' : 'land'); $('xsheet').style.display = 'block'; $('xsheet').classList.toggle('rec-done', !!X.blob); refresh(); preview(); }
/* 14.12. (Masterprompt Export: „Vorschau prüfen“): vor der Aufnahme ein Standbild, so wie das Video aussehen wird (Format, Titel, Bühne, Namensnennung).
   Ein einziges Bild direkt nach dem nächsten gezeichneten Bild der App (nur dann ist die 3D-Bühne lesbar), danach läuft nichts weiter mit. */
function preview() {
  var pc = $('xpv'), K = C(); if (!pc || !K || X.busy || $('xsheet').style.display !== 'block') return;
  var land = X.fmt === 'land', W = land ? 1920 : 1080, H = land ? 1080 : 1920, k = land ? 0.3 : 0.22;   /* 15.12.: schärfer, die Vorschau ist größer */
  pc.width = Math.round(W * k); pc.height = Math.round(H * k);
  var g = pc.getContext('2d');
  var paint = function () {
    if (K.post) K.post(null);
    try { compose(g, W, H, k, land); } catch (e) {}
    /* 15.12.: unscharfer Lichtschein des Bilds füllt den Vorschaukasten (vor allem bei Hochformat) */
    try { var bc = $('xpvbg'); if (bc) { bc.width = 96; bc.height = 54; var b2 = bc.getContext('2d'), s = Math.max(96 / pc.width, 54 / pc.height); b2.drawImage(pc, (96 - pc.width * s) / 2, (54 - pc.height * s) / 2, pc.width * s, pc.height * s); } } catch (e) {}
  };
  /* Sicherung, falls kein Bild kommt: nur die eigene Vorschau abmelden, nie den Zeichenaufruf einer inzwischen gestarteten Aufnahme */
  clearTimeout(X.pvT);
  var go = function () { if (X.busy) return; if (K.post) { K.post(paint); K.dirty(); X.pvT = setTimeout(function () { if (K.post && !X.busy) K.post(null); }, 1500); } else paint(); };
  if (document.fonts && document.fonts.load) document.fonts.load('600 40px "Playfair"').then(go, go); else go();   /* Titel im Video in der App-Schrift, nicht in einer Ersatzschrift */
}
/* Bild eines Videobilds zusammensetzen (für Vorschau und Aufnahme gleich): Hintergrund, Bühne mit allen Ebenen, Titel, Namensnennung */
function compose(g, W, H, k, land) {
  var K = C(), cv = K.cv; g.save(); g.setTransform(k, 0, 0, k, 0, 0);
  var bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1B1740'); bg.addColorStop(1, '#0E0C24'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  var top = SLOT[X.fmt].top, bot = SLOT[X.fmt].bot, aw = W, ah = H - top - bot;
  var Ls = K.layers ? K.layers() : null, par = cv.parentNode, pr = par.getBoundingClientRect(), bx = pr.left + par.clientLeft, by = pr.top + par.clientTop, bw = par.clientWidth || pr.width, bh = par.clientHeight || pr.height;
  if (Ls && bw > 0 && bh > 0) {
    var s = Math.min(aw / bw, ah / bh), ox = (W - bw * s) / 2, oy = top + (ah - bh * s) / 2;
    for (var li = 0; li < Ls.length; li++) {
      var el = Ls[li]; if (!el || !el.width || !el.height || el.style.display === 'none') continue;
      var r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue;
      g.drawImage(el, ox + (r.left - bx) * s, oy + (r.top - by) * s, r.width * s, r.height * s);
    }
  }
  var tt = title(), credit = window.KTPiano ? (window.KTt || String)(window.KTPiano.CREDIT) : '';
  g.fillStyle = '#F6EFE3'; g.textBaseline = 'middle'; g.textAlign = land ? 'left' : 'center';
  g.font = '600 ' + (land ? 46 : 62) + 'px "Playfair", Georgia, serif';
  var shown = tt; while (g.measureText(shown).width > W - 96 && shown.length > 4) shown = shown.slice(0, -2); if (shown !== tt) shown += '…';
  g.fillText(shown, land ? 48 : W / 2, land ? top / 2 : top / 2 - 20);
  if (!land) { g.fillStyle = '#ACA5CC'; g.font = '400 34px system-ui, sans-serif'; g.fillText('Klavier Trainer', W / 2, top / 2 + 50); }
  g.fillStyle = '#ACA5CC'; g.font = '400 ' + (land ? 22 : 26) + 'px system-ui, sans-serif'; g.textAlign = 'center';
  if (land) g.fillText(credit, W / 2, H - bot / 2); else { g.fillText((window.KTt || String)('Klavierklang: Salamander Grand Piano,'), W / 2, H - bot / 2 - 18); g.fillText('Alexander Holm, CC BY 3.0', W / 2, H - bot / 2 + 18); }
  g.restore();
}
function closeSheet() { $('xsheet').style.display = 'none'; }

/* Während der Aufnahme füllt die Zeichenfläche das Fenster im Seitenverhältnis des Videos */
var SLOT = { land: { top: 96, bot: 56, W: 1920, H: 1080 }, port: { top: 220, bot: 150, W: 1080, H: 1920 } };
function recLayout(on) {
  var sw = $('stagewrap'), b = document.body;
  if (!on) { b.classList.remove('recfull'); sw.style.cssText = ''; return; }
  var f = SLOT[X.fmt], a = f.W / (f.H - f.top - f.bot), iw = window.innerWidth, ih = window.innerHeight, bw = Math.min(iw, ih * a), bh = bw / a;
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
  clearTimeout(X.pvT);
  var K = C(), S = K.S, v = K.v, cv = K.cv, notes = S.notes.slice().sort(function (a, b) { return a.s - b.s; }), enden = S.ped && window.KTKlang ? KTKlang.enden(notes, 1) : null, staerke = window.KTAusdruck ? KTAusdruck.fuer(notes) : null;   /* 30.12. laut30 */
  X.priv = BLOCK.test(allNames()) || !$('xok').checked; $('xcopy').style.display = X.priv ? 'none' : '';
  X.busy = true; refresh(); $('xprog').textContent = 'Klavierklang wird geladen …';
  /* 14.12.: Zurück oder Abbrechen schon beim Laden des Klavierklangs: es ist noch nichts aufgenommen, also einfach sauber beenden */
  var loadStop = false, restore = null; X.stop = function () { loadStop = true; };
  ensureAudio(function (f) { $('xprog').textContent = 'Klavierklang wird geladen … ' + Math.round(f * 100) + ' %'; }).then(function () {
    if (loadStop) { X.stop = null; X.busy = false; refresh(); $('xprog').textContent = 'Aufnahme abgebrochen, nichts gespeichert.'; return; }
    var land = X.fmt === 'land', W = land ? 1920 : 1080, H = land ? 1080 : 1920, ec = document.createElement('canvas'); ec.width = W; ec.height = H;
    var g = ec.getContext('2d'), tS = Math.max(0, notes[0].s - 3), tE = notes[notes.length - 1].e + 3, sp = v.playbackRate || 1;
    /* 22.12.: eine eingeschaltete Schleife ließ die Aufnahme nie enden, Üben und Schritt-Modus halten das Video an: alles ruht während der Aufnahme */
    if (K.pracStop) K.pracStop();
    var oldFocus = S.focus, oldMuted = K.ton(), oldLoop = S.loopOn, oldStep = S.stepOn; S.loopOn = false; S.stepOn = false; S.stopAt = null;
    restore = function () { doneFlag = true; clearInterval(tick); S.loopOn = oldLoop; S.stepOn = oldStep; K.setFocus(oldFocus); K.ton(oldMuted); v.removeEventListener('playing', go); window.removeEventListener('resize', turn); document.removeEventListener('visibilitychange', hide); v.removeEventListener('pause', hold); v.removeEventListener('playing', cont); X.actx.resume(); };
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
    var stopReq = false, ni = 0, base = null, raf = 0, tick = 0, doneFlag = false, held = false, tryT = 0, plan = [], backT = 0, contT = 0;
    var lastD = 0, minGap = 1000 / fps - 3;
    function draw(force) {
      var now = performance.now(); if (!force && now - lastD < minGap) return; lastD = now;   /* auf 120-Hz-Bildschirmen nur jedes zweite Bild, die Aufnahme hat höchstens 60 */
      compose(g, W, H, 1, land);
    }
    function schedule(slack) {
      var K2 = C(), now = X.actx.currentTime;
      if (doneFlag) return;
      if (base == null || held) {
        if (stopReq) { finish(); return; }
        if (document.hidden) return;
        /* nur neu anstoßen, wenn das Video wirklich steht: sonst würde der Anlauf bei langsamem Tempo immer wieder abgebrochen */
        if (v.paused) { if (Date.now() - tryT > 900) { tryT = Date.now(); if (held) K.seekDisp(Math.max(0, backT - 0.8 * sp)); los(); } }
        else if (held) cont();
        return;
      }
      base = now - (K2.T() - tS) / sp;   /* 22.12.: Tempo eingerechnet, vorher lag der Klavierton bei 50 % bis zu 0,8 s daneben */
      plan = plan.filter(function (x) { return x.t > now; });
      while (ni < notes.length) {
        var n = notes[ni], at = base + (n.s - tS) / sp;
        if (at > now + 1.6) break;
        if (at >= now - (slack || 0.02)) plan.push({ i: ni, t: at, s: X.piano.note(n.p, Math.max(at, now + 0.01), base + ((enden ? enden[ni] : n.e) - tS) / sp, staerke ? staerke[ni] : n.a > 0 && n.a <= 1 ? n.a : 0.8) });
        ni++;
      }
      $('xtime').textContent = 'Aufnahme ' + fmtT((K2.T() - tS) / sp) + ' / ' + fmtT((tE - tS) / sp);
      if (!doneFlag && (stopReq || K2.T() >= tE || v.ended)) finish();
    }
    /* 22.12.: App-Wechsel, Anruf oder Sperrbildschirm halten das Video an. Früher hing die Aufnahme danach für immer. Jetzt pausieren Bild, Ton und Aufnahme zusammen
       und laufen an derselben Stelle weiter, sobald die App wieder vorn ist. */
    /* schon vorgeplante, noch nicht erklungene Töne zurücknehmen (geplant wird 1,6 s voraus): sonst klingen sie nach dem Anhalten weiter */
    function unplan() { var now = X.actx.currentTime; plan.forEach(function (x) { if (x.t > now) { try { x.s.stop(0); } catch (e) {} ni = Math.min(ni, x.i); } }); plan = []; }
    function hold() {
      if (held || doneFlag || base == null || v.ended || K.T() >= tE) return;
      held = true; tryT = document.hidden ? 0 : Date.now(); backT = K.T(); unplan(); X.actx.suspend(); try { if (rec.state === 'recording') rec.pause(); } catch (e) {}
      $('xtime').textContent = 'Aufnahme pausiert';
    }
    function cont() {
      if (!held || doneFlag || v.paused) return;
      if (document.hidden) { v.pause(); return; }
      if (K.T() < backT - 0.005) { clearTimeout(contT); contT = setTimeout(cont, 8); return; }   /* 0,8 s Anlauf ohne Aufnahme: das Video springt beim Weiterspielen bis zu 0,5 s vor, sonst fehlten Töne */
      held = false; X.actx.resume(); try { if (rec.state === 'paused') rec.resume(); } catch (e) {} awake(true); schedule((K.T() - backT) / sp + 0.05);   /* kein Ton an der Nahtstelle geht verloren, auch wenn das Handy beim Zurückkommen kurz hakt */
    }
    function go() { v.removeEventListener('playing', go); base = X.actx.currentTime - (K.T() - tS) / sp; if (document.hidden) hide(); }
    /* Abspielen verweigert (nicht nur unterbrochen): ehrlich melden statt ewig „Aufnahme startet“ */
    function los() { var q = v.play(); if (q && q.catch) q.catch(function (e) { if (e && e.name === 'NotAllowedError' && !doneFlag) { X.fehler = 'Das Handy hat das Abspielen gesperrt. Tippe nochmal auf „Aufnahme starten“.'; X.cancel = base == null; stopReq = true; } }); }
    function hide() { if (document.hidden) { hold(); if (held && !v.paused) v.pause(); } else tryT = 0; }
    function finish() {
      doneFlag = true; clearInterval(tick); v.pause(); unplan();
      setTimeout(function () { if (rec.state !== 'inactive') rec.stop(); else rec.onstop(); }, 900);   /* vor dem Start der Aufnahme beendet: nichts zu stoppen */
    }
    rec.onstop = function () {
      cancelAnimationFrame(raf); X.stop = null; restore(); if (K.post) K.post(null); if (K.stagePr) K.stagePr(0); $('xstop').style.display = 'none';
      if (!chunks.length) X.cancel = true;   /* noch nichts aufgenommen: wie Abbrechen, statt ein leeres Video anzubieten */
      if (X.cancel) {
        chunks = []; recLayout(false); awake(false); X.busy = false; X.cancel = false; K.seekDisp(tS); K.dirty();
        $('xprog').textContent = X.fehler || 'Aufnahme abgebrochen, nichts gespeichert.'; $('xprog').classList.toggle('err', !!X.fehler); X.fehler = ''; openSheet();
        if (X.blob) { $('xprev').style.display = 'block'; $('xres').style.display = 'flex'; }   /* eine frühere Aufnahme bleibt speicherbar */
        return;
      }
      var blob = new Blob(chunks, { type: mime || 'video/webm' }); X.blob = blob; if (X.url) URL.revokeObjectURL(X.url); X.url = URL.createObjectURL(blob);
      recLayout(false); awake(false); X.busy = false; K.seekDisp(tS); K.dirty();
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
    setTimeout(function () { if (doneFlag) return; if (K.post) { K.post(draw); K.dirty(); } else loop(); rec.start(1000); }, 500);
    setTimeout(function () {
      if (doneFlag) return;
      v.addEventListener('playing', go); tick = setInterval(function () { schedule(); }, 120); tryT = Date.now(); los();
    }, 1300);
    window.addEventListener('resize', turn); document.addEventListener('visibilitychange', hide); v.addEventListener('pause', hold); v.addEventListener('playing', cont);
  }).catch(function (e) {
    X.stop = null; if (restore) restore(); if (C().post) C().post(null); if (C().stagePr) C().stagePr(0); recLayout(false); awake(false); X.busy = false; $('xstop').style.display = 'none';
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
  window.KTExport = { start: start, refresh: refresh, state: X, open: openSheet, nativ: nativ, titel: title, gesperrt: function () { return BLOCK.test(allNames()); }, stop: function (d) { if (X.stop && X.busy) X.stop(!!d); } };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
