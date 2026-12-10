/* 3D-Hände im Toon-Stil (Umsetzungsplan Phase 5).
   Die Hand wird jedes Bild aus denselben Knochen gebaut wie die 2D-Hand (KTHand.bones, KTHand.palmGeom):
   so treffen die Fingerkuppen genau dort, wo der geprüfte Fingersatz-Planer sie hinstellt.
   Von oben gesehen ergibt ein gebeugtes Glied genau die kürzere Länge, die der Planer verlangt; die Beugung
   geht dabei wirklich nach unten zur Taste, das gibt Licht, Schatten und Tiefe.
   Aufbau: Finger als Röhren mit runder Kuppe (je drei Glieder), Handfläche als gewölbtes Kissen mit Knöcheln,
   Handgelenk läuft weich aus. Darüber: drei Hauttöne, dunkle Kontur (an Gelenken dicker), Randlicht in der
   Handfarbe des Themas, Notenlicht auf gedrückten Kuppen, Schatten nach Höhe auf den Tasten. */
import {
  Scene, OrthographicCamera, BufferGeometry, BufferAttribute, Mesh, ShaderMaterial, Group, Matrix4,
  BackSide, FrontSide, LessDepth
} from 'three';

const NT = 16;                 /* Punkte rund um einen Finger */
const NP = 64;                 /* Punkte am Rand der Handfläche */
const PK = [1.0, 1.0, 0.975, 0.93, 0.86, 0.77, 0.66, 0.54, 0.41, 0.28, 0.14];   /* Ringe der Handfläche von außen nach innen */
const PZ = [26, 50, 68, 80, 88, 93, 97, 99.5, 101, 102, 102.5];              /* Höhe dieser Ringe (Bildpunkte des Fotos) */
const WR = 7, WT = 20;         /* Handgelenk: Ringe, Punkte rundum */
const CAPN = 5;
const TH_W = [30, 50, 64, 70, 64, 58];   /* Daumen: Breite vom Handgelenk bis zum Grundgelenk */

const VERT = `
attribute vec3 aUV;            /* Stelle entlang des Fingers, Lage rundum (1 oben), Gelenk */
attribute float aF;            /* 0..4 Finger, 5 Handfläche, 6 Handgelenk */
uniform float uOw, uFlat;
uniform vec2 uSh;              /* Schattenversatz je Höhe */
varying vec3 vN; varying vec3 vUV; varying float vF; varying float vY; varying float vZ;
void main(){
  vec3 p = position;
#ifdef HULL
  p += normal * uOw * (1.0 + 0.7 * aUV.z);
#endif
#ifdef GLOWH
  p += normal * uOw * 3.2;
#endif
  vec4 w = modelMatrix * vec4(p, 1.0);
#ifdef SHADOW
  float h = max(0.0, w.z);
  w.xy += uSh * h; w.z = -3000.0;
#endif
  vN = normalize(mat3(modelMatrix) * normal);
  vUV = aUV; vF = aF; vY = -w.y; vZ = position.z;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAG = `
uniform vec3 uLightC, uBase, uMid, uShadow, uNail, uRim, uOut, uKey;
uniform float uPr[5]; uniform float uSEnd[5]; uniform float uPip[5]; uniform float uDip[5];
uniform vec2 uFade; uniform float uAlpha, uRimK;
varying vec3 vN; varying vec3 vUV; varying float vF; varying float vY; varying float vZ;
float band(float d, float t){ float e = max(0.01, fwidth(d) * 1.2); return smoothstep(t - e, t + e, d); }
void main(){
  float fade = uAlpha * (1.0 - smoothstep(uFade.x, uFade.y, vY));
#ifdef SHADOW
  gl_FragColor = vec4(0.0, 0.0, 0.0, 0.26 * fade);
  return;
#endif
#ifdef HULL
  gl_FragColor = vec4(uOut * fade, fade);
  return;
#endif
#ifdef GLOWH
  gl_FragColor = vec4(uRim * 0.15 * fade * uRimK, 0.0);
  return;
#endif
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 L = normalize(vec3(-0.35, 0.5, 0.8));
  float d = dot(n, L);
  /* drei Hauttöne mit weichen Übergängen (Toon, aber nicht hart wie ein Comic) */
  float soft = vF > 4.5 ? 0.12 : 0.05;
  vec3 c = mix(uShadow, uMid, smoothstep(0.22 - soft, 0.22 + soft, d));
  c = mix(c, uBase, smoothstep(0.5 - soft, 0.5 + soft, d));
  c = mix(c, uLightC, smoothstep(0.84 - soft, 0.84 + soft, d));
  int fi = int(vF + 0.5);
  float pr = 0.0, sEnd = 1.0, pip = 0.5, dip = 0.75;
  for (int i = 0; i < 5; i++) if (i == fi) { pr = uPr[i]; sEnd = uSEnd[i]; pip = uPip[i]; dip = uDip[i]; }
  if (vF < 4.5) {
    float s = vUV.x, top = vUV.y;
    /* Fingernagel: oben auf dem Endglied, mit hellem Rand vorn */
    float nl = fi == 0 ? 0.24 : 0.2;
    float inN = smoothstep(sEnd - nl - 0.01, sEnd - nl + 0.01, s) * smoothstep(0.62, 0.72, top) * (1.0 - smoothstep(sEnd + 0.06, sEnd + 0.08, s));
    vec3 nc = mix(uNail, vec3(1.0, 0.95, 0.92), 0.35 * band(d, 0.6));
    c = mix(c, nc, inN);
    float nEdge = inN * (1.0 - smoothstep(0.0, 0.012, abs(s - (sEnd - nl)))) ;
    c = mix(c, uShadow, nEdge * 0.7);
    /* Gelenkfalten: kurze dunkle Striche quer über dem Finger */
    if (fi > 0) {
      float cr = max(exp(-pow((s - pip) / 0.012, 2.0)), 0.7 * exp(-pow((s - dip) / 0.01, 2.0)));
      c = mix(c, uShadow, cr * smoothstep(0.45, 0.85, top) * 0.55);
    }
    /* Notenlicht: die gedrückte Kuppe leuchtet in der Farbe ihrer Taste */
    float tip = smoothstep(sEnd - 0.25, sEnd + 0.05, s);
    c = mix(c, mix(uKey, vec3(1.0), 0.35), pr * tip * 0.45);
  }
  /* Knöchel auf dem Handrücken etwas heller */
  if (vF > 4.5 && vF < 5.5) c = mix(c, uLightC, smoothstep(98.0, 108.0, vZ) * 0.35);
  /* Randlicht in der Handfarbe des Themas */
  float fr = 1.0 - clamp(n.z, 0.0, 1.0);
  float rim = smoothstep(0.42, 0.9, fr) * uRimK;
  c = mix(c, mix(uRim, vec3(1.0), 0.25), rim * 0.9);
  gl_FragColor = vec4(c * fade, fade);
}`;

function v3(c) { return { value: [c[0] / 255, c[1] / 255, c[2] / 255] }; }

class HandMesh {
  constructor(H, name) {
    this.H = H; this.name = name;
    const KH = window.KTHand, F = KH.F;
    /* feste Stellen entlang jedes Fingers */
    this.fs = F.map((f, i) => {
      const capR = KH.WM[f.n][6] * 0.47, sEnd = 1 - capR / f.L;
      const S = i === 0
        ? [-0.95, -0.82, -0.66, -0.46, -0.26, -0.08, 0.08, 0.22, f.pip - 0.06, f.pip, f.pip + 0.06, 0.7, 0.82, sEnd - 0.04, sEnd]
        : [-0.16, -0.06, 0.03, 0.12, 0.22, 0.33, f.pip - 0.05, f.pip, f.pip + 0.05, 0.6, f.dip - 0.04, f.dip, f.dip + 0.04, sEnd - 0.05, sEnd];
      return { S, capR, sEnd };
    });
    const nF = this.fs[0].S.length + CAPN;
    this.nFin = nF * NT;
    this.nPalm = PK.length * NP + 1;
    this.nWr = WR * WT;
    const nV = 5 * this.nFin + this.nPalm + this.nWr;
    this.pos = new Float32Array(nV * 3); this.uv = new Float32Array(nV * 3); this.fi = new Float32Array(nV);
    const idx = [];
    /* Finger: Ringe verbinden */
    for (let f = 0; f < 5; f++) {
      const o = f * this.nFin;
      for (let r = 0; r < nF - 1; r++) for (let j = 0; j < NT; j++) {
        const a = o + r * NT + j, b = o + r * NT + (j + 1) % NT, c = a + NT, d = b + NT;
        idx.push(a, c, b, b, c, d);
      }
      for (let k = 0; k < this.nFin; k++) this.fi[o + k] = f;
    }
    /* Handfläche: Ringe nach innen, in der Mitte ein Punkt */
    const po = 5 * this.nFin;
    for (let r = 0; r < PK.length - 1; r++) for (let j = 0; j < NP; j++) {
      const a = po + r * NP + j, b = po + r * NP + (j + 1) % NP, c = a + NP, d = b + NP;
      idx.push(a, c, b, b, c, d);
    }
    const ctr = po + PK.length * NP;
    for (let j = 0; j < NP; j++) idx.push(po + (PK.length - 1) * NP + j, ctr, po + (PK.length - 1) * NP + (j + 1) % NP);
    for (let k = 0; k < this.nPalm; k++) this.fi[po + k] = 5;
    /* Handgelenk */
    const wo = po + this.nPalm;
    for (let r = 0; r < WR - 1; r++) for (let j = 0; j < WT; j++) {
      const a = wo + r * WT + j, b = wo + r * WT + (j + 1) % WT, c = a + WT, d = b + WT;
      idx.push(a, c, b, b, c, d);
    }
    for (let k = 0; k < this.nWr; k++) this.fi[wo + k] = 6;
    this.po = po; this.wo = wo;

    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(this.pos, 3).setUsage(35048));
    g.setAttribute('aUV', new BufferAttribute(this.uv, 3).setUsage(35048));
    g.setAttribute('aF', new BufferAttribute(this.fi, 1));
    g.setIndex(idx);
    this.g = g;
    this.flip = false;

    const U = H.U;
    const mk = (defs, side, order, depthWrite) => {
      const m = new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: U, defines: defs, side, transparent: true, depthTest: true, depthWrite, depthFunc: LessDepth });
      m.premultipliedAlpha = true;
      const me = new Mesh(g, m); me.frustumCulled = false; me.renderOrder = order; return me;
    };
    this.group = new Group(); this.group.matrixAutoUpdate = false;
    this.body = mk({}, FrontSide, 3, true);
    this.hull = mk({ HULL: 1 }, BackSide, 2, true);
    this.shadow = mk({ SHADOW: 1 }, FrontSide, 1, true);
    /* Schein in der Handfarbe um die Kontur (addiert, schreibt keine Tiefe) */
    this.glow = mk({ GLOWH: 1 }, BackSide, 1.5, false); this.glow.material.blending = 2;
    this.group.add(this.shadow, this.glow, this.hull, this.body);
    H.scene.add(this.group);
    this.on = false;
  }

  /* Hand aus der Stellung bauen (Koordinaten wie die 2D-Hand: Fotopunkte, y nach unten, z nach oben) */
  build(pose) {
    /* gleiche Stellung wie im letzten Bild: nichts neu bauen */
    const sig = this.sig || (this.sig = new Float64Array(16));
    let same = sig[15] === 1 && sig[0] === (pose.thumb || 0);
    for (let i = 0; i < 5; i++) { if (sig[1 + i] !== pose.d[i] || sig[6 + i] !== pose.k[i]) same = false; }
    if (same) return;
    sig[0] = pose.thumb || 0; for (let i = 0; i < 5; i++) { sig[1 + i] = pose.d[i]; sig[6 + i] = pose.k[i]; } sig[15] = 1;
    const KH = window.KTHand, bs = KH.bones(pose), P = this.pos, UV = this.uv;
    for (let f = 0; f < 5; f++) {
      const b = bs[f], fx = b.fx, La = fx.La, fs = this.fs[f], o = f * this.nFin * 3, th = f === 0;
      const sn = this.sn || (this.sn = [0, 0, 0]); for (let q = 0; q < fx.cs.length; q++) sn[q] = Math.sqrt(Math.max(0, 1 - fx.cs[q] * fx.cs[q]));
      const cut = fx.cut, nSeg = cut.length - 1;
      const zb = th ? 58 : 80;
      /* Höhe: jedes gebeugte Glied geht um seine Neigung nach unten */
      const Z = (s) => {
        if (s <= 0) return th ? zb - 8 * Math.max(0, -s) : zb;
        let z = zb;
        for (let q = 1; q <= nSeg; q++) {
          const a = cut[q - 1], e = cut[q];
          if (s <= e) return z - (s - a) * La * sn[q - 1];
          z -= (e - a) * La * sn[q - 1];
        }
        return z - (s - fs.sEnd) * La * sn[nSeg - 1];
      };
      const C = (s, o2) => { const d = fx.P(s); o2[0] = b.B[0] + b.u[0] * d; o2[1] = b.B[1] + b.u[1] * d; o2[2] = Z(s); return o2; };
      const CA = this.ca || (this.ca = [0, 0, 0]), CB = this.cb || (this.cb = [0, 0, 0]), CC = this.cc || (this.cc = [0, 0, 0]), TT = this.tt || (this.tt = [0, 0, 0]);
      /* Drehung des Daumens um die eigene Achse: der Nagel zeigt halb zur Seite */
      const roll = th ? -0.75 : 0;
      const ring = (r, c, t, hw, hh, s, top0, jw) => {
        /* Seite waagerecht, quer zur Fingerrichtung; oben senkrecht zur Tangente */
        let sx = b.n[0], sy = b.n[1], sz = 0;
        let ux = t[1] * sz - t[2] * sy, uy = t[2] * sx - t[0] * sz, uz = t[0] * sy - t[1] * sx;
        if (uz < 0) { ux = -ux; uy = -uy; uz = -uz; }
        const ul = Math.hypot(ux, uy, uz) || 1; ux /= ul; uy /= ul; uz /= ul;
        const cr = Math.cos(roll), sr = Math.sin(roll);
        const ax = sx * cr + ux * sr, ay = sy * cr + uy * sr, az = sz * cr + uz * sr;
        const bx = -sx * sr + ux * cr, by = -sy * sr + uy * cr, bz = -sz * sr + uz * cr;
        for (let j = 0; j < NT; j++) {
          const an = j / NT * Math.PI * 2, ca = Math.cos(an), sa = Math.sin(an);
          const k = o + (r * NT + j) * 3;
          /* Unterseite flacher, Oberseite rund */
          const hv = ca < 0 ? hh * 0.82 : hh;
          P[k] = c[0] + ax * hw * sa + bx * hv * ca; P[k + 1] = c[1] + ay * hw * sa + by * hv * ca; P[k + 2] = c[2] + az * hw * sa + bz * hv * ca;
          UV[k] = s; UV[k + 1] = ca * Math.cos(roll) + sa * Math.sin(roll) * (th ? 1 : 0); UV[k + 2] = jw;
          if (!th) UV[k + 1] = ca;
        }
      };
      const tang = (s) => { const a = C(s - 0.025, CA), e = C(s + 0.025, CB), l = Math.hypot(e[0] - a[0], e[1] - a[1], e[2] - a[2]) || 1; TT[0] = (e[0] - a[0]) / l; TT[1] = (e[1] - a[1]) / l; TT[2] = (e[2] - a[2]) / l; return TT; };
      const thW = TH_W;
      for (let r = 0; r < fs.S.length; r++) { const s = fs.S[r];
        let w = th && s < 0 ? thW[r] / 2 : KH.halfW(b.f, Math.max(0, s));
        if (!th && s < 0) w = KH.WM[b.f.n][0] / 2;
        /* gebeugtes Mittelgelenk: Knöchel tritt etwas hervor */
        if (!th) w *= 1 + 0.035 * fx.fl * Math.max(0, 1 - Math.abs(s - b.f.pip) / 0.09);
        const jw = Math.max(Math.exp(-Math.pow((s - b.f.pip) / 0.05, 2)), Math.exp(-Math.pow((s - b.f.dip) / 0.05, 2)), Math.exp(-Math.pow(s / 0.06, 2)));
        const tg = tang(s); ring(r, C(s, CC), tg, w, w * (th && s < 0 ? 0.55 : 0.78), s, 1, jw);
      }
      /* Kuppe: halbe Kugel am Ende des Endglieds */
      const se = fs.sEnd, ce = C(se, this.ce || (this.ce = [0, 0, 0])), te0 = tang(se - 0.02), te = this.te || (this.te = [0, 0, 0]); te[0] = te0[0]; te[1] = te0[1]; te[2] = te0[2];
      const hw0 = KH.halfW(b.f, se) * 0.94, nS = fs.S.length;
      for (let q = 1; q <= CAPN; q++) {
        const ph = q / CAPN * Math.PI / 2, cr = Math.cos(ph), sr = Math.sin(ph);
        const c = CC; c[0] = ce[0] + te[0] * fs.capR * sr; c[1] = ce[1] + te[1] * fs.capR * sr; c[2] = ce[2] + te[2] * fs.capR * sr;
        ring(nS + q - 1, c, te, Math.max(0.3, hw0 * cr), Math.max(0.3, hw0 * 0.8 * cr), se + fs.capR / La * sr, 1, 0);
      }
    }
    /* Handfläche: Umriss aus der 2D-Hand, mit Schwimmhaut zwischen Daumen und Zeigefinger */
    const G = KH.palmGeom(bs, pose), pl = G.palm, w = G.web;
    const ol = this.ol || (this.ol = []); ol.length = 0;
    const WB = this.wb || (this.wb = Array.from({ length: 5 }, () => [0, 0]));
    const ii = pl.length - 8;    /* Stelle am Zeigefinger, dann folgt die Daumenseite */
    for (let i = 0; i <= ii; i++) ol.push(pl[i]);
    ol.push(w.Pi);
    for (let q = 1; q < 6; q++) { const t = q / 6, m = 1 - t, wq = WB[q - 1]; wq[0] = m * m * m * w.Pi[0] + 3 * m * m * t * w.c1[0] + 3 * m * t * t * w.c2[0] + t * t * t * w.Pt[0]; wq[1] = m * m * m * w.Pi[1] + 3 * m * m * t * w.c1[1] + 3 * m * t * t * w.c2[1] + t * t * t * w.Pt[1]; ol.push(wq); }
    ol.push(w.Pt);
    for (let i = ii + 2; i < pl.length; i++) ol.push(pl[i]);
    const rs = resample(ol, NP);
    const cx0 = 256, cy0 = 338, po = this.po * 3;
    const bump = (x, y) => {
      let z = 0;
      for (let q = 1; q < 5; q++) { const B = bs[q].B, dd = (x - B[0]) * (x - B[0]) + (y - B[1]) * (y - B[1]); z += 9 * Math.exp(-dd / (30 * 30)); }
      const T = bs[0].at(-0.5, 0), dt = (x - T[0]) * (x - T[0]) + (y - T[1]) * (y - T[1]); z += 6 * Math.exp(-dt / (45 * 45));
      return z;
    };
    /* Ringe erst durch Verkleinern, dann geglättet: so falten sie sich auch an der Schwimmhaut nicht */
    const XY = this.xy || (this.xy = new Float32Array(PK.length * NP * 2)), nR = PK.length;
    for (let r = 0; r < nR; r++) for (let j = 0; j < NP; j++) { const qx = rs[j * 2], qy = rs[j * 2 + 1], kk = PK[r], i2 = (r * NP + j) * 2; XY[i2] = cx0 + (qx - cx0) * kk; XY[i2 + 1] = cy0 + (qy - cy0) * kk; }
    for (let it = 0; it < 12; it++) for (let r = 2; r < nR; r++) for (let j = 0; j < NP; j++) {
      const i2 = (r * NP + j) * 2, a = (r * NP + (j + 1) % NP) * 2, b = (r * NP + (j + NP - 1) % NP) * 2, c = ((r - 1) * NP + j) * 2;
      const dX = r + 1 < nR ? ((r + 1) * NP + j) * 2 : -1;
      const ex = dX >= 0 ? XY[dX] : cx0 + (XY[i2] - cx0) * 0.5, ey = dX >= 0 ? XY[dX + 1] : cy0 + (XY[i2 + 1] - cy0) * 0.5;
      XY[i2] = XY[i2] * 0.2 + 0.8 * (XY[a] + XY[b] + XY[c] + ex) / 4; XY[i2 + 1] = XY[i2 + 1] * 0.2 + 0.8 * (XY[a + 1] + XY[b + 1] + XY[c + 1] + ey) / 4;
    }
    for (let r = 0; r < PK.length; r++) for (let j = 0; j < NP; j++) {
      const k = po + (r * NP + j) * 3, i2 = (r * NP + j) * 2;
      const x = XY[i2], y = XY[i2 + 1];
      const low = 0.78 + 0.22 * (1 - smooth(380, 470, y));
      P[k] = x; P[k + 1] = y; P[k + 2] = (PZ[r] + (r > 1 ? bump(x, y) : 0)) * (r > 0 ? low : 1);
      UV[k] = 0; UV[k + 1] = 1; UV[k + 2] = r === 1 ? 0.6 : 0;
    }
    const kc = po + PK.length * NP * 3;
    P[kc] = cx0; P[kc + 1] = cy0; P[kc + 2] = PZ[PZ.length - 1] * (0.78 + 0.22 * (1 - smooth(380, 470, cy0))); UV[kc] = 0; UV[kc + 1] = 1; UV[kc + 2] = 0;
    /* Handgelenk: weiche Röhre nach unten, läuft aus */
    const wo = this.wo * 3;
    for (let r = 0; r < WR; r++) {
      const t = r / (WR - 1), y = 430 + t * 260, hw = 80 - 10 * t, hh = 44 - 4 * t, zc = 52 - 6 * t;
      for (let j = 0; j < WT; j++) {
        const an = j / WT * Math.PI * 2, k = wo + (r * WT + j) * 3;
        P[k] = 262 + Math.sin(an) * hw; P[k + 1] = y; P[k + 2] = zc + Math.cos(an) * hh;
        UV[k] = 0; UV[k + 1] = Math.cos(an); UV[k + 2] = 0;
      }
    }
    const g = this.g;
    g.attributes.position.needsUpdate = true; g.attributes.aUV.needsUpdate = true;
    g.computeVertexNormals();
    return bs;
  }
}

function smooth(a, b, x) { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
/* geschlossene weiche Kurve durch die Punkte, gleichmäßig in n Punkte geteilt (immer am selben Startpunkt) */
/* feste Zwischenspeicher: pro Bild entsteht kein neuer Speicher (kein Aufräumen des Browsers mitten im Spiel) */
const RS = { dx: new Float64Array(512), dy: new Float64Array(512), L: new Float64Array(513), out: new Float32Array(2 * 128) };
function resample(P, n) {
  const m = P.length, D = Math.min(8, Math.floor(511 / m)), dx = RS.dx, dy = RS.dy, L = RS.L, out = RS.out;
  let nd = 0;
  for (let i = 0; i < m; i++) {
    const p0 = P[(i - 1 + m) % m], p1 = P[i], p2 = P[(i + 1) % m], p3 = P[(i + 2) % m];
    for (let k = 0; k < D; k++) {
      const t = k / D, t2 = t * t, t3 = t2 * t;
      dx[nd] = 0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      dy[nd] = 0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      nd++;
    }
  }
  L[0] = 0;
  for (let i = 1; i <= nd; i++) { const a = i - 1, b = i % nd; L[i] = L[i - 1] + Math.hypot(dx[b] - dx[a], dy[b] - dy[a]); }
  const tot = L[nd];
  let j = 0;
  for (let k = 0; k < n; k++) {
    const want = k / n * tot;
    while (j < nd - 1 && L[j + 1] < want) j++;
    const b = (j + 1) % nd, t = (want - L[j]) / Math.max(1e-6, L[j + 1] - L[j]);
    out[k * 2] = dx[j] + (dx[b] - dx[j]) * t; out[k * 2 + 1] = dy[j] + (dy[b] - dy[j]) * t;
  }
  return out;
}

export class Hands3D {
  constructor(R) {
    this.R = R;
    this.scene = new Scene();
    this.cam = new OrthographicCamera(0, 1, 0, -1, -5000, 5000);
    const st = { light: [255, 214, 188], top: [236, 184, 150], mid: [217, 156, 124], dark: [173, 114, 93], nail: [241, 196, 176] };
    this.U = {
      uLightC: v3(st.light), uBase: v3(st.top), uMid: v3(st.mid), uShadow: v3(st.dark), uNail: v3(st.nail),
      uRim: v3([164, 107, 255]), uOut: v3([58, 38, 34]), uKey: v3([255, 255, 255]),
      uPr: { value: [0, 0, 0, 0, 0] }, uSEnd: { value: [1, 1, 1, 1, 1] }, uPip: { value: [0.5, 0.5, 0.5, 0.5, 0.5] }, uDip: { value: [0.7, 0.7, 0.7, 0.7, 0.7] },
      uFade: { value: [1e5, 1e5 + 1] }, uAlpha: { value: 1 }, uRimK: { value: 1 }, uOw: { value: 3 }, uSh: { value: [0, 0] }, uFlat: { value: 0 }
    };
    this.hands = {};
    this.used = {};
    this.mat = new Matrix4();
  }
  ensure(k) {
    if (!this.hands[k]) {
      /* jede Hand bekommt eigene Werte (Farbe, Druck), die Werkstoffe teilen nur die Formeln */
      const H = { scene: this.scene, U: {} };
      for (const n in this.U) { const v = this.U[n].value; H.U[n] = { value: Array.isArray(v) ? v.slice() : v }; }
      const hm = new HandMesh(H, k);
      hm.U = H.U;
      const F = window.KTHand.F;
      hm.fs.forEach((fs, i) => { H.U.uSEnd.value[i] = fs.sEnd; H.U.uPip.value[i] = F[i].pip; H.U.uDip.value[i] = F[i].dip; });
      this.hands[k] = hm;
    }
    return this.hands[k];
  }
  begin() { this.used = {}; }
  warm(R) {
    if (!window.KTHand || !window.KTHand.palmGeom) return;
    ['L', 'R', 'Lg', 'Rg'].forEach((k) => { const h = this.ensure(k); h.build({ thumb: 0, d: [0, 0, 0, 0, 0], k: [1, 1, 1, 1, 1], pr: [0, 0, 0, 0, 0] }); h.group.visible = true; });
    R.compile(this.scene, this.cam);
    for (const k in this.hands) this.hands[k].group.visible = false;
  }
  /* pose wie in der 2D-Hand; m = [a, b, c, d, e, f]: Fotopunkt -> Bildschirm (CSS-Pixel); o: Farben, Ausblenden, Maßstab */
  set(k, pose, m, o) {
    if (!window.KTHand || !window.KTHand.palmGeom) return;
    const h = this.ensure(k);
    h.build(pose);
    const U = o.U || 1;
    /* Bildschirm: x nach rechts, y nach unten; Welt: y nach oben, z zur Kamera */
    this.mat.set(m[0], m[2], 0, m[4], -m[1], -m[3], 0, -m[5], 0, 0, U, 0, 0, 0, 0, 1);
    h.group.matrix.copy(this.mat); h.group.matrixWorldNeedsUpdate = true;
    const u = h.U;
    const c3 = (a, c) => { a[0] = c[0] / 255; a[1] = c[1] / 255; a[2] = c[2] / 255; };
    c3(u.uRim.value, o.col); c3(u.uKey.value, o.key || o.col);
    if (o.skin) { c3(u.uLightC.value, o.skin.light); c3(u.uBase.value, o.skin.top); c3(u.uMid.value, o.skin.bot); c3(u.uShadow.value, o.skin.dark); c3(u.uNail.value, o.skin.nail); }
    for (let i = 0; i < 5; i++) u.uPr.value[i] = pose.pr ? pose.pr[i] || 0 : 0;
    u.uFade.value[0] = o.fade ? o.fade[0] : 1e5; u.uFade.value[1] = o.fade ? o.fade[1] : 1e5 + 1;
    u.uAlpha.value = o.alpha == null ? 1 : o.alpha;
    u.uOw.value = (o.ow || 1.6) / U;
    /* Licht von oben links vorn: Schatten fällt nach rechts unten, je höher, desto weiter */
    u.uSh.value[0] = 0.10; u.uSh.value[1] = -0.30;
    u.uRimK.value = o.rim == null ? 1 : o.rim;
    h.group.visible = true;
    this.used[k] = true;
  }
  end() { for (const k in this.hands) if (!this.used[k]) this.hands[k].group.visible = false; }
  visible() { for (const k in this.used) return true; return false; }
  resize(W, H) { this.cam.left = 0; this.cam.right = W; this.cam.top = 0; this.cam.bottom = -H; this.cam.updateProjectionMatrix(); }
}
