/* Klavier Trainer: Können (30.12.2026). Merkt sich je Stück, wo es hakt und wie gut etwas saß, alles nur auf diesem Gerät.
   Schalter S.set.stellen30 an, Rückfall ?stellen30=0, für einen Aufruf ?stellen30=1): Fehler je Stelle über mehrere Durchläufe mit Abklingen, eine Stelle dreimal sauber und dann mit dem Takt davor,
   erreichtes Tempo neben den Sternen, Karte „Zum Auffrischen“. Ohne Schalter kommt von hier nur die Reihenfolge der kniffligen Stellen (schlimmste zuerst statt der ersten drei).
   Schalter S.set.kopf30 an, Rückfall ?kopf30=0, ?kopf30=1): Zeile „Aus dem Kopf“ im Übungsbogen, für Warten und Mitspielen. Sitzt ein Ton mehrmals hintereinander, wird er blasser, kommt dann erst
   kurz vor der Linie und dann gar nicht mehr. Taste und Hände helfen erst nach kurzem Zögern, nach einem Fehler sofort. Die Zeichnung in app.js fragt je Bild nur bild().
   Speicher kt:koennen:[s1:|s2:|s3:]<Stück>: f Fehler je Hand und Anschlag [falsch, verpasst, zu früh, zu spät] in Hundertsteln, s wie oft er hintereinander saß, te bestes Tempo je Teil und Sternzahl, au letzter Stand je Teil. */
(function () {
'use strict';
var PRE = 'kt:koennen:', MAXS = 40, MAXF = 400, MAXB = 8e5, TAGE = [1, 3, 7], HK = /^[LRB]$/, SK = /^[LRB]([+-][1-6])?$/, TK = /^(all|\d{1,5}(\.\d)?)[LRB]$/;
var Q = {}, C = null, L = null;   /* C: was die App hergibt (start), L: laufende Übung */
try { location.search.replace(/[?&](stellen30|kopf30)=([01])/g, function (_, k, w) { Q[k] = w === '1'; }); } catch (e) {}
function an(k) { return !C ? false : Q[k] != null ? Q[k] : C.S.set[k] !== false; }
function dabei() { return !!C && !C.lekt() && !C.S.demo; }
function el(id) { return document.getElementById(id); }
function z(x, lo, hi) { x = +x; return isFinite(x) ? Math.max(lo, Math.min(hi, x)) : 0; }

/* ---- Speicher ---- */
function schluessel() { return PRE + C.progKey().slice(8); }   /* wie kt:prog:, jede Stufe für sich */
/* nur bekannte Felder mit geprüftem Typ, auch für Sicherungen aus fremder Hand */
function rein(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
  var r = { v: 1, am: z(o.am, 0, Date.now()), f: {}, s: {}, te: {}, au: {} }, k, h;
  for (h in o.f || {}) if (HK.test(h) && o.f[h] && typeof o.f[h] === 'object') {
    var a = [], q = o.f[h]; for (k in q) if (/^\d{1,7}$/.test(k) && Array.isArray(q[k])) a.push([k, [0, 1, 2, 3].map(function (i) { return Math.round(z(q[k][i], 0, 900)); })]);
    if (a.length > MAXF) a = a.sort(function (x, y) { return gew(y[1]) - gew(x[1]); }).slice(0, MAXF);
    if (a.length) { r.f[h] = {}; a.forEach(function (x) { r.f[h][x[0]] = x[1]; }); }
  }
  for (h in o.s || {}) if (SK.test(h) && o.s[h] && typeof o.s[h] === 'object') { var m = 0, w; for (k in o.s[h]) if (/^\d{1,7}$/.test(k) && (w = Math.round(z(o.s[h][k], 0, 5))) && ++m <= 3000) (r.s[h] = r.s[h] || {})[k] = w; }
  var n = 0; for (k in o.te || {}) if (TK.test(k) && Array.isArray(o.te[k]) && ++n < 700) r.te[k] = [0, 1, 2, 3].map(function (i) { return Math.round(z(o.te[k][i], 0, i === 3 ? 3 : 200)); });
  n = 0; for (k in o.au || {}) { var u = o.au[k]; if (TK.test(k) && u && /^\d{4}-\d\d-\d\d$/.test(u.d) && ++n < 700) { r.au[k] = { d: u.d, p: Math.round(z(u.p, 0, 100)), i: Math.round(z(u.i, 0, 3)), m: u.m === 'play' ? 'play' : 'wait' }; if (typeof u.v === 'number') r.au[k].v = Math.round(z(u.v, 0, 100)); } }
  return r;
}
function lies(k) { var o = null; try { o = rein(JSON.parse(localStorage.getItem(k) || 'null')); } catch (e) {} return o || { v: 1, am: 0, f: {}, s: {}, te: {}, au: {} }; }
function alle() { var a = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PRE) === 0) { var w = localStorage.getItem(k) || '', m = /"am":(\d+)/.exec(w); a.push({ k: k, n: w.length, am: m ? +m[1] : 0 }); } } } catch (e) {} return a.sort(function (x, y) { return x.am - y.am; }); }
/* höchstens 40 Stücke und 800 KB, die am längsten nicht geübten gehen zuerst. Ist der Speicher voll, bleibt es still beim alten Stand: Noten und Sterne gehen vor */
function schreib(k, o) {
  o.am = Date.now(); o = rein(o); var js = JSON.stringify(o), A = alle().filter(function (x) { return x.k !== k; }), sum = A.reduce(function (s, x) { return s + x.n; }, js.length), raus = [], weg = function () { var x = A.shift(); sum -= x.n; try { raus.push([x.k, localStorage.getItem(x.k)]); localStorage.removeItem(x.k); } catch (e) {} };
  while (A.length && (A.length >= MAXS || sum > MAXB)) weg();
  for (var i = 0; i < 4; i++) { try { localStorage.setItem(k, js); return true; } catch (e) { if (!A.length) break; weg(); } }
  raus.forEach(function (x) { try { localStorage.setItem(x[0], x[1]); } catch (e) {} });   /* hat nicht gereicht: nichts anderes dafür opfern */
  return false;
}
/* Sicherung einspielen: bestes Tempo gewinnt, sonst der neuere Stand */
function misch(hier, datei) {
  var a = rein(hier), b = rein(datei), k, h; if (!b) return a; if (!a) return b; var neu = b.am > a.am;
  for (h in b.f) if (neu || !a.f[h]) a.f[h] = b.f[h];
  for (h in b.s) if (neu || !a.s[h]) a.s[h] = b.s[h];
  for (k in b.te) a.te[k] = a.te[k] ? a.te[k].map(function (x, i) { return Math.max(x, b.te[k][i]); }) : b.te[k];
  for (k in b.au) if (!a.au[k] || b.au[k].d > a.au[k].d) a.au[k] = b.au[k];
  a.am = Math.max(a.am, b.am); return a;
}

/* ---- Teil eines Stücks: über seinen Anfang in Sekunden, damit eine neue Einteilung nichts verwechselt ---- */
function teilKey(o, sec, hand) {
  if (sec < 0) return 'all' + hand; var s = C.SEC()[sec]; if (!s) return ''; var k, b = null;
  for (k in o) if (k.slice(-1) === hand && k.slice(0, 3) !== 'all') { var d = Math.abs(parseFloat(k) - s.s); if (d <= 2 && (!b || d < b[1])) b = [k, d]; }
  return b ? b[0] : s.s.toFixed(1).replace('.0', '') + hand;
}
function teilNr(k) { if (k.slice(0, 3) === 'all') return -1; var S = C.SEC(), t = parseFloat(k), i, b = null; for (i = 0; i < S.length; i++) { var d = Math.abs(S[i].s - t); if (d <= 2 && (!b || d < b[1])) b = [i, d]; } return b ? b[0] : null; }
function heute(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function tageHer(d) { var a = d.split('-'), b = heute().split('-'); return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 864e5); }

/* ---- Knifflige Stellen ---- */
var ART = ['falscher Ton', 'verpasst', 'zu früh', 'zu spät'];
function gew(a) { return a[0] + a[1] + 0.5 * (a[2] + a[3]); }
/* E: [{t, ps, w: Gewicht dieses Durchlaufs und des Verlaufs, a: Arten, neu: jetzt daneben}]. Fenster ab jedem Fehler, so lang wie die Übung danach reicht (2,2 s).
   Gewertet wird viel Fehler und hohe Quote zugleich: 5 von 10 Griffen schlagen einen einzelnen Patzer, 3 von 3 schlagen 3 von 12 */
function schlimmste(E) {
  var c = [], i, j, aus = [];
  for (i = 0; i < E.length; i++) {
    if (!(E[i].w > 0)) continue; var F = 0, n = 0, a = [0, 0, 0, 0], neu = false;
    for (j = i; j < E.length && E[j].t <= E[i].t + 2.2; j++) { n++; F += E[j].w; if (E[j].neu) neu = true; if (E[j].a) a = a.map(function (x, q) { return x + E[j].a[q]; }); }
    if (F >= (neu ? 0.5 : 1)) c.push({ t: E[i].t, ps: E[i].ps, p: F * F / (n + 1), a: a });   /* jetzt fehlerfrei: nur zeigen, wenn es vorher mehrmals gehakt hat */
  }
  c.sort(function (x, y) { return y.p - x.p || x.t - y.t; });
  c.forEach(function (x) { if (aus.length < 3 && aus.every(function (y) { return Math.abs(x.t - y.t) > 2.2; })) aus.push(x); });
  return aus;
}

/* ---- Übung: Anfang, Fehler, Ende ---- */
function start() {
  var P = C.P; L = null; punkte(); if (!dabei() || P.mode === 'watch') return;
  L = { fa: {}, sp: C.S.speed || 1, ko: an('kopf30') && C.PS.kopf === true ? kopfNeu() : null };
  if (an('stellen30') && P.spot && P.mode === 'wait') {
    var s = P.spot; if (s.fertig || s.n == null) { if (s.fertig) { s.A = s.A0; s.B = s.B0; } s.A0 = s.A; s.B0 = s.B; s.n = 0; s.fehl = 0; s.anlauf = s.fertig = s.leise = false; }
    punkte();
  }
}
/* Zähler in der Hörleiste: drei Punkte, dann der Takt davor */
function punkte() {
  var b = el('micbar'), k = el('kkz'), s = L && C.P.spot; if (!b) return;
  if (!s || s.n == null) { if (k) k.remove(); return; }
  if (!k) { k = document.createElement('div'); k.id = 'kkz'; b.appendChild(k); }
  k.innerHTML = s.anlauf ? '<span>Jetzt mit dem Takt davor</span>' : [0, 1, 2].map(function (i) { return '<i' + (i < s.n ? ' class="on"' : '') + '></i>'; }).join('') + '<span>' + s.n + ' von 3 sauber</span>';
}
function fehler(k, art) { if (L) { var a = L.fa[k] || (L.fa[k] = [0, 0, 0, 0]); if (a[0] + a[1] < 2) a[art] += a[0] + a[1] ? 0.5 : 1; } }
/* Arten eines Anschlags in diesem Durchlauf, null wenn er saß */
function arten(j) {
  var P = C.P, e = P.ev[j], k = P.mode === 'play' ? j : e.k, a = null;
  if (P.hit[k]) { if (P.mode === 'play' && e.off != null && Math.abs(e.off) > 0.12) a = e.off < 0 ? [0, 0, 1, 0] : [0, 0, 0, 1]; }
  else if (P.mode === 'play') a = e.leer != null ? [1, 0, 0, 0] : [0, 1, 0, 0];   /* leer: hier wurde etwas gespielt, aber der falsche Ton */
  else a = L && L.fa[k] || (P.bad[k] ? [0, 1, 0, 0] : [0, 0.5, 0, 0]);   /* im Warten ohne Treffer und ohne Fehler: ging weiter, obwohl ein Ton nicht zu hören war, vielleicht hat ihn der Import erfunden */
  return a;
}
function ende(r) {   /* r: {pct, stars, sp: Tempo beim Ende}. Gibt die kniffligen Stellen zurück, weiter: die Stelle läuft gleich von selbst noch einmal */
  var P = C.P, st = an('stellen30') && dabei(), ko = an('kopf30') && dabei(), k = st || ko ? schluessel() : '', o = k ? lies(k) : null, f = st ? o.f[P.hand] || {} : null, aus = { zeilen: [] };
  var E = P.ev.map(function (e, j) {
    var a = arten(j), w = a ? gew(a) : 0, x = { t: e.t, ps: e.ps, w: w, a: a, neu: w > 0 };
    if (!st) return x;
    var c = String(Math.round(e.t * 100)), alt = f[c], m = [0, 1, 2, 3].map(function (i) { return Math.round((alt ? alt[i] * 0.6 : 0) + (a ? a[i] * 100 : 0)); });   /* jeder Durchlauf lässt Altes auf 60 % abklingen */
    if (gew(m) < 15) delete f[c]; else f[c] = m;
    x.a = m; x.w = gew(m) / 100; return x;
  });
  aus.tricky = schlimmste(E); if (ko) kopfEnde(o, aus);
  if (!st) { if (ko) schreib(k, o); L = null; return aus; }
  aus.tricky.forEach(function (q) { q.art = ART[q.a.indexOf(Math.max.apply(null, q.a))]; });
  o.f[P.hand] = f;
  if (P.spot) { schreib(k, o); if (P.mode === 'wait' && P.spot.n != null) spot(P.spot, r, aus); L = null; return aus; }
  if (C.S.focus !== P.hand) { L = null; return aus; }
  /* Tempo getrennt von den Sternen: das langsamere von Anfang und Ende zählt */
  var tk = teilKey(o.te, P.sec, P.hand), te = o.te[tk] || [0, 0, 0, 0], sp = Math.round(Math.min(L ? L.sp : 1, r.sp || 1) * 100);
  if (P.mode === 'play') { for (var i = 0; i < r.stars; i++) te[i] = Math.max(te[i], sp); } else te[3] = Math.max(te[3], r.stars);
  if (r.stars) { o.te[tk] = te; aus.tempo = P.mode === 'play'; aus.zeilen.push(r.stars + (r.stars === 1 ? ' Stern ' : ' Sterne ') + (P.mode === 'play' ? 'bei ' + sp + ' %' : 'ohne Zeitdruck')); }
  /* letzter Stand für das Auffrischen. Wer am selben Tag weiter übt, verbessert nur den Stand, die Abstände zählen ab dem Tag */
  var ak = teilKey(o.au, P.sec, P.hand), u = o.au[ak], p = Math.round(r.pct * 100), tag = heute();
  if (!u) o.au[ak] = { d: tag, p: p, i: 0, m: P.mode };
  else {
    var her = tageHer(u.d);
    if (her > 0) { aus.zeilen.push('Letztes Mal ' + u.p + ' %, heute ' + p + ' %'); u.v = u.p; if (her >= (TAGE[u.i] || 1e9)) u.i = p >= 80 ? u.i + 1 : 0; }
    u.d = tag; u.p = p; u.m = P.mode;
  }
  schreib(k, o); L = null; return aus;
}
/* Eine Stelle: dreimal sauber, dann einmal mit dem Takt davor. Ein Fehler nimmt nichts weg. Dreimal hintereinander daneben: Karte zeigen, statt endlos zu wiederholen */
function spot(s, r, aus) {
  var sauber = r.pct >= 0.999, P = C.P, txt;
  if (s.anlauf) { s.fertig = true; aus.zeilen.push(sauber ? 'Dreimal sauber und mit dem Takt davor geschafft' : 'Dreimal geschafft. Übe noch den Übergang davor'); return; }
  if (sauber) { s.n++; s.fehl = 0; } else s.fehl++;
  if (s.n >= 3) {
    var sa = P.sec >= 0 && C.SEC()[P.sec] ? C.SEC()[P.sec].s : 0, ab = Math.max(sa, s.A0 - Math.max(1.2, Math.min(4, C.beatGrid().p * 4))), da = C.S.vevents.some(function (e) { return e.t >= ab - 0.01 && e.t < s.A0 - 0.01; });
    if (!da) { s.fertig = true; aus.zeilen.push('Dreimal sauber geschafft'); return; }
    s.anlauf = true; s.A = ab; txt = 'Dreimal sauber';
  } else { if (s.fehl >= 3) { s.fertig = true; aus.zeilen.push(s.n + ' von 3 sauber'); return; } txt = s.n + ' von 3 sauber'; }
  s.leise = true; aus.weiter = true; P.combo = 0; C.hitFx(txt, sauber ? 'good' : 'meh');
  setTimeout(function () { if (P.active && P.fin && P.spot === s && el('resc').style.display !== 'flex') C.pracStart(P.sec, P.hand, P.mode, s); }, 1100);
}
/* Zusatzzeilen auf der Ergebniskarte */
function karte(aus) {
  var k = el('rkoe'), d = document.querySelector('#resc .rdets'); if (!k) { if (!d) return; k = document.createElement('div'); k.id = 'rkoe'; d.parentNode.insertBefore(k, d.nextSibling); }
  k.innerHTML = aus && !C.lekt() ? aus.zeilen.map(function (t) { return '<span>' + t + '</span>'; }).join('') : '';
}

/* ---- Aus dem Kopf ----
   s 0 und 1: volle Hilfe, 2 und 3: blass, 4: erst 0,4 s vor der Linie, 5: gar nicht. Ohne „Aus dem Kopf“ steigt s höchstens bis 2: was nur mit voller Hilfe saß, verschwindet nicht gleich */
var BLASS = [1, 1, 0.5, 0.24, 0.5, 0], ZOEG = 1200, KO = { hand: 1, a: function (n) { return n._ko ? n._ko.a : 1; }, zu: function (n) { return !!n._ko && !n._ko.licht; } };
/* In einer anderen Tonart greifen die Finger andere Tasten: was dort sitzt, zählt für sich */
function kopfHand() { var k = C.S.tonK || 0; return C.P.hand + (k ? (k > 0 ? '+' : '') + k : ''); }
function kopfNeu() {
  var P = C.P, S = C.S, s = lies(schluessel()).s[kopfHand()] || {}, E = P.ev.map(function (e, j) { return { t: e.t, k: P.mode === 'play' ? j : e.k, s: s[Math.round(e.t * 100)] || 0, a: 1, licht: true, hilf: false, ab: 0, war: false }; });
  S.notes.forEach(function (n) { n._ko = null; });
  P.ev.forEach(function (e, j) { S.vevents[e.k].idx.forEach(function (i) { S.vnotes[i]._ko = E[j]; }); E[j].a = soll(E[j], -1e9); E[j].licht = E[j].s < 2; });
  KO.hand = handZiel(E[0]); return { E: E, lo: 0, t: -1 };
}
/* Hände: solange die Noten nur blasser sind, werden auch sie nur blasser */
function handZiel(e) { return !e || e.licht ? 1 : e.s < 4 ? BLASS[e.s] : 0; }
function soll(e, t) { return e.war || e.hilf || e.s < 2 ? 1 : e.s === 4 && t < e.t - 0.4 * (C.S.speed || 1) ? 0 : BLASS[e.s]; }
/* einmal je Bild vor dem Zeichnen, legt nichts neu an */
function bild(t, dt) {
  if (!L || !L.ko) return null; var K = L.ko, E = K.E, bis = t + (C.S.set.fall || 2.2) + 0.5, i, e, z0, naechst = null, ruhe = true;
  if (t < K.t - 0.5) K.lo = 0; K.t = t; while (K.lo < E.length && E[K.lo].t < t - 12) K.lo++;
  for (i = K.lo; i < E.length && E[i].t < bis; i++) {
    e = E[i]; z0 = soll(e, t); e.a += (z0 - e.a) * (1 - Math.exp(-dt * (z0 > e.a ? 16 : 9))); if (Math.abs(z0 - e.a) < 0.01) e.a = z0; else ruhe = false;
    e.licht = e.war || e.hilf || e.s < 2; if (!naechst && !e.war) naechst = e;
  }
  z0 = handZiel(naechst); KO.hand += (z0 - KO.hand) * (1 - Math.exp(-dt * (z0 ? 10 : 4))); if (Math.abs(z0 - KO.hand) < 0.02) KO.hand = z0; else ruhe = false;
  if (!ruhe) C.dirty(); return KO;
}
/* auch zwischen den Bildern: saß der Ton, zögert jemand, ging etwas daneben? */
function tick() {
  if (!L || !L.ko || C.P.fin) return; var P = C.P, E = L.ko.E, t = C.T(), i, e, neu = false, wart = P.mode === 'wait', jetzt = performance.now(), sp = C.S.speed || 1;
  for (i = L.ko.lo; i < E.length && E[i].t < t + 1.5; i++) {
    e = E[i]; if (e.war) continue;
    if (P.hit[e.k]) { e.war = neu = true; continue; }
    if (e.hilf) continue;
    if (P.bad[e.k]) { e.hilf = neu = true; if (E[i + 1] && !E[i + 1].war) E[i + 1].hilf = true; }   /* die Hilfe kommt für diese Stelle zurück, also auch für den Griff danach */
    else if (wart ? C.M.i === e.k && C.M.E.length && C.v.paused && t >= e.t - 0.05 : t > e.t + 0.3 * sp) { if (!wart || e.ab && jetzt - e.ab > ZOEG) e.hilf = neu = true; else if (!e.ab) e.ab = jetzt; }
    if (e.hilf && wart && C.M.i === e.k && C.M.E.length && !P.bad[e.k] && e.s > 2) C.micShow(C.M.E, null, '', 'Spiele die leuchtenden Tasten');
  }
  if (neu) C.dirty();
}
/* Hörleiste: Notennamen erst nennen, wenn die Hilfe da ist */
function geheim(k) { if (!L || !L.ko || C.P.mode !== 'wait') return false; var e = L.ko.E[k - C.P.k0]; return !!e && e.s > 2 && !e.war && !e.hilf && !C.P.bad[k]; }
function kopfEnde(o, aus) {
  var P = C.P, K = L && L.ko, sh = kopfHand(), s = o.s[sh] || (o.s[sh] = {}), n = 0;
  P.ev.forEach(function (e, j) {
    var k = P.mode === 'play' ? j : e.k, c = Math.round(e.t * 100), q = K && K.E[j], w = s[c] || 0;
    if (!P.hit[k]) w = 0;                              /* daneben: beim nächsten Mal wieder voll zu sehen */
    else if (!q) w = Math.max(w, Math.min(w + 1, 2));
    else if (q.hilf && w > 1) w--;                     /* saß erst mit Hilfe: eine Stufe zurück */
    else { if (q.s === 5) n++; w = Math.min(w + 1, 5); }
    if (w) s[c] = w; else delete s[c];
  });
  if (K) aus.zeilen.push(n ? 'Davon aus dem Kopf: ' + Math.max(1, Math.round(n / P.ev.length * 100)) + ' %' : 'Noch alles mit Hilfe. Was mehrmals sitzt, wird blasser');
}

/* ---- Übungsbogen: Tempo unter den Sternen, Karte „Zum Auffrischen“ ---- */
var HT = { R: 'rechte Hand', L: 'linke Hand', B: 'beide Hände' };
function tempo(o, sec, hand, n) { var te = o.te[teilKey(o.te, sec, hand)]; return !te || !n ? '' : te[n - 1] ? 'bei ' + te[n - 1] + ' %' : te[3] >= n ? 'ohne Zeitdruck' : ''; }
function auffrischen(o) {
  var a = [], k, da = {};
  for (k in o.au) { var u = o.au[k], her = tageHer(u.d), s = teilNr(k), neu = her === 0 && u.v != null; if (s == null || !(neu || her >= (TAGE[u.i] || 1e9))) continue; a.push({ s: s, h: k.slice(-1), u: u, her: her, neu: neu }); }
  /* höchstens zwei am Tag, aus verschiedenen Teilen: heute schon Aufgefrischtes behält seinen Platz, sonst rückt sofort das nächste nach und es fühlt sich wie Schulden an. Offen ist zuerst das schwächste dran */
  a.sort(function (x, y) { return y.neu - x.neu || x.u.p - y.u.p || x.s - y.s; });
  return a.filter(function (x) { if (da[x.s]) return false; da[x.s] = 1; return true; }).slice(0, 2).sort(function (x, y) { return x.neu - y.neu; });
}
function bogen() {
  var alt = el('kauf'); if (alt) alt.remove();
  kopfZeile();
  if (!an('stellen30') || !dabei()) return;
  var o = lies(schluessel());
  Array.prototype.forEach.call(document.querySelectorAll('#plist .stp'), function (b) { var t = tempo(o, +b.dataset.s, b.dataset.h, C.starsOf(+b.dataset.s, b.dataset.h)); if (t) { var e = document.createElement('small'); e.className = 'ktp'; e.textContent = t; b.appendChild(e); } });
  var A = auffrischen(o), h = el('pmodes'); h = h && h.previousElementSibling; if (!A.length || !h) return;
  var d = document.createElement('div'); d.id = 'kauf';
  d.innerHTML = '<h4>Zum Auffrischen</h4>' + A.map(function (x) {
    return '<button type="button" data-s="' + x.s + '" data-h="' + x.h + '" data-m="' + x.u.m + '"' + (x.neu ? ' class="neu"' : '') + '><b>' + (x.s < 0 ? 'Ganzes Stück' : 'Teil ' + (x.s + 1)) + ', ' + HT[x.h] + '</b><small>' + (x.neu ? 'Letztes Mal ' + x.u.v + ' %, heute ' + x.u.p + ' %' : 'Letztes Mal ' + x.u.p + ' %, ' + (x.her === 1 ? 'gestern' : 'vor ' + x.her + ' Tagen')) + '</small></button>';
  }).join('');
  h.parentNode.insertBefore(d, h);
  Array.prototype.forEach.call(d.querySelectorAll('button'), function (b) { b.onclick = function () { C.pracStart(+this.dataset.s, this.dataset.h, this.dataset.m); }; });
}

function kopfZeile() {
  var r = el('rowkopf'), nach = el('pmhelp'), da = an('kopf30') && dabei() && C.PS.mode !== 'watch'; if (!da || !nach) { if (r) r.remove(); return; }
  if (!r) {
    r = document.createElement('div'); r.className = 'set'; r.id = 'rowkopf';
    r.innerHTML = '<label>Aus dem Kopf<small>Was mehrmals sitzt, wird blasser und verschwindet. Stockst du, kommt die Hilfe zurück</small></label><button type="button" class="sw" id="pkopf" aria-label="Aus dem Kopf"></button>';
    nach.parentNode.insertBefore(r, nach.nextSibling); el('pkopf').onclick = function () { C.PS.kopf = C.PS.kopf !== true; C.savePS(); this.classList.toggle('on', C.PS.kopf); };
  }
  el('pkopf').classList.toggle('on', C.PS.kopf === true);
}

window.KTKoennen = { init: function (c) { C = c; }, an: an, start: start, stopp: function () { L = null; punkte(); }, fehler: fehler, ende: ende, bild: bild, tick: tick, geheim: geheim, karte: karte, bogen: bogen, rein: rein, misch: misch, schlimmste: schlimmste };
})();
