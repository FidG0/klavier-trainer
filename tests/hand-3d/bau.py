"""Baut kthand3d.js: Bewegung aus kthandweich.js, Gelenke aus modell.js, Zeichnen aus zeichnen.js.
Nach jeder Änderung an der Bewegung in kthandweich.js neu laufen lassen, damit beide Hände gleich spielen: python3 tests/hand-3d/bau.py"""
import os, re
HIER = os.path.dirname(os.path.abspath(__file__)); APP = os.path.join(HIER, '..', '..')
lies = lambda *p: open(os.path.join(*p), encoding='utf-8').read()
w, m, z = lies(APP, 'kthandweich.js'), lies(HIER, 'modell.js'), lies(HIER, 'zeichnen.js')


TREFF = '''  /* Nachstellen gegen die Glättung (sie verwischt schnelle Läufe). Je Ton einmal: was fehlt dem Finger im Augenblick des Anschlags bis zu seiner Taste? Dieser feste Rest (dazu der beim Loslassen)
     schwillt vor dem Ton an und danach wieder ab. Jedes Bild neu zu zielen träfe genauso gut, die Finger zuckten aber dreimal so stark (gemessen mit ruhe.js) */
  function rest(P, i, f, c, en) {
    var V = i.kh / i.kw, r = c.nst; if (r && Math.abs(r[2] / V - 1) < 0.02) return r; var A = messe(P, i, f, c, c.s), E = en > c.s + 0.05 ? messe(P, i, f, c, en) : A; return (c.nst = [A, E, V]);
  }
  function messe(P, i, f, c, T) {
    var o = glatt(P, { t: T, w: i.w, kw: i.kw, kt: i.kt, kh: i.kh, SX: i.SX }), q = o.P[f], y0 = q.yaw, c0 = q.c, sd = P.sd, k = o.k, cr = Math.cos(o.rot), sr = Math.sin(o.rot), m = i.SX(c.u), w = i.kw * (c.bl ? 0.26 : 0.36), H = 0.01; setTilt(o.tilt);
    function an(y, z) { return tipAt(f, { yaw: y, c: z, up: q.up }, o.roll); }
    if (!f) ymx(c);
    for (var n = 0; n < 5; n++) {
      var p = an(q.yaw, q.c), b = p[1] * CT, X = o.x + sd * k * (p[0] * cr + b * sr), Y = o.y - k * (b * cr - p[0] * sr), ex = (cl(X, m - w, m + w) - X) * sd / k, ey = -(cl(Y, i.kt + i.kh * 0.16, i.kt + i.kh * (c.bl ? 0.60 : 0.92)) - Y) / k, e = ex * cr - ey * sr, g = (ex * sr + ey * cr) / CT;
      if (Math.abs(e) + Math.abs(g) < 0.004) break;
      var a1 = an(q.yaw + H, q.c), b1 = an(q.yaw, q.c + H), A = (a1[0] - p[0]) / H, C = (a1[1] - p[1]) / H, B = (b1[0] - p[0]) / H, G = (b1[1] - p[1]) / H, p1 = A * A + C * C + 0.02, r1 = B * B + G * G + 0.02, s1 = A * B + C * G, u1 = A * e + C * g, v1 = B * e + G * g, de = p1 * r1 - s1 * s1;
      q.yaw = cl(q.yaw + (u1 * r1 - v1 * s1) / de, YMIN[f] - HP.uber, YMAX[f] + HP.uber); q.c = cl(q.c + (v1 * p1 - u1 * s1) / de, Math.min(c0, 0.16), f ? HP.fmax : DMU || HP.dmax); }
    return [cl(q.yaw - y0, -HP.rmax, HP.rmax), cl(q.c - c0, -0.4, 0.4)];
  }
  function hand(P, i) {
    var o = glatt(P, i), t = i.t, W = [], f, n; if (!HP.tvor || !HP.weich) return o;
    for (f = 0; f < 5; f++) {
      var L = P.F[f], j = find(L, t), y = 0, c = 0; W[f] = 0;
      for (n = Math.max(0, j - 1); n <= j + 1; n++) if (L[n]) {   /* zwei Töne kurz hintereinander: der alte Rest geht genau so schnell, wie der neue kommt */
        var q = L[n], v = L[n - 1], z = L[n + 1], ve = Math.min(HP.tvor, v ? Math.max(0.05, q.s - v.s) : 9), na = Math.min(HP.tnach, z ? Math.max(0.05, z.s - q.s) : 9), en = Math.max(q.s, Math.min(q.e, z ? z.s - na : 1e9));
        var h = t < q.s ? ss((t - q.s + ve) / ve) : 1 - ss((t - en) / na); if (h > 0) { var r = rest(P, i, f, q, en), x = en > q.s + 0.05 ? ss((t - q.s) / (en - q.s)) : 0; y += (r[0][0] + (r[1][0] - r[0][0]) * x) * h; c += (r[0][1] + (r[1][1] - r[0][1]) * x) * h; W[f] = Math.max(W[f], h); } }
      o.P[f].yaw += y; o.P[f].c = cl(o.P[f].c + c, 0, f ? HP.fmax : DMU || HP.dmax);
    }
    /* wer gerade nicht spielt, macht dem nachgestellten Nachbarn Platz, sonst liegen zwei Finger übereinander */
    setTilt(o.tilt); for (n = 0; n < 2; n++) for (f = 1; f < 4; f++) { var a = tipAt(f, o.P[f], 0), b = tipAt(f + 1, o.P[f + 1], 0), lk = HP.luft * 0.6 - (b[0] - a[0]), fa = 1.02 - W[f], fb = 1.02 - W[f + 1]; if (lk > 0) { lk *= Math.min(1, 1.5 * Math.max(fa, fb)) / (fa + fb); o.P[f].yaw -= lk * fa / Math.max(0.5, a[1] - J0[f][0][1]); o.P[f + 1].yaw += lk * fb / Math.max(0.5, b[1] - J0[f + 1][0][1]); } }
    return o;
  }
'''


# Untersetzen in zwei Fassungen (26.12., Auftrag „Untersetzen wie beim Klavierlehrer“), nur ein Stellwert für den Bau, kein Schalter in der App:
#   A „Daumen ganz unter der Hand“: der Daumen darf weit unter die Handfläche (ymu 0,60), von oben wirkt die Hand kurz vierfingrig.
#   B „Daumenkuppe bleibt sichtbar“: der Daumen setzt nur bis an die Handkante unter (ymu kleiner), die Hand gleitet weiter und das Handgelenk dreht mit (udreh).
# Werte je Fassung: unter (wie weit die Hand beim Daumenton schon ist), utk (bis zu welcher Richtung der Daumen untersetzt, Ruhe ist -0,40, 0,60 liegt tief unter der Handfläche),
# ueber (Übersetzen: wie weit die Hand beim Daumenton schon unterwegs ist; 0,3 nimmt der Hand den Ruck, der Daumen liegt dafür beim Anschlag schon halb unter der Hand),
# utc (Beugung des Daumens beim Untersetzen, 0 = wie sonst),
# 27.12. utc und dmu (nur A): am Wechsel beugt sich der Daumen stärker (Ziel utc 0,9, Grenze dmu 1,0 statt dmax 0,65), damit die Kuppe hinter der Knöchellinie unter der Handfläche bleibt und nicht zwischen Zeige- und Mittelfinger hervorschaut.
# ubz (nur A): nach dem Untersatz streckt sich der Daumen in 0,12 s wieder, bevor er seitlich hervorkommt (sonst erscheint zuerst ein gebeugter Knubbel am Handrand). unterT (A 0,10, B 0,15): ab diesem Tempo je Ton wird untergesetzt statt gesprungen.
# udreh (zusätzliche Drehung des Handgelenks beim Untersatz, im Bogenmaß), ukw (wie stark die Griffsuche die Hand nachrückt, damit der Daumen nicht weiter als utk untersetzen muss). ymu 0,60 ist die Grenze des Daumens an einem Wechsel, sonst gilt YMAX[0] aus modell.js.
VARIANTEN = {'A': ('0.8', '0.60', '0', '0', os.environ.get('KT_UTC', '0.9'), os.environ.get('KT_UEBER', '0'), os.environ.get('KT_DMU', '1.0'), os.environ.get('KT_UBZ', '0.12'), os.environ.get('KT_UNTERT', '0.10')), 'B': ('1.0', '-0.30', '0.20', '30', '0', '0', '0', '0', '0.15')}
# Vorgabe A (27.12., Empfehlung des Hauptfadens, der Eigentümer wählt am Film): Die Hand gleitet ruhig (Ruck am Wechsel C-Dur 0,15 statt 0,29), der Daumen liegt rund 0,5 s ganz unter der Hand.
# B bleibt mit KT_VARIANTE=B baubar: Von oben sieht man die Daumenkuppe an der Handkante (Regel vom 25.12. „kein Anschlag ohne sichtbare Fingerkuppe“), die Hand ruckt dafür fast wie ohne Untersetzen.
VAR = VARIANTEN[os.environ.get('KT_VARIANTE', 'A')]
# Runde 7 (27.12., nur A): der Daumen ist beim Wechsel kürzer verdeckt, ohne dass die Hand schneller fährt (Messung tests/hand-3d/lauf.js).
#   ueber 0 (VARIANTEN): vor dem Übersetzen spielt der Daumen sichtbar neben der Hand und ohne die starke Beugung (utc gilt nur noch für den Untersatz, c.ub 1).
#   ulag 0,30: der Finger, der übersetzt, greift selbst hinüber (eigene Lage c.rt wie beim Daumen), die Hand muss bis zu seinem Ton weniger weit. uwe 0,06: der übersetzte Daumen hält die Hand nur kurz fest, sie gleitet früher los.
#   unterH 0,02 und uaus 0,20: sobald der Finger unten ist, lässt der Daumen los und kommt in 0,20 s seitlich hervor (vorher 0,06 s Halten, dann bis 0,44 s).
#   Mit 0,14 s war der Daumen zu hastig: größter Ruck der Daumenkuppe rechts im Lehrstück 0,207 (heute 0,133, Vorgänger 0,105), die Werkbank urteilte SCHLECHTER. Mit 0,20 s: 0,164.
#   unach (Dauer, in der die Lage des Daumens nach dem Wechsel zurück zur gewöhnlichen wechselt) steht wieder auf 0,34: mit 0,20 stieg ruhe.js beim Sprung-Stück (weite Übersätze links) auf Finger max 0,211
#   (Vorgänger 0,175), mit 0,34: 0,181 und Daumenkuppe im Lehrstück 0,124. Kostet 0,02 s verdeckt beim Übersetzen.
#   utn 0,20 und uvor 0,24: der Daumen taucht erst in den letzten 0,2 s vor seinem Ton unter (vorher ab 0,44 s). uauf 0,15: nach seinem Anschlag streckt er sich wieder, während die Hand über ihn rückt.
# NEU je Fassung: (Stellwerte, unterH, uvor, unach). B bleibt wie vorher.
NEU = {'A': ('ulag: ' + os.environ.get('KT_ULAG', '0.30') + ', uwe: ' + os.environ.get('KT_UWE', '0.08') + ', uwu: ' + os.environ.get('KT_UWU', '0') + ', utn: ' + os.environ.get('KT_UTN', '0.20') + ', uaus: ' + os.environ.get('KT_UAUS', '0.20') + ', uauf: ' + os.environ.get('KT_UAUF', '0.15') + ',', '0.02', os.environ.get('KT_UVOR', '0.24'), os.environ.get('KT_UNACH', '0.34')),
       'B': ('ulag: 0, uwe: 0, uwu: 0, utn: 0, uaus: 0, uauf: 0,', '0.06', '0.42', '0.34')}[os.environ.get('KT_VARIANTE', 'A')]


# Runde 10 (27.12., nur A): schneller Lauf mit Übersätzen kurz nacheinander (Minutenwalzer rechts 19,0 bis 20,7 s). Stellwerte zum Probieren: KT_ULT, KT_ULH, KT_ULX, KT_ULDREH, KT_ULM.
LAUF = ('ulT: ' + os.environ.get('KT_ULT', '0.16') + ', ulH: ' + os.environ.get('KT_ULH', '0.05') + ', ulx: ' + os.environ.get('KT_ULX', '0.12') + ', uldreh: ' + os.environ.get('KT_ULDREH', '0.15') + ', ulM: ' + os.environ.get('KT_ULM', '0.30') + ',') if os.environ.get('KT_VARIANTE', 'A') == 'A' else 'ulT: 0, ulH: 0, ulx: 0, uldreh: 0, ulM: 0,'


def teil(s, a, b):
    i = s.index(a)
    return s[i:s.index(b, i)]


kopf, rest = m.split('/*KOPF*/\n')[1].split('/*PITS*/\n')
grenzen, knochen = rest.split('/*KNOCHEN*/\n')
klemme = teil(w, '  function cl(v, a, b)', '  /* Ziel (x, y')
hp = re.search(r'  var HP = \{.*?\};', w, re.S).group(0)
for a, b in [('tilt: TILT', 'tilt: -0.34'), ('u: 2.9,', 'u: 2.70,'), ('fmax: 0.80', 'fmax: 0.86'), ('mitk: 0,', 'mitk: 0.50,'), ('dip: 0.24', 'dip: 0.40'), ('druck: 0.34', 'druck: 0.22'), ('lift: 0.50', 'lift: 0.26'), ('nick: 0.03', 'nick: 0.06'), ('lamY: 20000', 'lamY: 90000'), ('cap: 40', 'cap: 70'), ('uweg: .07, umax: .25', 'uweg: .10, umax: .32'), ('frueh: 0.012', 'frueh: 0.02'), ('eng: 0.15', 'eng: 0.01'), ('luft: 0.24', 'luft: 0.25'), ('frei: 0.2,', 'frei: 0.3,'), ('arm: 0.36', 'arm: 0.32'), ('unter: 0,', 'unter: ' + os.environ.get('KT_UNTER', VAR[0]) + ','), ('ueber: 0,', 'ueber: ' + VAR[5] + ','), ('unterT: 0.15,', 'unterT: ' + VAR[8] + ','), ('ymu: 0, utk: 0, ukw: 0, udreh: 0, utc: 0, dmu: 0, ubz: 0,', 'ymu: 0.60, utk: ' + VAR[1] + ', ukw: ' + VAR[3] + ', udreh: ' + VAR[2] + ', utc: ' + VAR[4] + ', dmu: ' + VAR[6] + ', ubz: ' + VAR[7] + ','), ('ulag: 0, uwe: 0, uwu: 0, utn: 0, uaus: 0, uauf: 0,', NEU[0]), ('unterH: 0.06,', 'unterH: ' + NEU[1] + ','),
             ('ulT: 0, ulH: 0, ulx: 0, uldreh: 0, ulM: 0,', LAUF),
             ('c0: [0.36, 0.34, 0.32, 0.34, 0.36]', 'c0: [0.34, 0.36, 0.38, 0.40, 0.36]'),
             ('c1: [0.50, 0.62, 0.62, 0.62, 0.58]', 'c1: [0.40, 0.50, 0.55, 0.53, 0.44]')]:
    assert a in hp, a
    hp = hp.replace(a, b)
# Runde 8 (27.12., nur A), weiter Griff: weitG 1 nimmt die Drehung zum spielenden Finger im gehaltenen Griff auch aus der Grundbahn (vorher kippte die Hand beim Daumenton im Griff um 11 Grad zurück, Für Elise links 2,9 s: 8 Grad),
#   weit bleibt 0,45 (weitM 0,50): 13,0 Grad in lehrer.js (vorher 10,1). Stärker gemessen und verworfen: 0,47 gibt 13,8 Grad, aber ruhe.js Brindisi Finger max 0,118 auf 0,128; 0,50 gibt 15,0 Grad, aber Entertainer 0,120 auf 0,147 (links 13,5 s, Ringfinger).
#   weitS 8,3: nacheinander angeschlagene Töne, die weiter auseinander liegen (ab der Dezime), sind kein Griff (Air rechts 85,3 s: der Daumen spielt 9 Tasten unter dem gehaltenen kleinen Finger, die Hand blieb oben). Zusammen angeschlagene Dezimen bleiben ein Griff.
#   Gemessen und verworfen: weitM 0,55 dazu (Prelude A verliert einen Ton: sofort 99,4 auf 98,8), Töne im Griff in der Griffbahn doppelt gewichten (16,1 Grad, aber Rach 0,87 auf 0,89 Grad je Bild und derselbe Ton), weitL 32 (kreuzt 0,28 %).
A = os.environ.get('KT_VARIANTE', 'A') == 'A'
hp = hp.replace('hz: 60 }', 'hz: 60, uvor: ' + NEU[2] + ', unach: ' + NEU[3] + ', unachT: 0.45, tvor: 0.18, tnach: 0.18, dweg: 0.14, dluft: 0.38, rmax: 0.18, uber: 0.02, runden: 6, weit: ' + os.environ.get('KT_WEIT', '0.45') + ', weitM: 0.50, weitL: ' + os.environ.get('KT_WEITL', '64') + ', offen: ' + os.environ.get('KT_OFFEN', '0') + ', weitG: ' + os.environ.get('KT_WEITG', '1' if A else '0') + ', weitK: ' + os.environ.get('KT_WEITK', '1' if A else '0') + ', weitS: ' + os.environ.get('KT_WEITS', '8.3' if A else '0') + ', ubr: ' + (os.environ.get('KT_UBR', '0.6') if A else '0') + ', udl: ' + os.environ.get('KT_UDL', '0') + ' }')
plan = teil(w, '  function restTip(f, c)', '  /* ---- Zeichnen ---- */')
# Vorbild: die mittleren Finger bleiben fast parallel, auch wenn der kleine Finger weit greift; gespielt wird etwas tiefer in den Tasten
# Lehrer-Haltung (26.12.): im Oktavgriff zieht der kleine Finger die mittleren kaum mit (0,10 statt 0,30) und darf vom Ringfinger weit abstehen (0,62 statt 0,34):
# gespreizt wird nur mit den Fingern, die greifen. eng 0,01 statt 0,10: Nachbarfinger dürfen parallel stehen, den Abstand der Kuppen hält HP.luft. dluft 0,38 statt 0,55: der freie Daumen liegt an.
# Weiter Griff (27.12., REGELN.md H9): „offen“ 0..1 misst, wie weit Zeige- und kleiner Finger auseinander greifen (ab 0,55 im Bogenmaß, enge Lage liegt bei 0,15 bis 0,35 und bleibt unberührt).
# Dann zieht der Zeigefinger den Mittelfinger nicht mehr mit und darf weiter von ihm abstehen (0,20 auf 0,36): Mittel- und Ringfinger bleiben locker beieinander, statt den Fächer gleichmäßig aufzufüllen.
# HP.offen ist die Stärke dieser Regel und steht auf 0 (aus): Mit 1 blieben Mittel- und Ringfinger im Fächer beisammen (Für Elise 12,9 s: 16° auf 6°), der Mittelfinger schnappte dafür bei Sprüngen um
# (Werkbank Minutenwalzer links Ruckmax 0,285 auf 0,381, „SCHLECHTER“). Versuch: KT_OFFEN=0.35 python3 tests/hand-3d/bau.py (12°, Ruck in der Probe ohne Browser wie vorher, in der Werkbank noch nicht gemessen).
for a, b in [('sd2 += wg * (O[g2].yaw - RU[g2])', 'sd2 += wg * (g2 === 4 ? 0.10 : g2 === 1 ? 0.55 * (O[1].yaw < RU[1] ? 1 - offen : 1) : 1) * (O[g2].yaw - RU[g2])'),
             ('if (HP.folg) { var DY = [];', 'var offen = HP.weit ? HP.offen * ss((O[4].yaw - O[1].yaw - 0.55) / 0.3) : 0; if (HP.folg) { var DY = [];'),
             ('cl(0.55 + ry[2] - v, 0.55, 0.86)', 'cl(0.46 + ry[2] - v, 0.46, 0.82)'),
             # höchstens so weit stehen Nachbarfinger auseinander, wer frei ist, schließt auf (Prüfer 25.12.: Lücke zwischen Mittel- und Ringfinger)
             ('    /* dasselbe für die Kuppen', '''    for (z2 = 0; z2 < 2; z2++) for (f = 1; f < 4; f++) { var zu = O[f + 1].yaw - O[f].yaw - (f === 3 ? 0.62 : f === 1 ? 0.20 + 0.16 * offen : 0.20); if (zu > 0) { zu *= Math.min(1, 1.5 * Math.max(fw[f], fw[f + 1])); O[f].yaw += zu * fw[f] / (fw[f] + fw[f + 1]); O[f + 1].yaw -= zu * fw[f + 1] / (fw[f] + fw[f + 1]); } }
    /* dasselbe für die Kuppen'''),
             # mehr Runden: nach den Griffen holt die Hand selbst nach, was ein Finger nicht erreicht, statt dass er sich verrenkt
             ('it < 7', 'it < 6 + HP.runden'), ('it === 6', 'it === 5 + HP.runden'),
             # greifen andere Finger über den Daumen, tritt er zwischen seinen Tönen zur Seite, statt unter der Hand zu verschwinden
             ('    var ld = 0.34 -', '''    var wz = TA[0], ut = Math.max(wz[1] && wz[1].ub ? ss((t - wz[1].s + (wz[2] < HP.unachT ? 0.42 : HP.uvor)) / ((wz[2] < HP.unachT ? 0.42 : HP.uvor) * 0.6)) : 0, wz[0] && wz[0].ub ? 1 - ss((t - wz[0].e) / (wz[2] < HP.unachT ? 0.34 : HP.unach)) : 0), br = HP.ubr && wz[0] && wz[0].ub === 2 && wz[1] && wz[2] < HP.ubr ? ss((wz[1].s - t) / HP.dweg) : 0, du = (1 - ut) * ss(wz[0] ? (t - wz[0].e) / HP.dweg : 1) * ss(wz[1] ? (wz[1].s - t) / HP.dweg : 1), dz = O[0].yaw - Math.max(YMIN[0], O[1].yaw - (HP.dluft - (HP.dluft - HP.udl) * br)); if (du > 0 && dz > 0) O[0].yaw -= dz * du;
    var ld = 0.32 - Math.max(0, 0.32 - HP.udl) * br -'''),
             # Runde 8 (27.12., nur A, HP.ubr 0,6 und HP.udl 0): Nach dem Übersetzen schnippte der Daumen weit zur Seite und wanderte wieder zurück (C-Dur abwärts 5,95 bis 6,15 s). Ursache: Der Zeigefinger greift
             # dort noch zum Daumen hin (die Hand gleitet nach), und der freie Daumen hielt zu ihm den vollen Abstand (dluft 0,38 und die 0,32 darunter), genau in der Lücke zwischen zwei Wechseln.
             # Folgt der nächste Daumenton in weniger als HP.ubr Sekunden, hält er jetzt nur noch HP.udl Abstand (br läuft bis zum nächsten Daumenton stetig aus): er kommt hervor und bleibt neben dem Zeigefinger.
             # weiter Weg ohne gedrückten Finger: Hand hebt ab und schließt sich leicht
             ('ld *= Math.min(1, 1.5 * Math.max(fw[0], fw[1]))', 'ld *= (1 - ut) * Math.min(1, 1.5 * Math.max(fw[0], fw[1]))'),
             ('    return { P: O, pr: pr, gl: gl, x: x, y: y, k: u,', '''    var flug = ss(Math.abs(vx) / 24) * (1 - Math.max(E[0], E[1], E[2], E[3], E[4])); if (flug > 0) { for (f = 0; f < 5; f++) O[f].yaw += (YAW0[f] * 0.8 - O[f].yaw) * (f ? 0.5 : 0.5) * flug; for (f = 1; f < 5; f++) O[f].c += (0.60 - O[f].c) * 0.7 * flug; y -= 0.30 * i.kw * flug; u *= 1 + 0.035 * flug; }
    return { flug: flug, P: O, pr: pr, gl: gl, x: x, y: y, k: u,'''),
             # zwischen zwei Tönen schließt sich die Hand, die Finger spreizen erst kurz vor dem Anschlag wieder auf
             ('Math.min(0.60, Math.max(0.07, gap * 0.95))', 'Math.min(f ? 0.40 : 0.44, Math.max(0.07, gap * 0.8))'), ('var Tn = Math.min(0.60,', 'var Tn = Math.min(f ? 0.40 : 0.44,'),
             # Griffe so suchen, dass der Daumen neben dem Zeigefinger zu sehen bleibt
             ('v += w * (20 * ex * ex', 'v += w * ((c.f ? 0 : c.rt ? HP.ukw * Math.pow(Math.max(0, q[0] - HP.utk), 2) : 1.5 * Math.pow(Math.max(0, q[0] + 0.45), 2)) + 20 * ex * ex'),
             # Handgelenk dreht sichtbar zum spielenden Finger (im Vorbild rund 15 Grad) und gibt beim Halten langsam nach
             ('(c.f - 2) * 0.06', '(c.f - 2) * 0.10'), ('smooth(w, [r], 60000)', 'smooth(w, [r], 6000)'),
             ('0.010 * Math.sin(tw * 1.15 + 2 * sd)', '0.022 * Math.sin(tw * 1.15 + 2 * sd)'), ('(0.035 + 0.035 * idle)', '(0.06 + 0.02 * idle)'), ('(0.035 + 0.035 * (1 - lin(P, P.ten, T)))', '(0.06 + 0.02 * (1 - lin(P, P.ten, T)))'),
             # Daumen auf schwarzer Taste weiter vorn, sonst verschwindet er hinter dem Zeigefinger
             ('(c.f % 4 ? 0.46 : 0.52)', '(c.f ? c.f < 4 ? 0.46 : 0.52 : 0.60)'), ('c.bl ? 0.54 : 0.93', 'c.bl ? (f ? 0.54 : 0.61) : 0.93'),
             ('(c.mb ? 0.20 : 0.60) : 0.74', '(c.mb ? 0.20 : 0.46) : 0.62'),
             # Die Glättung verwischt schnelle Läufe: danach wird jeder spielende Finger um den Rest nachgestellt, der bis zu seiner Taste fehlt (Prüfer 25.12.: „zu späte Töne“)
('  function hand(P, i) {', TREFF + '  function glatt(P, i) {'),
             # der Daumen hat die weitesten Wege: er wird breiter geglättet, sonst klappt er beim Untersetzen in fünf Bildern auf (Prüfer 26.12.)
             ('q.forEach(function (p) { p.yaw *= w0; p.c *= w0; p.up *= w0; });', 'q.forEach(function (p, f) { var v = f ? w0 : 0.20; p.yaw *= v; p.c *= v; p.up *= v; });'),
             ('q[f].yaw += p.yaw * w; q[f].c += p.c * w; q[f].up += p.up * w;', 'var v = f ? w : 0.20; q[f].yaw += p.yaw * v; q[f].c += p.c * v; q[f].up += p.up * v;')]:
    assert a in plan, a
    plan = plan.replace(a, b)
s = ("/* KTHand3d (25.12.2026): räumliche Hand (MakeHuman, CC0) mit gezeichnetem Aussehen, Marvin 25.12. 17:02 „So sollte die hand nicht aussehen“.\n"
     "   ERZEUGT von tests/hand-3d/bau.py, nicht von Hand ändern. Standard seit 25.12., Rückfall auf die gemalte Hand: ?hand=alt */\n"
     "(function (root) {\n  'use strict';\n" + kopf + teil(w, '  function pits(f, c, up)', '  /* Länge und Richtung')
     + teil(w, '  function reach(f, c, up)', '  var YAW0 =') + grenzen + klemme
     + teil(w, '  /* Ziel (x, y', '  var HP = {') + hp + '\n' + plan
     + knochen + teil(w, '  function joints(o)', '  /* weiche Mittellinie') + z
     + "})(typeof window !== 'undefined' ? window : globalThis);\n")
open(os.path.join(APP, 'kthand3d.js'), 'w', encoding='utf-8').write(s)
print('kthand3d.js', len(s), 'Zeichen')
