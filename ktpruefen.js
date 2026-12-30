/* Klavier Trainer: Noten prüfen und berichtigen (28.12.2026, Marvin 15:22: „finde endlich einen Weg, dass das richtig gut funktioniert“).
   Keine Erkennung ist bei jedem Video fehlerfrei. Diese Seite führt zu den Stellen, bei denen sich die App nicht sicher ist: Bild und Ton widersprechen sich
   (n.u 1 oder 2, S.zw: gehört, aber nicht übernommen) oder die Hand war nicht klar zu sehen. Dazu lässt sich jeder Ton antippen: Hand ändern, löschen, neu setzen.
   Jede Berichtigung steht in S.korr und wird nach „Neu analysieren“ wieder angewendet (KTPruefen.anwenden).
   Schnittstelle: KTPruefen.stellen(notes, zweifel), KTPruefen.anwenden(notes, korr), KTPruefen.oeffnen({noten, zweifel, korr, datei, video, farben, name, fertig, finger}).
   finger (30.12., ktfinger.js, Schalter finger30, sonst null): {L: gewählte Finger, rechne: Fingersatz neu rechnen}. */
(function (G) {
'use strict';
var t = G.KTt || function (s) { return s; }, NAH = 0.13, UNSICHER = 0.7, MAXHAND = 40;
var KTP = { offen: null };

/* ---------- Rechnen (ohne Seite, auch für die Prüfung in node) ---------- */
/* Liste der unsicheren Stellen, nach Zeit. art: 'bild' nur gesehen, 'ton' nur gehört, 'fehlt' gehört und nicht übernommen, 'hand' Hand nicht klar */
KTP.stellen = function (N, zw) {
  var L = [], H = [];
  N.forEach(function (n) {
    if (n.u === 1) L.push({ art: 'bild', n: n, s: n.s, p: n.p });
    else if (n.u === 2) L.push({ art: 'ton', n: n, s: n.s, p: n.p });
    else if (!n.hx && typeof n.hs === 'number' && Math.abs(n.hs) < UNSICHER) H.push({ art: 'hand', n: n, s: n.s, p: n.p, w: Math.abs(n.hs) });
  });
  (zw || []).forEach(function (z) { L.push({ art: 'fehlt', z: z, s: z.s, p: z.p }); });
  H.sort(function (a, b) { return a.w - b.w; }); L = L.concat(H.slice(0, MAXHAND));
  return L.sort(function (a, b) { return a.s - b.s || a.p - b.p; });
};
function such(N, p, s) { var b = null, bd = NAH; N.forEach(function (n) { var d = Math.abs(n.s - s); if (n.p === p && d < bd) { bd = d; b = n; } }); return b; }
/* Berichtigungen auf eine (neue) Notenliste anwenden. k: 'h' Hand, 'ok' stimmt so, 'weg' gelöscht, 'neu' gesetzt */
KTP.anwenden = function (N, K) {
  (K || []).forEach(function (k) {
    var n = such(N, k.p, k.s);
    if (k.k === 'weg') { if (n) N.splice(N.indexOf(n), 1); return; }
    if (!n && k.k === 'neu') { n = { s: k.s, e: k.e, p: k.p, a: 0.9, h: k.h, f: null }; N.push(n); }
    if (!n) return;
    delete n.u; if (k.h) { n.h = n.h0 = k.h; n.hx = true; n.f = null; }
  });
  N.sort(function (a, b) { return a.s - b.s || a.p - b.p; }); return N;
};
/* eine Berichtigung merken: je Ton gilt nur die letzte */
KTP.merken = function (K, k) {
  for (var i = K.length - 1; i >= 0; i--) if (K[i].p === k.p && Math.abs(K[i].s - k.s) < NAH) { if (K[i].k === 'neu' && k.k === 'weg') { K.splice(i, 1); return K; } if (K[i].k === 'neu' && k.k !== 'neu') { k = { k: 'neu', p: k.p, s: K[i].s, e: K[i].e, h: k.h || K[i].h }; } K.splice(i, 1); }
  K.push(k); return K;
};
if (typeof document === 'undefined') { (typeof module !== 'undefined' ? module : {}).exports = KTP; return; }

/* ---------- Seite ---------- */
var NAMEN = ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'Ais', 'H'], SW = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0];
var CSS = '.ktpr{position:fixed;inset:0;z-index:46;background:#0B0818;color:var(--tx,#F4EEFF);display:grid;grid-template:auto auto auto minmax(150px,1fr) auto/minmax(0,1fr);padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);font-family:var(--sans)}' +
  '.ktpr header{display:flex;align-items:center;gap:4px;padding:10px 6px 8px 16px;min-height:62px}.ktpr header div{flex:1;min-width:0}.ktpr header h3{font:600 24px/1.05 var(--serif);margin:0}.ktpr header small{display:block;font-size:13px;color:var(--tx2,#B9AFCF);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}' +
  '.ktpr .vb{position:relative;background:#000;aspect-ratio:16/9;max-height:31dvh;width:100%;overflow:hidden}.ktpr .vb[hidden]{display:none}.ktpr video{width:100%;height:100%;object-fit:contain;display:block}' +
  '.ktpr .zl{position:relative;height:30px;margin:0 16px;touch-action:none}.ktpr .zl::before{content:"";position:absolute;left:0;right:0;top:14px;height:2px;border-radius:2px;background:rgba(206,184,255,.2)}.ktpr .zl i{position:absolute;top:11px;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:#FFD36A}.ktpr .zl i.ja{background:rgba(206,184,255,.35)}.ktpr .zl b{position:absolute;top:5px;width:3px;height:20px;margin-left:-1.5px;border-radius:2px;background:#fff}' +
  '.ktpr .rl{position:relative;min-height:0;overflow:hidden}.ktpr canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:manipulation}' +
  '.ktpr .fr{padding:12px 16px 14px;background:linear-gradient(180deg,#1A1529,#120F1D);border-top:1px solid var(--stroke2,rgba(206,184,255,.18));display:flex;flex-direction:column;gap:10px}.ktpr .fr h4{font:600 17px/1.25 var(--sans);margin:0}.ktpr .fr p{margin:3px 0 0;font-size:13.5px;line-height:1.35;color:var(--tx2,#B9AFCF)}' +
  '.ktpr .kn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ktpr .kn.z{grid-template-columns:repeat(2,minmax(0,1fr))}.ktpr .kn button{min-height:50px;border-radius:14px;border:1px solid var(--stroke2,rgba(206,184,255,.2));background:rgba(206,184,255,.08);color:inherit;font:600 15px/1.15 var(--sans);padding:4px 6px}.ktpr .kn button:active{transform:scale(.98)}.ktpr .kn button.on{box-shadow:inset 0 0 0 2px currentColor}' +
  '.ktpr .kn .l{color:var(--pl)}.ktpr .kn .r{color:var(--pr)}.ktpr .kn .j{background:linear-gradient(180deg,#B48EFF,#8A58F2);color:#fff;border:0}.ktpr .kn .w{color:#FF9AA8}' +
  '.ktpr .fi{display:grid;grid-template-columns:repeat(6,minmax(44px,1fr));gap:4px}.ktpr .fi[hidden]{display:none}.ktpr .fi button{min-height:46px;padding:0;border:0;border-radius:12px;background:rgba(206,184,255,.08);color:inherit;font:600 18px var(--sans)}.ktpr .fi button[data-a=f0]{font-size:14px}.ktpr .fi .au{box-shadow:inset 0 0 0 1.5px rgba(206,184,255,.45)}.ktpr .fi .on{background:#F4EEFF;color:#1A1230}.ktpr .fi button:disabled{opacity:.3}@media (max-height:700px) and (orientation:portrait){.ktpr.mf .vb{max-height:20dvh}.ktpr.mf .fr{gap:7px;padding:8px 16px 10px}.ktpr.mf{grid-template-rows:auto auto auto minmax(110px,1fr) auto}}' +
  '.ktpr .un{display:grid;grid-template-columns:48px 1fr 1fr 48px;gap:8px}.ktpr .un button{min-height:46px;border:0;border-radius:14px;background:rgba(206,184,255,.08);color:inherit;font:600 14.5px var(--sans);display:grid;place-items:center}.ktpr .un svg{width:22px;height:22px}.ktpr .un button:disabled{opacity:.35}' +
  /* feste Zeilen: Ohne Video (Tonaufnahme, Noten-Datei) rückten sonst alle eine Zeile hoch und die Notenansicht war 0 hoch */
  '.ktpr header{grid-row:1}.ktpr .vb{grid-row:2}.ktpr .zl{grid-row:3}.ktpr .rl{grid-row:4}.ktpr .fr{grid-row:5}' +
  '@media (orientation:landscape) and (max-height:560px){.ktpr{grid-template:auto auto minmax(0,1fr)/minmax(0,1fr) minmax(300px,42%)}.ktpr header{grid-column:1;grid-row:1;min-height:46px}.ktpr .zl{grid-column:1;grid-row:2}.ktpr .rl{grid-column:1;grid-row:3}.ktpr .re{grid-column:2;grid-row:1/4}.ktpr .vb{max-height:44dvh}.ktpr .fr{border-top:0;border-left:1px solid var(--stroke2,rgba(206,184,255,.18));height:100%;overflow:auto}}';
function ic(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
function uhr(s) { s = Math.max(0, s); return Math.floor(s / 60) + ':' + ('0' + Math.floor(s % 60)).slice(-2); }

KTP.oeffnen = function (o) {
  if (KTP.offen) return;
  var N = o.noten, K = o.korr || [], L = KTP.stellen(N, o.zweifel), quer = false, i = 0, wahl = null, T = 0, spiel = 0, geaendert = false, bild = 0, B = [48, 72], ziel = null;
  var F = o.farben || { L: '#FFA04C', R: '#5DB9FF' };
  if (!document.getElementById('ktprcss')) { var st = document.createElement('style'); st.id = 'ktprcss'; st.textContent = CSS; document.head.appendChild(st); }
  var el = document.createElement('div'); el.className = 'ktpr'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', t('Noten prüfen'));
  el.style.setProperty('--pl', F.L); el.style.setProperty('--pr', F.R);
  el.innerHTML = '<header><div><h3>' + t('Noten prüfen') + '</h3><small></small></div><button class="ib" data-a="zu" aria-label="' + t('Schließen') + '">' + ic('M6 6l12 12M18 6L6 18') + '</button></header>' +
    '<div class="vb"><video playsinline preload="auto"></video></div><div class="zl"></div><div class="rl"><canvas></canvas></div>' +
    '<div class="fr"><div class="tx" aria-live="polite"><h4></h4><p></p></div><div class="kn"></div><div class="fi" role="group" aria-label="' + t('Finger') + '" hidden></div><div class="un"><button data-a="vor" aria-label="' + t('Vorige Stelle') + '">' + ic('M15 5l-7 7 7 7') + '</button><button data-a="an">' + t('Anhören') + '</button><button data-a="la">' + t('Langsam') + '</button><button data-a="nach" aria-label="' + t('Nächste Stelle') + '">' + ic('M9 5l7 7-7 7') + '</button></div></div>';
  var FI = o.finger, fneu = false; if (FI) { el.classList.add('mf'); FI.rechne(); }
  document.body.appendChild(el); KTP.offen = el;
  function q(s) { return el.querySelector(s); }
  var vid = q('video'), vb = q('.vb'), cv = q('canvas'), c = cv.getContext('2d'), zl = q('.zl'), url = o.datei ? URL.createObjectURL(o.datei) : '', dauer = N.length ? N[N.length - 1].e + 1 : 1;
  /* Querformat: Bild und Frage stehen rechts zusammen */
  var re = document.createElement('div'); re.className = 're'; re.style.display = 'contents';
  function lage() { var qf = matchMedia('(orientation:landscape) and (max-height:560px)').matches; if (qf !== quer) { quer = qf; if (qf) { re.style.display = 'flex'; re.style.flexDirection = 'column'; re.style.minHeight = 0; re.appendChild(vb); re.appendChild(q('.fr') || el.querySelector('.fr')); el.appendChild(re); } else { el.insertBefore(vb, zl); el.appendChild(re.querySelector('.fr')); re.remove(); } } mal(); }
  vb.hidden = !o.video; if (url) vid.src = url;
  vid.addEventListener('loadedmetadata', function () { if (vid.duration > 1) dauer = vid.duration; leiste(); if (vid.videoWidth) vb.style.aspectRatio = vid.videoWidth / vid.videoHeight; else vb.hidden = true; });
  function name(p) { return (window.KTNoten || NAMEN)[p % 12] + (Math.floor(p / 12) - 1); }
  function leiste() { zl.innerHTML = L.map(function (x) { return '<i style="left:' + (100 * x.s / dauer).toFixed(2) + '%"' + (x.ja ? ' class="ja"' : '') + '></i>'; }).join('') + '<b></b>'; zeiger(); }
  function zeiger() { var b = zl.querySelector('b'); if (b) b.style.left = (100 * Math.min(1, T / dauer)).toFixed(2) + '%'; }
  /* Tastenausschnitt: so eng wie möglich, damit man die Töne treffen kann */
  function ausschnitt() {
    var m = ziel ? ziel.p : 60, lo = m, hi = m; N.forEach(function (n) { if (n.s < T + 1.7 && n.e > T - 0.4 && Math.abs(n.p - m) <= 17) { lo = Math.min(lo, n.p); hi = Math.max(hi, n.p); } });
    while (hi - lo < 18) { lo--; hi++; } lo = Math.max(21, lo - 1); hi = Math.min(108, hi + 1); if (SW[lo % 12]) lo--; if (SW[hi % 12]) hi++; B = [lo, hi];
  }
  function masse() { var w = cv.clientWidth, h = cv.clientHeight, ws = 0, p; for (p = B[0]; p <= B[1]; p++) if (!SW[p % 12]) ws++; return { w: w, h: h, b: w / ws, kh: Math.min(72, h * 0.3), v: (h - Math.min(72, h * 0.3)) / 1.75 }; }
  function xvon(p, M) { var k = 0, q; for (q = B[0]; q < p; q++) if (!SW[q % 12]) k++; return SW[p % 12] ? { x: k * M.b - M.b * 0.31, b: M.b * 0.62 } : { x: k * M.b, b: M.b }; }
  function rund(x, y, b, h, r) { r = Math.min(r, b / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + b, y, x + b, y + h, r); c.arcTo(x + b, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + b, y, r); c.closePath(); }
  function mal() {
    var d = Math.min(3, window.devicePixelRatio || 1), M = masse(), y0 = M.h - M.kh, p, X; if (!M.w || !M.h) return;
    if (cv.width !== Math.round(M.w * d) || cv.height !== Math.round(M.h * d)) { cv.width = Math.round(M.w * d); cv.height = Math.round(M.h * d); }
    c.setTransform(d, 0, 0, d, 0, 0); c.fillStyle = '#0E0A1E'; c.fillRect(0, 0, M.w, M.h);
    for (p = B[0]; p <= B[1]; p++) { X = xvon(p, M); if (SW[p % 12]) { c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(X.x, 0, X.b, y0); } else if (p % 12 === 0 || p % 12 === 5) { c.fillStyle = 'rgba(206,184,255,.10)'; c.fillRect(X.x, 0, 1, y0); } }
    var liste = N.filter(function (n) { return n.e > T - 0.05 && n.s < T + 1.8 && n.p >= B[0] && n.p <= B[1]; }), an = {};
    function block(n, art) {
      var X = xvon(n.p, M), u = y0 - (n.s - T) * M.v, ob = y0 - (n.e - T) * M.v, f = art === 'z' ? '#FFD36A' : n.h === 'L' ? F.L : F.R, x = X.x + 1.5, b = X.b - 3, h = Math.max(10, u - ob - 2); ob = u - h;
      c.save(); c.beginPath(); c.rect(0, 0, M.w, y0); c.clip();
      rund(x, ob, b, h, 6); c.globalAlpha = art === 'z' ? 0.18 : 1; c.fillStyle = f; c.fill(); c.globalAlpha = 1;
      if (art === 'z' || n.u) { c.setLineDash([5, 4]); c.lineWidth = 2; c.strokeStyle = art === 'z' ? '#FFD36A' : '#fff'; c.stroke(); c.setLineDash([]); }
      if (n === wahl || n === (ziel && ziel.z)) { rund(x - 3, ob - 3, b + 6, h + 6, 9); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke(); }
      if (b > 17 && h > 22) { c.fillStyle = art === 'z' ? '#FFD36A' : '#160E2A'; c.font = '700 ' + Math.min(14, b * 0.5) + 'px Outfit,system-ui,sans-serif'; c.textAlign = 'center'; c.fillText(t(NAMEN[n.p % 12]), x + b / 2, u - 9); }
      if (FI && art !== 'z' && n.hf > 0 && n.hf < 6 && ob > 14) {   /* Finger über dem Block, selbst gewählte hell unterlegt */
        var fy = ob - 10; if (n.fw) { c.beginPath(); c.arc(x + b / 2, fy, 9, 0, 7); c.fillStyle = '#F4EEFF'; c.fill(); } c.fillStyle = n.fw ? '#1A1230' : '#E6DCFA'; c.font = '700 13px Outfit,system-ui,sans-serif'; c.textAlign = 'center'; c.fillText(n.hf, x + b / 2, fy + 4.5);
      }
      c.restore(); if (n.s <= T + 0.01 && n.e > T) an[n.p] = f;
    }
    liste.forEach(function (n) { if (!SW[n.p % 12]) block(n); }); liste.forEach(function (n) { if (SW[n.p % 12]) block(n); });
    L.forEach(function (x) { if (x.art === 'fehlt' && !x.ja && x.z.e > T - 0.05 && x.z.s < T + 1.8 && x.p >= B[0] && x.p <= B[1]) block(x.z, 'z'); });
    if (ziel && ziel.neu) block(ziel.z, 'z');
    for (p = B[0]; p <= B[1]; p++) if (!SW[p % 12]) { X = xvon(p, M); c.fillStyle = an[p] || '#F3EEE4'; rund(X.x + 0.75, y0 + 1, X.b - 1.5, M.kh - 3, 4); c.fill(); if (p % 12 === 0 && M.b > 11) { c.fillStyle = '#6B6280'; c.font = '600 ' + (M.b > 17 ? 11 : 9) + 'px Outfit,system-ui,sans-serif'; c.textAlign = 'center'; c.fillText('C' + (p / 12 - 1), X.x + X.b / 2, M.h - 8); } }
    for (p = B[0]; p <= B[1]; p++) if (SW[p % 12]) { X = xvon(p, M); c.fillStyle = an[p] || '#1B1626'; rund(X.x, y0 + 1, X.b, M.kh * 0.6, 3); c.fill(); }
    c.fillStyle = '#C9A7FF'; c.fillRect(0, y0 - 1, M.w, 2);
  }
  function steh(s) { T = Math.max(0, s); spiel = 0; cancelAnimationFrame(bild); vid.pause(); if (url) try { vid.currentTime = T; } catch (e) {} zeiger(); mal(); }
  function lauf(tempo) {
    if (!url) return; if (spiel) { spiel = 0; vid.pause(); knopf(); return; }
    var a = ziel ? ziel.s : T, von = Math.max(0, a - 0.9), bis = a + 1.5; spiel = tempo; vid.playbackRate = tempo; vid.preservesPitch = true; T = von;
    var los = function () { var p = vid.play(); if (p && p.catch) p.catch(function () { spiel = 0; knopf(); }); knopf(); (function takt() { if (!spiel || !KTP.offen) return; T = vid.currentTime; zeiger(); mal(); if (T >= bis || vid.ended) { steh(Math.max(0, a - 0.12)); knopf(); return; } bild = requestAnimationFrame(takt); })(); };
    vid.addEventListener('seeked', los, { once: true }); vid.currentTime = von;
  }
  function knopf() { q('[data-a=an]').textContent = spiel ? t('Stopp') : t('Anhören'); q('[data-a=la]').disabled = q('[data-a=an]').disabled = !url; q('[data-a=vor]').disabled = !L.length || i <= 0; q('[data-a=nach]').disabled = !L.length || i >= L.length - 1; }
  function offen() { return L.filter(function (x) { return !x.ja; }).length; }
  /* Fingerreihe: Auto und 1 bis 5. Der automatische ist umrandet, der selbst gewählte gefüllt, was der Griff nicht hergibt, ist blass */
  function fing() {
    var f = q('.fi'), n = wahl, x = ziel; f.hidden = !FI || !n; if (f.hidden) return; var M = G.KTFinger.moeglich(N, n);
    f.innerHTML = '<button data-a="f0" class="' + (n.fw ? '' : 'au') + '" aria-pressed="' + !n.fw + '" aria-label="' + t('Finger zurück auf automatisch') + '">' + t('Auto') + '</button>' + M.map(function (ja, i) { i++; return '<button data-a="f' + i + '" class="' + (n.fw === i ? 'on' : n.hf === i ? 'au' : '') + '" aria-pressed="' + (n.fw === i) + '" aria-label="' + t('Finger ' + i) + '"' + (ja ? '' : ' disabled') + '>' + i + '</button>'; }).join('');
    if (x && !x.art && !x.neu) q('.tx p').textContent = t(n.fw ? 'Dein Finger bleibt fest. Auto rechnet ihn wieder selbst.' : 'Hand, Finger ändern oder löschen. 1 ist der Daumen.');
  }
  function fsetz(f) { if (f) G.KTFinger.setzen(N, FI.L, wahl, f); else if (!wahl.fw || !G.KTFinger.frei(FI.L, wahl)) return; fneu = true; FI.rechne(); fing(); mal(); }
  function frage() { fragen(); fing(); }
  function fragen() {
    var h = q('.tx h4'), p = q('.tx p'), k = q('.kn'), x = ziel, n = wahl, nm = x ? name(x.p) : '', off = offen();
    q('header small').textContent = L.length ? (off ? (off === 1 ? t('Noch 1 unsichere Stelle') : t('Noch {n} unsichere Stellen').replace('{n}', off)) : t('Alles geprüft')) : t('Keine unsicheren Stellen');
    function kn(li, z) { k.className = 'kn' + (z ? ' z' : ''); k.innerHTML = li.map(function (b) { return '<button class="' + b[2] + '" data-a="' + b[0] + '">' + t(b[1]) + '</button>'; }).join(''); }
    var lr = [['L', 'Linke Hand', 'l' + (n && n.h === 'L' ? ' on' : '')], ['R', 'Rechte Hand', 'r' + (n && n.h === 'R' ? ' on' : '')]];
    if (!x) { h.textContent = L.length ? t('Fertig, danke') : t('Hier ist sich die App überall sicher'); p.textContent = t('Du kannst trotzdem jeden Ton antippen und ändern. Ein Tipp auf eine freie Stelle setzt einen neuen Ton.'); kn((FI && FI.L.length ? [['falle', 'Alle Finger automatisch', '']] : []).concat([['zu', 'Schließen', 'j']]), false); k.style.gridTemplateColumns = '1fr'; knopf(); return; }
    k.style.gridTemplateColumns = '';
    var wo = nm + ', ' + uhr(x.s);
    if (x.art === 'hand') { h.textContent = t('Welche Hand spielt {ton}?').replace('{ton}', wo); p.textContent = t(o.video ? 'Die Hände waren hier nicht klar zu trennen. Schau kurz ins Bild.' : 'Aus dem Ton allein ist die Hand hier nicht klar.'); kn(lr, true); }
    else if (x.art === 'bild') { h.textContent = t('Wird {ton} wirklich gespielt?').replace('{ton}', wo); p.textContent = t('Im Bild ist der Ton zu sehen, im Ton nicht klar zu hören.'); kn([['ok', 'Ja, stimmt', 'j'], ['weg', 'Nein, löschen', 'w']], true); }
    else if (x.art === 'ton') { h.textContent = t('Wird {ton} wirklich gespielt?').replace('{ton}', wo); p.textContent = t(o.video ? 'Der Ton ist zu hören, im Bild aber nicht zu sehen.' : 'Der Ton war nur undeutlich zu hören.'); kn([['ok', 'Ja, stimmt', 'j'], ['weg', 'Nein, löschen', 'w']], true); }
    else if (x.art === 'fehlt') { h.textContent = t('Fehlt hier {ton}?').replace('{ton}', wo); p.textContent = t('Leise zu hören, deshalb noch nicht in den Noten.'); kn([['neuL', 'Ja, links', 'l'], ['neuR', 'Ja, rechts', 'r'], ['nein', 'Nein', '']], false); }
    else if (x.neu) { h.textContent = t('{ton} hier setzen?').replace('{ton}', wo); p.textContent = t('Neuer Ton an der angetippten Stelle.'); kn([['neuL', 'Links setzen', 'l'], ['neuR', 'Rechts setzen', 'r'], ['lass', 'Abbrechen', '']], false); }
    else { h.textContent = wo; p.textContent = t('Ausgewählter Ton. Hand ändern oder löschen.'); kn(lr.concat([['weg', 'Löschen', 'w']]), false); }
    knopf();
  }
  function zeig(j) { i = Math.max(0, Math.min(L.length - 1, j)); var x = L[i]; if (!x) { ziel = null; wahl = null; frage(); steh(0); return; } ziel = x; wahl = x.n || null; T = Math.max(0, x.s - 0.12); ausschnitt(); steh(T); frage(); }
  function weiter() { leiste(); var j, m = L.length; for (j = 1; j <= m; j++) { var z = (i + j) % m; if (!L[z].ja) { zeig(z); return; } } ziel = null; wahl = null; frage(); mal(); }
  function merk(k) { KTP.merken(K, k); geaendert = true; }
  function tat(a) {
    var x = ziel, n = wahl; if (a === 'zu') { KTP.schliessen(); return; }
    if (a === 'vor') { zeig(i - 1); return; } if (a === 'nach') { zeig(i + 1); return; }
    if (a === 'an') { lauf(1); return; } if (a === 'la') { lauf(0.5); return; }
    if (a === 'falle') { FI.L.length = 0; fneu = true; FI.rechne(); frage(); mal(); return; }
    if (/^f\d$/.test(a)) { if (FI && n) fsetz(+a.charAt(1)); return; }
    if (!x) return;
    if (FI && n && (a === 'weg' || (a === 'L' || a === 'R') && n.h !== a) && G.KTFinger.frei(FI.L, n)) fneu = true;   /* andere Hand, anderer Finger */
    if (a === 'L' || a === 'R') { n.h = n.h0 = a; n.hx = true; n.f = null; delete n.u; merk({ k: 'h', p: n.p, s: +n.s.toFixed(3), h: a }); }
    else if (a === 'ok') { delete n.u; merk({ k: 'ok', p: n.p, s: +n.s.toFixed(3) }); }
    else if (a === 'weg') { N.splice(N.indexOf(n), 1); merk({ k: 'weg', p: n.p, s: +n.s.toFixed(3) }); L = L.filter(function (y) { return y === x || y.n !== n; }); }
    else if (a === 'neuL' || a === 'neuR') { var z = x.z, m = { s: z.s, e: Math.max(z.e, z.s + 0.08), p: z.p, a: 0.9, h: a.slice(3), f: null, hx: true }; m.h0 = m.h; N.push(m); N.sort(function (p, q) { return p.s - q.s || p.p - q.p; }); merk({ k: 'neu', p: m.p, s: +m.s.toFixed(3), e: +m.e.toFixed(3), h: m.h }); }
    else if (a === 'nein') { merk({ k: 'weg', p: x.p, s: +x.s.toFixed(3) }); }
    if (FI) FI.rechne();
    if (x.frei) { ziel = null; wahl = null; var auf = L.some(function (y) { return !y.ja; }); if (a === 'L' || a === 'R') { ziel = x; wahl = n; frage(); mal(); } else if (auf) zeig(i); else { frage(); mal(); } leiste(); return; }
    x.ja = true; weiter();
  }
  function tipp(e) {
    var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, M = masse(), y0 = M.h - M.kh, best = null, bd = 1e9; if (y > y0) return; if (spiel) { steh(T); knopf(); }
    var s = T + (y0 - y) / M.v;
    N.forEach(function (n) { if (n.p < B[0] || n.p > B[1] || n.e < T || n.s > T + 1.8) return; var X = xvon(n.p, M), dx = Math.max(0, X.x - x, x - X.x - X.b), dy = Math.max(0, n.s - s, s - Math.max(n.e, n.s + 0.1)) * M.v, d = dx + dy - (SW[n.p % 12] ? 1 : 0); if (d < bd) { bd = d; best = n; } });
    if (best && bd < 12) { var j = -1; L.forEach(function (z, k) { if (z.n === best && !z.ja) j = k; }); if (j >= 0) { i = j; ziel = L[j]; } else ziel = { art: '', frei: 1, n: best, s: best.s, p: best.p }; wahl = best; frage(); mal(); return; }
    var p, tr = null; for (p = B[0]; p <= B[1]; p++) { var Y = xvon(p, M); if (x >= Y.x && x < Y.x + Y.b && (SW[p % 12] || tr == null)) tr = p; } if (tr == null) return;
    ziel = { art: '', frei: 1, neu: 1, s: s, p: tr, z: { s: s, e: s + 0.3, p: tr } }; wahl = null; frage(); mal();
  }
  el.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b && !b.disabled) tat(b.dataset.a); });
  cv.addEventListener('click', tipp);
  function ziehen(e) { var r = zl.getBoundingClientRect(); ziel = null; wahl = null; T = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * dauer; var nah = -1, d = 9; if (e.type === 'pointerup') { L.forEach(function (x, j) { var z = Math.abs(x.s - T) / dauer * r.width; if (z < 12 && z < d) { d = z; nah = j; } }); if (nah >= 0) { zeig(nah); return; } } ausschnitt(); steh(T); frage(); }
  zl.addEventListener('pointerdown', function (e) { try { zl.setPointerCapture(e.pointerId); } catch (x) {} ziehen(e); }); zl.addEventListener('pointermove', function (e) { if (e.buttons) ziehen(e); }); zl.addEventListener('pointerup', ziehen);
  window.addEventListener('resize', lage);
  KTP.schliessen = function () { if (!KTP.offen) return; KTP.offen = null; cancelAnimationFrame(bild); window.removeEventListener('resize', lage); try { vid.pause(); vid.removeAttribute('src'); vid.load(); } catch (e) {} if (url) URL.revokeObjectURL(url); el.remove(); if (o.fertig) o.fertig(geaendert, K, L.filter(function (x) { return x.art === 'fehlt' && !x.ja; }).map(function (x) { return x.z; }), fneu); };
  KTP.zeig = zeig; leiste(); lage(); if (L.length) zeig(0); else { frage(); steh(N.length ? Math.max(0, N[0].s - 0.12) : 0); }
};
G.KTPruefen = KTP;
})(typeof self !== 'undefined' ? self : this);
