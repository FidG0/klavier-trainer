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
  BackSide, FrontSide, LessDepth, BoxGeometry, InstancedBufferGeometry, InstancedBufferAttribute, Vector3,
  MeshPhysicalMaterial, HemisphereLight, DirectionalLight, Quaternion, Color, DoubleSide, MeshToonMaterial, MeshBasicMaterial, SkinnedMesh, DataTexture, RGBAFormat, NearestFilter, LinearFilter
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';

/* Blick schräg von vorn auf Klaviatur und Hände, wie auf den Bildern (Winkel zur Tastenebene).
   Die Kamera ist parallel (keine Fluchtpunkte), nur gekippt: so bleibt jede Taste genau unter ihrer Notenspalte.
   Von vorn gesehen wird alles um seine Höhe mal COS nach oben geschoben; die Tastenfläche selbst liegt dort,
   wo sie in der Draufsicht lag. Deshalb stimmen Planer, Noten und Tasten weiter Pixel für Pixel. */
export const TILT = 38 * Math.PI / 180, SIN = Math.sin(TILT), COS = Math.cos(TILT);
/* Runde 36 (Prüfer r42, Referenzbilder 3 bis 5: Tastenstirn 13 bis 21 pt hoch, App nur 2,5 pt): Tasten tiefer, die Stirnfläche wird etwa 10 pt hoch */
export const KZ = 0.95;

const NT = 16;                 /* Punkte rund um einen Finger */
const NP = 64;                 /* Punkte am Rand der Handfläche */
const PK = [1.0, 1.0, 0.975, 0.93, 0.86, 0.77, 0.66, 0.54, 0.41, 0.28, 0.14];   /* Ringe der Handfläche von außen nach innen */
const PZ = [70, 110, 132, 146, 154, 158, 161, 163, 164, 165, 165.5];              /* Höhe dieser Ringe (Bildpunkte des Fotos) */
const WR = 14, WT = 20, WSL = 8;
const HZ = 0.74;   /* RESONANCE: Knöchel und Handrücken flacher über den Tasten, wie bei einer echten Hand; so bleiben die gebeugten Glieder sichtbar */   /* Handgelenk und Unterarm: Ringe, Punkte rundum; ab Ring WSL der Ärmel */
const CAPN = 5;
const TH_W = [30, 50, 64, 70, 64, 58];   /* Daumen: Breite vom Handgelenk bis zum Grundgelenk */

const VERT = `
attribute vec3 aUV;            /* Stelle entlang des Fingers, Lage rundum (1 oben), Gelenk */
attribute float aF;            /* 0..4 Finger, 5 Handfläche, 6 Handgelenk */
uniform float uOw, uFlat, uSin, uCos;
uniform vec2 uSh;              /* Schattenversatz je Höhe */
uniform vec2 uKeyY;            /* Tastenbereich auf dem Bildschirm (Schatten nur dort) */
varying vec3 vN; varying vec3 vUV; varying float vF; varying float vY; varying float vZ; varying float vMy; varying float vWx; varying float vMx;
void main(){
  vec3 p = position; vMy = position.y; vMx = position.x;
#ifdef HULL
  p += normal * uOw * (1.0 + 0.7 * aUV.z);
#endif
#ifdef GLOWH
  p += normal * uOw * 3.2;
#endif
  vec4 w = modelMatrix * vec4(p, 1.0);
#ifdef SHADOW
  float h = max(0.0, w.z);
  vZ = h;
  w.xy += uSh * h; w.z = 0.35;      /* knapp über den weißen Tasten; gleiche Höhe: kein doppeltes Abdunkeln */
#endif
  vN = normalize(normalMatrix * normal);   /* Blickraum: z zeigt zur Kamera */
  vUV = aUV; vF = aF; vY = -(w.y * uSin + w.z * uCos); vWx = w.x;
#ifndef SHADOW
  vZ = position.z;
#endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAG = `
uniform vec3 uLightC, uBase, uMid, uShadow, uNail, uRim, uOut, uKey, uPink; uniform vec2 uKeyY;
uniform float uPr[5]; uniform float uSEnd[5]; uniform float uPip[5]; uniform float uDip[5];
uniform vec2 uFade, uWf; uniform float uAlpha, uRimK, uHullK;
varying vec3 vN; varying vec3 vUV; varying float vF; varying float vY; varying float vZ; varying float vMy; varying float vWx; varying float vMx;
uniform vec2 uKn[4];
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN; uniform float uKw;
float band(float d, float t){ float e = max(0.01, fwidth(d) * 1.2); return smoothstep(t - e, t + e, d); }
void main(){
  float fade = uAlpha * (1.0 - smoothstep(uFade.x, uFade.y, vY));
  fade *= 1.0 - smoothstep(uWf.x, uWf.y, vMy);   /* weicher Übergang ins Durchsichtige am Handgelenk, kein Unterarm */
#ifdef MIRRORH
  float mfd = clamp(1.0 - (vY - uKeyY.y) / 90.0, 0.0, 1.0) * step(uKeyY.y, vY);
  gl_FragColor = vec4(mix(uBase, uRim, 0.25) * 0.3 * fade * mfd * mfd, 0.3 * fade * mfd * mfd);
  return;
#endif
#ifdef SHADOW
  /* 15 % deckend, nahe an der Taste dunkler und schärfer; nur auf der Klaviatur */
  float onKeys = step(uKeyY.x, vY) * step(vY, uKeyY.y);
  gl_FragColor = vec4(0.0, 0.0, 0.0, mix(0.34, 0.15, smoothstep(0.0, 30.0, vZ)) * fade * onKeys);
  return;
#endif
#ifdef HULL
  /* am Handgelenk keine Kontur: dort läuft die Hand ins Durchsichtige aus (und von vorn sähe man in die offene Röhre) */
  if (vF > 5.5 || (vF > 4.5 && vMy > 428.0)) discard;   /* Handgelenk ohne Kontur: es läuft weich ins Durchsichtige aus */
  gl_FragColor = vec4(uOut * fade * uHullK, fade * uHullK);
  return;
#endif
#ifdef GLOWH
  if (vF > 5.5) discard;
  gl_FragColor = vec4(uRim * 0.12 * fade * uRimK, 0.0);
  return;
#endif
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 L = normalize(vec3(-0.62, 0.32, 0.72));   /* Hauptlicht von links: Finger bekommen eine klare Schattenseite */
  float d = dot(n, L);
  /* drei Hauttöne mit weichen Übergängen (Toon, aber nicht hart wie ein Comic) */
  float soft = vF > 4.5 ? 0.11 : 0.09;   /* drei Stufen mit weichen Übergängen wie auf den Bildern */
  vec3 c = mix(uShadow, uMid, smoothstep(0.3 - soft, 0.3 + soft, d));
  c = mix(c, uBase, smoothstep(0.62 - soft, 0.62 + soft, d));
  c = mix(c, uLightC, smoothstep(0.9 - soft, 0.9 + soft, d));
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
      c = mix(c, uOut, cr * smoothstep(0.35, 0.85, top) * 0.7);
      /* gebeugter Finger: der Knöchel am Mittelgelenk fängt Licht, Mittel- und Endglied liegen etwas im Schatten */
      c = mix(c, uLightC, exp(-pow((s - pip - 0.035) / 0.045, 2.0)) * smoothstep(0.2, 0.8, top) * 0.45);
      c = mix(c, uMid, 0.35 * smoothstep(pip + 0.03, pip + 0.1, s) * (1.0 - smoothstep(sEnd - 0.1, sEnd, s)));
    }
    /* warmes Rosa in den Kuppen und auf den Knöcheln (Masterprompt 5.1) */
    c = mix(c, c * uPink, smoothstep(sEnd - 0.14, sEnd + 0.02, s) * 0.55);
    if (fi > 0) c = mix(c, c * uPink, exp(-pow((s - pip) / 0.05, 2.0)) * smoothstep(0.3, 0.9, top) * 0.4);
    /* Notenlicht: die gedrückte Kuppe leuchtet in der Farbe ihrer Taste */
    float tip = smoothstep(sEnd - 0.25, sEnd + 0.05, s);
    c = mix(c, mix(uKey, vec3(1.0), 0.45), pr * tip * 0.55);
    c += mix(uKey, vec3(1.0), 0.5) * pr * smoothstep(sEnd - 0.08, sEnd + 0.06, s) * 0.22;
  }
  /* Knöchel auf dem Handrücken etwas heller */
  if (vF > 4.5 && vF < 5.5) {
    float kn = smoothstep(121.0, 130.0, vZ); c = mix(c, uLightC, kn * 0.3); c = mix(c, c * uPink, kn * 0.35);
  }
  /* Glanzlicht: weicher heller Fleck oben auf Handrücken und Fingern (glänzendes Zeichentrick-Material) */
  {
    vec3 Hh = normalize(normalize(vec3(-0.62, 0.32, 0.72)) + vec3(0.0, -0.35, 1.0));
    float sp = pow(max(dot(n, Hh), 0.0), 26.0);
    c = mix(c, mix(uLightC, vec3(1.0), 0.55), smoothstep(0.35, 0.75, sp) * 0.55 * step(vF, 5.5));
  }
  /* Handgelenk dunkelt zum Auslaufen hin ab, damit kein heller Stummel bleibt */
  c = mix(c, uShadow * 0.55, smoothstep(392.0, 470.0, vMy) * 0.75);
  /* farbiges Licht der klingenden Tasten fällt von unten auf Kuppen und Finger */
  vec3 kl = vec3(0.0);
  for (int j = 0; j < 16; j++) {
    if (j >= uActN) break;
    float dx = (vWx - uAct[j].x) / max(1.0, uKw * 1.3);
    kl += uActCol[j] * exp(-dx * dx) * clamp(uAct[j].z, 0.0, 1.3);
  }
  float low = exp(-max(0.0, vZ) / 60.0) * step(vF, 5.5) * (1.0 - smoothstep(330.0, 420.0, vMy));   /* nur Finger und vordere Hand, nicht das Handgelenk */
  c += kl * low * 0.55;
  c = mix(c, c * (vec3(0.6) + kl * 0.8), min(1.0, length(kl)) * low * 0.25);
  /* Ärmel: dunkler Stoff mit zwei Tönen, Bündchen-Kante und Randlicht in der Handfarbe */
  if (vF > 6.5) {
    vec3 cloth = mix(vec3(0.07, 0.06, 0.1), vec3(0.17, 0.15, 0.24), smoothstep(0.35, 0.45, d));
    cloth = mix(cloth, vec3(0.24, 0.21, 0.32), smoothstep(0.82, 0.88, d) * 0.6);
    cloth = mix(cloth, vec3(0.03, 0.03, 0.05), smoothstep(12.0, 3.0, abs(vUV.x - 770.0)) * 0.6);   /* Naht am Bündchen */
    float frc = 1.0 - clamp(n.z, 0.0, 1.0);
    cloth += uRim * smoothstep(0.45, 0.95, frc) * 0.6 * uRimK;
    gl_FragColor = vec4(cloth * fade, fade);
    return;
  }
  /* Randlicht in der Handfarbe des Themas, kräftig */
  float fr = 1.0 - clamp(n.z, 0.0, 1.0);
  float rim = smoothstep(0.35, 0.85, fr) * uRimK;
  c = mix(c, mix(uRim, vec3(1.0), 0.3), rim * 0.95);
  c += uRim * smoothstep(0.6, 1.0, fr) * 0.25 * uRimK;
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
    /* Spiegelbild der Hand im glänzenden Boden */
    this.mirror = mk({ MIRRORH: 1 }, FrontSide, -0.5, false); this.mirrorG = new Group(); this.mirrorG.matrixAutoUpdate = false; this.mirrorG.add(this.mirror); H.scene.add(this.mirrorG);
    H.scene.add(this.group);
    this.on = false;
  }

  /* Hand aus der Stellung bauen (Koordinaten wie die 2D-Hand: Fotopunkte, y nach unten, z nach oben) */
  build(pose, U, hb) {
    /* gleiche Stellung wie im letzten Bild: nichts neu bauen */
    const sig = this.sig || (this.sig = new Float64Array(32));
    const pv = (i) => (pose.pr ? pose.pr[i] || 0 : 0), bv = (i) => (pose.bk ? pose.bk[i] || 0 : 0);
    let same = sig[31] === 1 && sig[0] === (pose.thumb || 0) && sig[30] === U && sig[29] === hb;
    for (let i = 0; i < 5 && same; i++) { if (sig[1 + i] !== pose.d[i] || sig[6 + i] !== pose.k[i] || sig[11 + i] !== pv(i) || sig[16 + i] !== bv(i)) same = false; }
    if (same) return;
    sig[0] = pose.thumb || 0; sig[30] = U; sig[29] = hb; sig[31] = 1;
    for (let i = 0; i < 5; i++) { sig[1 + i] = pose.d[i]; sig[6 + i] = pose.k[i]; sig[11 + i] = pv(i); sig[16 + i] = bv(i); }
    const KH = window.KTHand, bs = KH.bones(pose), P = this.pos, UV = this.uv;
    if (this.U) for (let q = 1; q < 5; q++) { this.U.uKn.value[(q - 1) * 2] = bs[q].B[0]; this.U.uKn.value[(q - 1) * 2 + 1] = bs[q].B[1] + 10; }
    for (let f = 0; f < 5; f++) {
      const b = bs[f], fx = b.fx, La = fx.La, fs = this.fs[f], o = f * this.nFin * 3, th = f === 0;
      const sn = this.sn || (this.sn = [0, 0, 0]); for (let q = 0; q < fx.cs.length; q++) sn[q] = Math.sqrt(Math.max(0, 1 - fx.cs[q] * fx.cs[q]));
      const cut = fx.cut, nSeg = cut.length - 1;
      const zb = (th ? 96 : 150) * HZ;
      /* Höhe: jedes gebeugte Glied geht um seine Neigung nach unten */
      const Z0 = (s) => {
        if (s <= 0) return th ? zb - 8 * Math.max(0, -s) : zb;
        let z = zb;
        for (let q = 1; q <= nSeg; q++) {
          const a = cut[q - 1], e = cut[q];
          if (s <= e) return z - (s - a) * La * sn[q - 1];
          z -= (e - a) * La * sn[q - 1];
        }
        return z - (s - fs.sEnd) * La * sn[nSeg - 1];
      };
      /* Kuppe auf die Taste: gedrückt liegt sie auf (schwarze Taste höher), sonst schwebt sie etwas darüber.
         Die Korrektur wächst vom Grundgelenk zur Spitze, so bleibt die Hand eine Hand. */
      const prF = pose.pr ? pose.pr[f] || 0 : 0, bkF = pose.bk ? pose.bk[f] || 0 : 0;
      const zT = fs.capR * 0.78 + bkF * (hb || 0) / (U || 1) + (1 - prF) * (th ? 16 : 24);
      const ztip = Z0(fs.sEnd), corr = zT - ztip;
      /* sichtbar gebeugt: das Mittelgelenk bildet einen Bogen (fängt Licht), Mittel- und Endglied gehen steil zur Taste */
      const pip = b.f.pip, arch = th ? 10 : 34 * (0.7 + 0.3 * prF);
      const s0 = pip * 0.5;
      const rise = 12 + 6 * (1 - prF), zP = zb + rise, dip = b.f.dip;
      const Z = th ? (s) => {
        if (s <= 0) return Z0(s);
        const t = Math.min(1, Math.max(0, (s - s0) / (fs.sEnd - s0))), e = t * t * (3 - 2 * t);
        return Z0(s) + corr * e + arch * Math.exp(-Math.pow((s - pip) / 0.2, 2));
      } : (s) => {
        if (s <= 0) return zb;
        if (s <= pip) { const u = s / pip; return zb + rise * u * u * (3 - 2 * u); }
        /* ab dem Mittelgelenk: erst mittel, ab dem Endgelenk steiler (Endglied fast senkrecht auf die Taste) */
        const u = Math.min(1.25, (s - pip) / Math.max(0.05, fs.sEnd - pip)), ud = Math.max(0, (s - dip) / Math.max(0.05, fs.sEnd - dip));
        const f = 0.55 * Math.pow(Math.min(u, 1), 1.25) + 0.45 * Math.min(1, ud) * Math.min(1, ud) + (u > 1 ? (u - 1) * 1.6 : 0);
        return zP - (zP - zT) * f;
      };
      const C = (s, o2) => { const d = fx.P(s); o2[0] = b.B[0] + b.u[0] * d; o2[1] = b.B[1] + b.u[1] * d; o2[2] = Z(s); return o2; };
      /* Gelenkpunkte für das echte Handmodell: Grund-, Mittel-, Endgelenk, Kuppe (Daumen: Wurzel, Grund-, Endgelenk, Kuppe) */
      { const JJ = this.J || (this.J = [0, 1, 2, 3, 4].map(() => [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]])), J = JJ[f], tipS = fs.sEnd + fs.capR / La * 0.85;
        if (th) { C(fs.S[0], J[0]); C(0, J[1]); C(b.f.pip, J[2]); C(tipS, J[3]); } else { C(0, J[0]); C(b.f.pip, J[1]); C(b.f.dip, J[2]); C(tipS, J[3]); }
        J[3][2] += fs.capR * 2.4; J[2][2] += fs.capR * 1.2; J[1][2] += fs.capR * 0.5;   /* die Kuppe liegt auf der Taste, nicht in ihr */ (this.Jpr || (this.Jpr = [1, 1, 1, 1, 1]))[f] = prF; }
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
        const sl = (th ? 0.92 : 0.9) * (1 - 0.2 * Math.max(0, Math.min(1, s / Math.max(0.3, fs.sEnd))));   /* kräftig an der Wurzel, schmaler zur Kuppe */
        const tg = tang(s); ring(r, C(s, CC), tg, w * sl, w * sl * (th && s < 0 ? 0.55 : 0.8), s, 1, jw);
      }
      /* Kuppe: halbe Kugel am Ende des Endglieds */
      const se = fs.sEnd, ce = C(se, this.ce || (this.ce = [0, 0, 0])), te0 = tang(se - 0.02), te = this.te || (this.te = [0, 0, 0]); te[0] = te0[0]; te[1] = te0[1]; te[2] = te0[2];
      const hw0 = KH.halfW(b.f, se) * 0.9 * (th ? 0.92 : 0.9) * 0.8, nS = fs.S.length;
      for (let q = 1; q <= CAPN; q++) {
        const ph = q / CAPN * Math.PI / 2, cr = Math.cos(ph), sr = Math.sin(ph);
        const c = CC; c[0] = ce[0] + te[0] * fs.capR * sr; c[1] = ce[1] + te[1] * fs.capR * sr; c[2] = ce[2] + te[2] * fs.capR * sr;
        const flat = 1 - 0.22 * prF * sr;   /* gedrückt: Kuppe leicht platt */
        ring(nS + q - 1, c, te, Math.max(0.3, hw0 * cr * (1 + 0.06 * prF)), Math.max(0.3, hw0 * 0.8 * cr * flat), se + fs.capR / La * sr, 1, 0);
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
      for (let q = 1; q < 5; q++) { const B = bs[q].B, dd = (x - B[0]) * (x - B[0]) + (y - B[1]) * (y - B[1]); z += 13 * Math.exp(-dd / (24 * 24)); }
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
      const x = XY[i2], y0 = XY[i2 + 1], y = y0 > 330 ? 330 + (y0 - 330) * 0.8 : y0;   /* Handrücken etwas kürzer: die Finger wirken länger */
      const low = 0.78 + 0.22 * (1 - smooth(380, 470, y));
      P[k] = x; P[k + 1] = y; P[k + 2] = (PZ[r] + (r > 1 ? bump(x, y) : 0)) * (r > 0 ? low : 1) * HZ;
      UV[k] = 0; UV[k + 1] = 1; UV[k + 2] = r === 1 ? 0.6 : 0;
    }
    const kc = po + PK.length * NP * 3;
    P[kc] = cx0; P[kc + 1] = cy0; P[kc + 2] = PZ[PZ.length - 1] * (0.78 + 0.22 * (1 - smooth(380, 470, cy0))) * HZ; UV[kc] = 0; UV[kc + 1] = 1; UV[kc + 2] = 0;
    /* Handgelenk: kurz, ohne Unterarm und ohne Ärmel; im Shader läuft es weich ins Durchsichtige aus (uWf) */
    const wo = this.wo * 3;
    const RY = [400, 428, 456, 482, 506, 528, 548, 566, 582, 596, 608, 618, 626, 632];
    for (let r = 0; r < WR; r++) {
      const y = RY[r], t = Math.min(1, (y - 400) / 232);
      const hw = 74 - 6 * t, hh = (42 - 4 * t) * 0.85, zc = (120 - 22 * t) * HZ;
      for (let j = 0; j < WT; j++) {
        const an = j / WT * Math.PI * 2, k = wo + (r * WT + j) * 3;
        P[k] = 262 + Math.sin(an) * hw; P[k + 1] = y; P[k + 2] = zc + Math.cos(an) * hh;
        UV[k] = y; UV[k + 1] = Math.cos(an); UV[k + 2] = 0;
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


/* ---------- Echtes Handmodell (WebXR "generic-hand", MIT-Lizenz) mit 25 Gelenken ----------
   Die Fingerplanung liefert Gelenkpunkte (HandMesh.J); das Modell wird ausgerichtet und jedes Glied zeigt per
   inverser Kinematik auf das nächste Gelenk. So bleiben Tasten, Finger und Noten exakt wie vorher. */
const RIG = { src: null, loading: false, failed: false };
export function loadRig(url) {
  if (RIG.loading) return; RIG.loading = true;
  new GLTFLoader().load(url || 'hand3d.glb', (g) => { RIG.src = g.scene; }, undefined, () => { RIG.failed = true; });
}
const CHAINS = [['thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip']].concat(
  ['index', 'middle', 'ring', 'pinky'].map((n) => ['-finger-phalanx-proximal', '-finger-phalanx-intermediate', '-finger-phalanx-distal', '-finger-tip'].map((x) => n + x)));
const _v1 = new Vector3(), _v2 = new Vector3(), _v3 = new Vector3(), _q1 = new Quaternion(), _q2 = new Quaternion(), _q3 = new Quaternion(), _m1 = new Matrix4(), _m2 = new Matrix4();
class RigHand {
  constructor(scene) {
    this.root = skClone(RIG.src); this.root.matrixAutoUpdate = false;
    this.B = {}; this.root.traverse((o) => { if (o.isBone) this.B[o.name] = o; if (o.isSkinnedMesh) { this.mesh = o; o.frustumCulled = false; } });
    this.rest = {}; for (const n in this.B) this.rest[n] = this.B[n].quaternion.clone();
    this.restP = {}; for (const n in this.B) this.restP[n] = this.B[n].position.clone();
    this.root.matrix.identity(); this.root.updateMatrixWorld(true);
    this.rp = {}; for (const n in this.B) this.rp[n] = new Vector3().setFromMatrixPosition(this.B[n].matrixWorld);
    this.U = { uRimC: { value: new Color(1, 1, 1) }, uRimK: { value: 0.7 }, uKeyC: { value: new Color(1, 1, 1) }, uPr: { value: 0 }, uEdgeM: { value: new Color(0.86, 0.6, 0.4) }, uEdgeK: { value: 0.5 },
      uAct: { value: new Float32Array(64) }, uActCol: { value: new Float32Array(48) }, uActN: { value: 0 }, uKw: { value: 20 }, uDpr: { value: 2 }, uH: { value: 800 }, uKT: { value: 600 }, uKL: { value: 0 } };   /* Runde 44: Tastenlicht */
    /* Toon-Haut nach Masterprompt: drei Schattierungsstufen, Hautton mit Farbstich der Notenfarbe, weiches Randlicht, dünne Kontur */
    const gm3 = new DataTexture(new Uint8Array([128, 128, 128, 255, 182, 182, 182, 255, 228, 228, 228, 255, 255, 255, 255, 255]), 4, 1, RGBAFormat); gm3.minFilter = gm3.magFilter = LinearFilter;   /* weiche Stufen wie im Referenzbild */ gm3.needsUpdate = true;
    const m = new MeshToonMaterial({ color: 0xe8c9a8, gradientMap: gm3, side: FrontSide, transparent: true, depthWrite: true });   /* nur Außenseite: kein dunkles Inneres an der offenen Handgelenkkante */
    const U = this.U;
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vPy;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPy = position.y;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vPy; uniform vec3 uRimC; uniform float uRimK; uniform float uPr; uniform vec3 uEdgeM; uniform float uEdgeK; uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN; uniform float uKw, uDpr, uH, uKT, uKL;\nvec3 keyLight() { vec2 fp = vec2(gl_FragCoord.x, uH * uDpr - gl_FragCoord.y) / uDpr; vec3 kl = vec3(0.0); for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dx = (fp.x - uAct[j].x) / max(1.0, uKw * 1.35); kl += uActCol[j] * exp(-dx * dx) * clamp(uAct[j].z, 0.0, 1.3); } return min(kl, vec3(1.3)) * exp(-max(0.0, fp.y - uKT) / max(1.0, uKw * 4.0)) * uKL; }')
        .replace('#include <color_fragment>', '#include <color_fragment>\n  { float fe = 1.0 - abs(normalize(vNormal).z); diffuseColor.rgb *= mix(vec3(1.0), uEdgeM, smoothstep(0.3, 0.85, fe) * uEdgeK); vec3 kL = keyLight(); float kA = clamp(max(kL.r, max(kL.g, kL.b)), 0.0, 1.0); vec3 kC = kL / max(0.001, max(kL.r, max(kL.g, kL.b))); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(kC, vec3(1.0), 0.18) * 1.05, kA * 0.72); }   /* Runde 44 (Prüfer r50: Hände ohne Tastenlicht, Haut L 173 bis 182 #EAA871 Sättigung 0,50; Referenz Thema 3 L 144 #E0762D 0,75, Vorbildvideo: die Hand über der klingenden Taste leuchtet in deren Farbe): Finger über einer klingenden Taste färben sich in der Notenfarbe, nach unten zur Handfläche auslaufend */   /* Runde 19: Randtönung vor dem Licht, die Lichtkante bleibt obenauf */')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  { float fr = pow(1.0 - abs(normalize(vNormal).z), 2.0); totalEmissiveRadiance += uRimC * (smoothstep(0.22, 0.55, fr) * 0.35 + smoothstep(0.42, 0.72, fr) * 1.2) * uRimK; totalEmissiveRadiance += keyLight() * (0.2 + 0.5 * smoothstep(0.3, 0.75, fr)); }   /* Runde 24 (Prüfer r30: Hände ohne sichtbare Lichtkante, nur dunkle Kontur #532E16; Referenz Thema 3 und 5: schmale helle Kante in der Handfarbe): breiter Schein schwächer, schmale Kante deutlich heller */   /* Runde 16 (Prüfer r21: hellste 5 % #F0B381 statt #FDDA87): schmale helle Lichtkante außen dazu */')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n  { float L = dot(gl_FragColor.rgb, vec3(0.3, 0.59, 0.11)); gl_FragColor.rgb = max(vec3(0.0), vec3(L) + (gl_FragColor.rgb - vec3(L)) * mix(1.75, 1.05, smoothstep(0.5, 0.85, L))); }   /* Runde 19 (Prüfer r24: Hände flach, Vorlage Licht #FCD199 bis Schatten #C67440): Schattenseite warm und satt statt grau */\n  gl_FragColor.a *= 1.0 - smoothstep(0.042, 0.058, vPy);');
    };
    /* Kontur: dieselbe Haut, nach außen geschoben, nur Rückseiten, dunkles Braun mit etwas Notenfarbe */
    const om = new MeshBasicMaterial({ color: 0x3a2622, side: BackSide, transparent: true, depthWrite: false });
    om.onBeforeCompile = (sh) => {
      sh.uniforms.uOw = this.U.uOw;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vPy; uniform float uOw;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPy = position.y;')
        .replace('#include <skinning_vertex>', '#include <skinning_vertex>\n  transformed += normalize(objectNormal) * uOw;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vPy;')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n  gl_FragColor.a *= 1.0 - smoothstep(0.0, 0.03, vPy);');
    };
    this.U.uOw = { value: 0.0011 };   /* Runde 24 (Prüfer r30): Kontur dünner */
    const ol = new SkinnedMesh(this.mesh.geometry, om); ol.bind(this.mesh.skeleton, this.mesh.bindMatrix); ol.frustumCulled = false; ol.renderOrder = this.mesh.renderOrder - 0.1;
    this.mesh.parent.add(ol); this.ol = ol; this.omat = om;
    this.mesh.material = m; this.mat = m;
    scene.add(this.root);
  }
  /* Anatomische Finger: Gliedlängen aus dem Modell, Mittel- und Endgelenk beugen sich gemeinsam (Endgelenk 3/4 des Mittelgelenks).
     Gesucht werden Grund- und Mittelgelenkwinkel, mit denen die Kuppe auf ihrem Ziel liegt. Ruhende Finger und der Daumen
     rücken seitlich an ihre natürliche Lage (keine Seestern-Hand). */
  anat(T, PR) {
    const rp = this.rp;
    if (!this.LR) {
      this.LR = CHAINS.map((ch) => [0, 1, 2].map((i) => rp[ch[i + 1]].distanceTo(rp[ch[i]])));
      const lat = rp['index-finger-phalanx-proximal'].clone().sub(rp['pinky-finger-phalanx-proximal']).normalize();
      const fw = rp['middle-finger-phalanx-proximal'].clone().sub(rp.wrist).normalize();
      const up = new Vector3().crossVectors(fw, lat).normalize(); if (up.x < 0) up.negate();
      this.UP = up; this.LAT = lat; this.FW = fw;
      this.NAT = CHAINS.map((ch) => rp[ch[3]].clone().sub(rp[ch[0]]).dot(lat));
    }
    const UP = this.UP, LAT = this.LAT, d3 = new Vector3(), F = new Vector3();
    for (let f = 0; f < 5; f++) {
      const ch = T[f], pr = PR ? PR[f] || 0 : 1, m = ch[0], tip = ch[3];
      if (pr < 0.5) {
        const cur = d3.copy(tip).sub(m).dot(LAT), k = (f === 0 ? 0.75 : 0.85) * (1 - pr * 2), want = f === 0 ? this.NAT[0] * 0.25 : 0, sh = (want - cur) * k;   /* ruhende Finger fast parallel, Daumen nah an der Hand */
        for (let i = 1; i < 4; i++) ch[i].addScaledVector(LAT, sh * i / 3);
      }
      if (f === 0) continue;
      const L = this.LR[f];
      d3.copy(tip).sub(m); const u0 = d3.dot(UP), u = u0 * 0.55; F.copy(d3).addScaledVector(UP, -u0); let d = F.length();   /* flacher als in echt: in der schrägen Ansicht wirken die Finger sonst kurz wie Haken; die Kuppe bleibt über ihrer Taste */
      tip.addScaledVector(UP, u - u0);
      if (d < 1e-6) { F.copy(this.FW); d = 1e-6; } else F.multiplyScalar(1 / d);
      const at = (a, b) => { const c = 0.75 * b; let x = L[0] * Math.cos(a), y = -L[0] * Math.sin(a); x += L[1] * Math.cos(a + b); y -= L[1] * Math.sin(a + b); x += L[2] * Math.cos(a + b + c); y -= L[2] * Math.sin(a + b + c); return (x - d) * (x - d) + (y - u) * (y - u) + 6e-5 * b * b; };   /* gestreckte Finger bevorzugen: lieber ein paar Bildpunkte neben dem Ziel als ein Haken */
      let ba = 0.2, bb = 0.8, be = 1e9;
      for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) { const a = -0.05 + i * 0.025, b = 0.1 + j * 0.0225, e = at(a, b); if (e < be) { be = e; ba = a; bb = b; } }   /* nur leicht gebeugt wie auf dem Referenzbild; liegt das Ziel zu nah, greift die Kuppe weiter vorn auf dieselbe Taste */
      let st = 0.04; for (let it = 0; it < 4; it++, st *= 0.5) for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const a = Math.min(0.45, Math.max(-0.05, ba + i * st)), b = Math.min(0.55, Math.max(0.1, bb + j * st)), e = at(a, b);   /* Referenz: Finger fast gestreckt, je Gelenk 5 bis 15 Grad */ if (e < be) { be = e; ba = a; bb = b; } }
      const c = 0.75 * bb, A = [ba, ba + bb, ba + bb + c];
      if (typeof window !== 'undefined' && window.__rigDbg) (window.__rigDbg.ab || (window.__rigDbg.ab = [])).push([f, +ba.toFixed(2), +bb.toFixed(2), +Math.sqrt(be).toFixed(3), +d.toFixed(3), +u.toFixed(3), L.map((x) => +x.toFixed(3))]);
      let x = 0, y = 0;
      for (let i = 0; i < 3; i++) { x += L[i] * Math.cos(A[i]); y -= L[i] * Math.sin(A[i]); ch[i + 1].copy(m).addScaledVector(F, x).addScaledVector(UP, y); }
      /* erreicht die Kuppe ihr Ziel nicht ganz, dann die letzten Glieder leicht strecken, damit sie auf der Taste liegt */
      const miss = ch[3].distanceTo(tip), tot = L[0] + L[1] + L[2];
      if (miss > tot * 0.04 && tip.distanceTo(m) > ch[3].distanceTo(m)) { const k = Math.min(1, (miss - tot * 0.04) / (tot * 0.2)); ch[3].lerp(tip, 0.6 * k); ch[2].lerp(ch[2].clone().add(d3.copy(tip).sub(ch[3]).multiplyScalar(0.5)), 0.6 * k); }
    }
  }
  /* J: Gelenkpunkte im Foto-Raum, W: Handgelenk, gm: Foto-Raum -> Welt, back: Richtung des Handrückens im Foto-Raum */
  pose(J, W, gm, PR) {
    const B = this.B, rp = this.rp;
    for (const n in B) { B[n].quaternion.copy(this.rest[n]); B[n].position.copy(this.restP[n]); }
    this.root.matrix.identity(); this.root.updateMatrixWorld(true);
    /* Ausrichtung: Rahmen aus Handgelenk, Zeige- und Kleinfinger-Grundgelenk, Mittelfinger */
    const fr = (o, idx, pk, mid, back, out) => {
      const a = _v1.set(idx[0] - pk[0], idx[1] - pk[1], idx[2] - pk[2]).normalize();
      const b = _v2.set(mid[0] - o[0], mid[1] - o[1], mid[2] - o[2]); b.addScaledVector(a, -a.dot(b)).normalize();
      const c = _v3.crossVectors(a, b); if (c.dot(back) < 0) c.negate();
      out.makeBasis(a, b, c); return out;
    };
    const A = (v) => [v.x, v.y, v.z];
    const Fr = fr(A(rp.wrist), A(rp['index-finger-phalanx-proximal']), A(rp['pinky-finger-phalanx-proximal']), A(rp['middle-finger-phalanx-proximal']), new Vector3(1, 0, 0), _m1);
    const Ft = fr(W, J[1][0], J[4][0], J[2][0], new Vector3(0, 0, 1), _m2.clone());
    const lr = rp.wrist.distanceTo(rp['middle-finger-phalanx-proximal']), lt = Math.hypot(J[2][0][0] - W[0], J[2][0][1] - W[1], J[2][0][2] - W[2]);
    const sc = lt / lr * 1.12;   /* Handfläche und Finger etwas kräftiger, wie auf dem Referenzbild; Gelenke sitzen trotzdem auf ihren Zielen */
    /* rig = T(W) * Ft * Fr^T * S * T(-wrist) */
    const R = Ft.multiply(_m1.clone().transpose());
    const rig = new Matrix4().makeTranslation(W[0], W[1], W[2]).multiply(R).multiply(new Matrix4().makeScale(sc, sc, sc)).multiply(new Matrix4().makeTranslation(-rp.wrist.x, -rp.wrist.y, -rp.wrist.z));
    const inv = rig.clone().invert();
    /* Gelenkziele in den Modellraum */
    const T = J.map((ch) => ch.map((p) => new Vector3(p[0], p[1], p[2]).applyMatrix4(inv)));
    this.anat(T, PR);
    /* Das Modell hat ein flaches Skelett (alle Gelenke hängen am Armature): jedes Glied wird direkt gesetzt.
       Lage = Zielgelenk, Drehung = Ruhedrehung, gedreht so, dass es aufs nächste Zielgelenk zeigt. */
    const arm = this.armInv || (this.armInv = B.wrist.parent.matrixWorld.clone().invert());
    const armQ = this.armQ || (this.armQ = new Quaternion().setFromRotationMatrix(B.wrist.parent.matrixWorld).invert());
    if (!this.rwq) { this.rwq = {}; for (const n in B) this.rwq[n] = B[n].getWorldQuaternion(new Quaternion()); }
    for (let f = 0; f < 5; f++) {
      const ch = CHAINS[f];
      for (let i = 0; i < 4; i++) {
        const bo = B[ch[i]], tg = T[f][i];
        let wq;
        if (i < 3) {
          const rd = _v1.copy(rp[ch[i + 1]]).sub(rp[ch[i]]).normalize(), td = _v2.copy(T[f][i + 1]).sub(tg);
          if (td.lengthSq() < 1e-14) td.copy(rd); else td.normalize();
          _q1.setFromUnitVectors(rd, td); wq = _q2.copy(this.rwq[ch[i]]).premultiply(_q1); this.lastQ = (this.lastQ || new Quaternion()).copy(wq);
        } else wq = _q2.copy(this.lastQ);
        bo.position.copy(tg).applyMatrix4(arm);
        bo.quaternion.copy(armQ).multiply(wq);
      }
    }
    this.root.updateMatrixWorld(true);
    /* Prüfwert: größter Abstand Kuppe zu Ziel, im Foto-Raum */
    let er = 0; this.errs = []; for (let f = 0; f < 5; f++) { const tp = new Vector3().setFromMatrixPosition(B[CHAINS[f][3]].matrixWorld), b0 = new Vector3().setFromMatrixPosition(B[CHAINS[f][0]].matrixWorld); const e = tp.distanceTo(T[f][3]) * sc; this.errs.push([+e.toFixed(1), +(b0.distanceTo(T[f][0]) * sc).toFixed(1)]); er = Math.max(er, e); } this.err = er;
    this.root.matrix.multiplyMatrices(gm, rig); this.root.matrixWorldNeedsUpdate = true; this.root.updateMatrixWorld(true);
  }
}

export class Hands3D {
  constructor(R) {
    this.R = R;
    this.scene = new Scene();
    this.cam = new OrthographicCamera(0, 1, 0, -1, -1e5, 1e5);
    this.cam.position.set(0, 0, 0); this.cam.up.set(0, SIN, COS); this.cam.lookAt(new Vector3(0, COS, -SIN));
    this.deck = new Deck(this.scene);
    /* Licht für das echte Handmodell (die eigenen Formeln der übrigen Teile rechnen ihr Licht selbst) */
    this.scene.add(new HemisphereLight(0xfff2e8, 0x8a5a5a, 1.05)); const dl = new DirectionalLight(0xfff8f0, 2.5); dl.position.set(-0.45, -0.55, 1.5); this.scene.add(dl);
    this.rigs = {}; loadRig();
    /* Hauttöne aus dem Masterprompt 5.1: Licht #F6E2C6, Mittelton #E8C9A8, Schatten #C99D80, Kontur #3A2622 */
    /* warme Haut wie auf Bild 7 */
    const st = { light: [255, 222, 196], top: [244, 194, 156], mid: [222, 158, 120], dark: [172, 104, 76], nail: [252, 224, 210] };
    this.st = st;
    this.U = {
      uLightC: v3(st.light), uBase: v3(st.top), uMid: v3(st.mid), uShadow: v3(st.dark), uNail: v3(st.nail),
      uRim: v3([164, 107, 255]), uOut: v3([58, 38, 34]), uKey: v3([255, 255, 255]), uPink: v3([255, 214, 214]), uKeyY: { value: [0, 1e5] },
      uPr: { value: [0, 0, 0, 0, 0] }, uSEnd: { value: [1, 1, 1, 1, 1] }, uPip: { value: [0.5, 0.5, 0.5, 0.5, 0.5] }, uDip: { value: [0.7, 0.7, 0.7, 0.7, 0.7] },
      uKn: { value: new Float32Array(8) }, uAct: { value: new Float32Array(64) }, uActCol: { value: new Float32Array(48) }, uActN: { value: 0 }, uKw: { value: 20 },
      uFade: { value: [1e5, 1e5 + 1] }, uWf: { value: [440, 505] }, uAlpha: { value: 1 }, uRimK: { value: 1 }, uHullK: { value: 1 }, uOw: { value: 3 }, uSh: { value: [0, 0] }, uFlat: { value: 0 }, uSin: { value: SIN }, uCos: { value: COS }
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
    this.deck.show(true);
    this.deck.refl = true; this.deck.show(true);
    if (window.KTHand && window.KTHand.palmGeom) ['L', 'R', 'Lg', 'Rg'].forEach((k) => { const h = this.ensure(k); h.build({ thumb: 0, d: [0, 0, 0, 0, 0], k: [1, 1, 1, 1, 1], pr: [0, 0, 0, 0, 0] }, 1, 0); h.group.visible = true; h.mirrorG.visible = true; });
    R.compile(this.scene, this.cam);
    for (const k in this.hands) { this.hands[k].group.visible = false; this.hands[k].mirrorG.visible = false; }
    this.deck.show(false);
  }
  /* pose wie in der 2D-Hand; m = [a, b, c, d, e, f]: Fotopunkt -> Bildschirm (CSS-Pixel); o: Farben, Ausblenden, Maßstab */
  set(k, pose, m, o) {
    if (!window.KTHand || !window.KTHand.palmGeom) return;
    const h = this.ensure(k);
    const U = o.U || 1;
    h.build(pose, U, this.deck.hb);
    /* Bildschirm (Draufsicht): x nach rechts, y nach unten. Welt: y nach hinten (gestreckt, damit die gekippte Kamera
       die Tastenfläche genau dort zeigt, wo sie in der Draufsicht lag), z nach oben */
    this.mat.set(m[0], m[2], 0, m[4], -m[1] / SIN, -m[3] / SIN, 0, -m[5] / SIN, 0, 0, U, 0, 0, 0, 0, 1);
    h.group.matrix.copy(this.mat); h.group.matrixWorldNeedsUpdate = true;
    /* Spiegelbild: an der Bodenebene vor den Tasten gespiegelt */
    const z0 = -this.deck.u.uZw.value * 1.05;
    this.mflip = this.mflip || new Matrix4();
    this.mflip.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, -1, 2 * z0, 0, 0, 0, 1);
    h.mirrorG.matrix.multiplyMatrices(this.mflip, this.mat); h.mirrorG.matrixWorldNeedsUpdate = true;
    h.mirrorG.visible = false;   /* gespiegelte Hand: durchscheinend überlagert sah sie unruhig aus, gespiegelt werden nur die Tasten */
    const u = h.U;
    const c3 = (a, c) => { a[0] = c[0] / 255; a[1] = c[1] / 255; a[2] = c[2] / 255; };
    c3(u.uRim.value, o.col); c3(u.uKey.value, o.key || o.col);
    const sk = o.skin || this.st;
    if (o.tint) {
      /* RESONANCE: die ganze Hand trägt die Farbe ihrer Noten; drei klare Stufen, damit die Form lesbar bleibt */
      const t = o.tint, C = o.col, mx = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k], W = [255, 255, 255], D = [34, 18, 40];
      const mt = (skc, tc) => mx(skc, tc, t);
      c3(u.uLightC.value, mt(sk.light, mx(C, W, 0.6))); c3(u.uBase.value, mt(sk.top, mx(C, W, 0.3))); c3(u.uMid.value, mt(sk.mid, mx(C, W, 0.04)));
      c3(u.uShadow.value, mt(sk.dark, mx(C, D, 0.42))); c3(u.uNail.value, mt(sk.nail, mx(C, W, 0.72)));
      c3(u.uOut.value, o.ghost ? mx(C, W, 0.35) : mx(C, D, 0.78)); c3(u.uPink.value, [255, 236, 236]);
      if (o.ghost) { c3(u.uShadow.value, mx(C, W, 0.15)); c3(u.uMid.value, mx(C, W, 0.35)); c3(u.uBase.value, mx(C, W, 0.55)); }   /* Geisterhand nur in hellen Stufen */
    } else { c3(u.uLightC.value, sk.light); c3(u.uBase.value, sk.top); c3(u.uMid.value, sk.mid); c3(u.uShadow.value, sk.dark); c3(u.uNail.value, sk.nail); c3(u.uOut.value, [58, 38, 34]); c3(u.uPink.value, [255, 214, 214]); }
    u.uHullK.value = o.hullK || 1; h.shadow.visible = !o.ghost; h.glow.visible = !o.ghost;
    if (o.ghost && !h.ghostSet) {   /* Geisterhand schreibt keine Tiefe: sie darf die echte Hand nie verdecken oder Löcher stanzen */
      h.ghostSet = true; [h.body, h.hull].forEach((me) => { me.renderOrder += 10; me.material.blending = 2; me.material.depthWrite = false; });   /* addiert nur Licht: die Geisterhand kann nichts abdunkeln */   /* nach der echten Hand zeichnen: verdeckt sich selbst sauber, stanzt aber keine Löcher */
    }
    if (o.keyY) { u.uKeyY.value[0] = o.keyY[0]; u.uKeyY.value[1] = o.keyY[1]; }
    for (let i = 0; i < 5; i++) u.uPr.value[i] = pose.pr ? pose.pr[i] || 0 : 0;
    u.uFade.value[0] = o.fade ? o.fade[0] : 1e5; u.uFade.value[1] = o.fade ? o.fade[1] : 1e5 + 1;
    u.uAlpha.value = o.alpha == null ? 1 : o.alpha;
    u.uOw.value = (o.ow || 1.6) / U;
    /* Licht von oben links vorn: Schatten fällt nach rechts unten, je höher, desto weiter */
    /* Licht oben vorn links: Schatten fallen nach hinten rechts auf die Tasten */
    u.uSh.value[0] = 0.18; u.uSh.value[1] = 0.6;
    u.uRimK.value = o.rim == null ? 1 : o.rim;
    h.group.visible = true;
    /* echtes Handmodell, sobald geladen */
    const useRig = RIG.src && o.rig !== false && h.J;
    if (useRig) {
      const rg = this.rigs[k] || (this.rigs[k] = new RigHand(this.scene));
      const Wt = [262, 432, 86];
      rg.pose(h.J, Wt, this.mat, h.Jpr); if (typeof window !== 'undefined' && window.__rigDbg) window.__rigDbg[k] = JSON.parse(JSON.stringify(h.J));
      const C3 = (c) => new Color(c[0] / 255, c[1] / 255, c[2] / 255);
      const t = o.tint || 0, skin = C3([250, 214, 190]), nc = C3(o.col || [255, 255, 255]);
      const cool = Math.max(0, Math.min(1, ((o.col || [0, 0, 0])[2] - (o.col || [0, 0, 0])[0]) / 160)), ncl = nc.clone().lerp(new Color(1, 1, 1), 0.18 * (1 - cool));
      const pinkish = Math.max(0, Math.min(1, ((o.col || [0, 0, 0])[2] - (o.col || [0, 0, 0])[1]) / 90));   /* Pink braucht mehr Anteil, sonst wirkt es lachsfarben */
      rg.mat.color.copy(C3([250, 204, 150])).lerp(ncl, o.ghost ? 0.78 : 0.27 + 0.22 * cool + 0.14 * pinkish * (1 - cool));   /* Runde 44 (Prüfer r50: linke Geisterhand auf Elfenbein #EAD2BD gegen freie Taste #E2CAC5, unsichtbar): Geisterhand satter in ihrer Farbe */
      if (cool > 0.3) { const hsl = {}; rg.mat.color.getHSL(hsl); rg.mat.color.setHSL(hsl.h, Math.min(1, hsl.s * 1.2 + 0.05), hsl.l); }   /* blaue Hände: Farbe statt Grau */   /* kühle Notenfarben brauchen mehr Anteil, sonst wird die Haut grau */   /* Ausgabe der Bühne ist ohne Umrechnung: Farben direkt, sonst wirken sie zu satt */   /* Hautton #E8C9A8 mit Farbstich der Notenfarbe (Masterprompt 9, Referenzbild) */
      rg.omat.color.copy(C3(o.ghost ? [70, 40, 60] : [138, 74, 48])).lerp(nc, o.ghost ? 0.72 : 0.28);   /* Runde 24: Kontur mehr in Handfarbe, wirkt weniger wie ein schwarzer Strich */ rg.omat.opacity = o.ghost ? Math.min(1, (o.ga || 0) * 0.9) : (o.alpha == null ? 1 : o.alpha) * 0.9; rg.ol.visible = true; rg.U.uOw.value = o.ghost ? 0.0015 : 0.0006;   /* Runde 31 (Prüfer r37: Kontur 3 bis 4 px fast schwarz L 53, Hände wirken wie Aufkleber; Geisterhand auf weißen Tasten nur 2 bis 10 L Unterschied, praktisch unsichtbar): Kontur etwa 1 pt in dunklem Hautton, die Geisterhand zeigt einen Umriss in ihrer Handfarbe */
      rg.U.uRimC.value.copy(nc).lerp(new Color(1, 0.97, 0.82), 0.4); rg.U.uRimK.value = (o.ghost ? 0.9 : 0.72) * (o.rim == null ? 1 : Math.max(0.4, o.rim));
      rg.U.uEdgeM.value.setRGB(0.86, 0.6, 0.4).lerp(new Color(0.62, 0.68, 0.94), cool); rg.U.uEdgeK.value = o.ghost ? 0 : 0.5;   /* Runde 19: zum Rand hin sattes Orangebraun (kühle Hände: sattes Blau) */
      rg.mat.opacity = o.alpha == null ? 1 : o.alpha; rg.mat.depthWrite = !o.ghost; rg.mat.blending = 1;   /* Runde 44: Geisterhand normal gedeckt statt nur addiertes Licht, sonst bleibt sie auf hellen Tasten unsichtbar; sie erscheint nur mindestens drei Tasten neben der echten Hand */
      rg.root.visible = true; rg.used = true;
      h.body.visible = false; h.hull.visible = false; h.glow.visible = false; h.shadow.visible = false; if (h.mirrorG) h.mirrorG.visible = false;
    } else { h.body.visible = true; h.hull.visible = true; if (this.rigs[k]) this.rigs[k].root.visible = false; }
    this.used[k] = true;
  }
  act(A, kw, P) { for (const k in this.hands) { const u = this.hands[k].U; u.uAct.value = A.uAct.value; u.uActCol.value = A.uActCol.value; u.uActN.value = A.uActN.value; u.uKw.value = kw; }
    for (const k in this.rigs) { const u = this.rigs[k].U; u.uAct.value = A.uAct.value; u.uActCol.value = A.uActCol.value; u.uActN.value = A.uActN.value; u.uKw.value = kw; u.uDpr.value = this.R.getPixelRatio(); u.uH.value = this.H || 800; if (P) u.uKT.value = P.keyTop; u.uKL.value = P && P.fx ? 1 : 0; } }
  end() { for (const k in this.hands) if (!this.used[k]) { this.hands[k].group.visible = false; this.hands[k].mirrorG.visible = false; if (this.rigs[k]) this.rigs[k].root.visible = false; } }
  visible() { if (this.deck.on) return true; for (const k in this.used) return true; return false; }
  resize(W, H) { this.H = H; this.cam.left = 0; this.cam.right = W; this.cam.top = 0; this.cam.bottom = -H; this.cam.updateProjectionMatrix(); }
}

/* ---------- Klaviatur in 3D: Elfenbein und Klavierlack, Tasten kippen beim Drücken vorn nach unten ---------- */
const VERT_KEY3 = `
attribute vec4 aRect; attribute vec4 aK; attribute vec3 aCol;
uniform float uKeyTop, uS, uC, uZw, uHb, uDp, uBk, uFront, uH, uW, uWob, uPs;
varying vec3 vN; varying vec3 vQ; varying vec3 vON; varying vec4 vK; varying vec3 vCol; varying float vX; varying float vMy;
void main(){
  vec3 q = position + 0.5;
  float blk = aK.x, pr = clamp(aK.y, 0.0, 1.0);
  float x = aRect.x + q.x * aRect.z;
  float yb = blk > 0.5 ? uKeyTop + uHb * uC * 0.9 : uKeyTop;      /* hinten (schwarze Tasten etwas vor, damit sie nicht über die Linie ragen) */
  float yf = aRect.y + aRect.w;                                    /* vorn, Draufsicht */
  float ytd = mix(yf, yb, q.y);
  float top = blk > 0.5 ? uHb : 0.0, bot = -uZw;
  float z = mix(bot, top, q.z) - pr * uDp * (1.0 - q.y);           /* gedrückt: vorn tiefer */
  vec3 w = vec3(x, -ytd / uS, z);
  vN = normalize(normalMatrix * normal); vON = normal; vQ = q; vK = aK; vCol = aCol; vX = x;
  vMy = -(w.y * uS + w.z * uC);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  /* Referenz-Bühne 14.12.: Perspektive wie im Referenzbild, vorn breiter als an der Trefferlinie (Mitte fest) */
  gl_Position.x *= 1.0 + uPs * clamp((vMy - uKeyTop) / max(1.0, uFront - uKeyTop), 0.0, 1.0);
#ifdef MIRROR
  /* glänzender Boden: die Klaviatur spiegelt sich an ihrer Vorderkante, leicht gewellt */
  float yfc = 1.0 - 2.0 * uFront / uH;
  gl_Position.y = 2.0 * yfc * gl_Position.w - gl_Position.y;
  vMy = 2.0 * uFront - vMy;
  gl_Position.x += sin(vMy * 0.35) * 2.0 * uWob / uW;   /* Runde 36 (Prüfer r42: Spiegelungen klingender Tasten als Schlangenlinien auch ohne Wasser; Referenz gerade, weiche Streifen): Wellen nur in Teich und Mondnacht */
#endif
}`;
const FRAG_KEY3 = `
uniform vec3 uW0, uW1, uW2, uB0, uB1, uB2, uLine, uFr0, uFr1, uBv;
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN; uniform float uKw, uFront, uMirA, uW, uLum, uT, uV2, uCl; uniform vec3 uLt, uRt;
varying vec3 vN; varying vec3 vQ; varying vec3 vON; varying vec4 vK; varying vec3 vCol; varying float vX; varying float vMy;
vec3 sc2(vec3 v){ float m = max(v.r, max(v.g, v.b)); return clamp(m - (m - v) * 1.15, 0.0, 1.0); }
void main(){
#ifdef MIRROR
  if (vMy < uFront) discard;   /* Spiegelbild nur auf dem Boden, nicht hinter den Tasten */
#endif
  float blk = vK.x, pr = clamp(max(vK.y, vK.w), 0.0, 1.0), fl = vK.z;   /* Runde 6: Farbe folgt dem Klingen, auch wenn der Finger schon weiter ist */
  vec3 c;
  float topF = step(0.5, vON.z), frontF = step(0.5, -vON.y), side = 1.0 - topF - frontF;
  float ex = min(vQ.x, 1.0 - vQ.x);                                 /* Abstand zur Seitenkante 0..0,5 */
  if (blk < 0.5) {
    vec3 top = mix(uW2, uW0, smoothstep(0.0, 0.5, vQ.y));   /* Runde 13: Spezifikation hell bis zur Mitte (#F3E1D0, #F1E2D2), erst vorn dunkler (#DFD0C3) */          /* Elfenbein #F4F1EC zu #D9D4CC */
    top *= 0.88 + 0.12 * smoothstep(0.0, 0.1, ex);                  /* weiche Kanten; Runde 33: kräftiger, die Fugen zwischen den Tasten lesen sich wie im Referenzbild Thema 5 */
    top = mix(top, vec3(1.0), 0.35 * (1.0 - smoothstep(0.0, 0.04, vQ.y)) * topF);   /* helle Vorderkante */
    vec3 front = mix(uFr0 * 0.72, uFr1 * 0.92, pow(smoothstep(0.12, 1.0, vQ.z), 1.7)) * (0.7 + 0.3 * smoothstep(0.0, 0.2, vQ.z)), sd = uW2 * 0.6;   /* Runde 36 (Stirn jetzt etwa 10 pt hoch; Referenz Thema 3 bis 5 oben hell, nach unten dunkler, L 60 bis 90, darunter eine dunkle Fuge): Verlauf über die ganze Stirn */   /* Vorderkante: heller Saum, dann warmer Schatten (Referenz #E4D9CE, #99695A) */
    c = top * topF + front * frontF + sd * max(0.0, side);
    /* Referenz: links leicht warm (#FAD6BA), rechts leicht rosa (#F4D0DF), hinten ein Lichtsaum der Trefferlinie */
    float sxp = clamp(vX / max(1.0, uW), 0.0, 1.0); vec3 tnt = mix(uLt, uRt, smoothstep(0.38, 0.62, sxp));
    c = mix(c, mix(tnt, vec3(1.0), 0.3), 0.15 * (topF + frontF));
    c = mix(c, mix(tnt, vec3(1.0, 0.97, 0.92), 0.55), smoothstep(0.92, 1.0, vQ.y) * 0.8 * topF);
    /* gedrückt: die Taste leuchtet von innen in der Handfarbe, an der Linie am stärksten */
    /* gedrückt: die Taste glüht von innen, hinten an der Linie fast weiß */
    float cs = (max(vCol.r, max(vCol.g, vCol.b)) - min(vCol.r, min(vCol.g, vCol.b))) / max(0.01, max(vCol.r, max(vCol.g, vCol.b))), ck = smoothstep(0.55, 0.75, cs);   /* Runde 25 (Prüfer r31: Teich gedrückt Violett pastell #DDA6FF, Referenz Thema 4 #A37BF6 bis #BD92FD; Grün grell #3FFF8E, Referenz #8ADFA8 bis #A2F9B2): kräftige Handfarben (Glut, Mondnacht) werden verstärkt, zarte (Teich) behalten ihre Sättigung und bekommen weniger Weiß */
    float mxc = max(vCol.r, max(vCol.g, vCol.b)), s0 = cs;
    vec3 sc = clamp(mxc - (mxc - vCol) * min(mix(1.1, 2.2, ck), 1.0 / max(0.05, s0)), 0.0, 1.0);   /* Runde 29 (Prüfer r35: rechte Glut-Taste #FF15AD Farbton 321 gegen Note 342 und Referenz Thema 3 #F9224B 352): Sättigung farbtontreu statt über die Helligkeit (die drehte Rosa ins Magenta) */
    sc = mix(sc, sc * vec3(1.0, 1.12, 0.7), smoothstep(0.0, 0.3, vCol.r - vCol.b) * ck) * mix(0.93, 1.0, ck);   /* warme Handfarben glühen wie im Bild etwas wärmer als die Note */   /* Runde 23 (Prüfer r29: gedrückte Taste Sättigung 0,66, Referenz Thema 3 #FF9A24 und #FE2963, 0,86 bis 0,92; Runde 22 hatte nur die flache Klaviatur geändert, gezeichnet wird ab Werk diese schräge) */
    vec3 glow = mix(sc, vec3(1.0, 0.96, 0.84), (0.02 + 0.12 * fl + 0.5 * smoothstep(0.93, 0.995, vQ.y) + 0.8 * pow(1.0 - vQ.y, 2.3)) * mix(0.35, 1.0, ck));   /* Runde 31 (Prüfer r37: Glut gedrückt oben #FFB552 Sättigung 0,68, Referenz Thema 3 #FD9823 bis #FD8612, 0,86 bis 0,93; vorn passte #FEF2C6): oberes Drittel satter, vorn bleibt hell */   /* Runde 29 (Prüfer r35, selbst gemessen: Glut gedrückt über 36 pt flach #FF9313, vorn nur #FFAE4B; Referenz Thema 3 #FAA332 über #FFC248 bis #FFF2CD): vorn deutlich heller, warmweiß */   /* satt in der Handfarbe, hinten ein schmaler heller Saum an der Linie, vorn heller wie im Referenzbild */   /* Runde 14 (Prüfer r19: oben 255/255/228 bis 20 pt tief): weißer Saum nur noch die hinteren 6 bis 8 pt, darunter satte Handfarbe */
    if (uV2 > 0.5) {   /* Paket B 17.12. (Niveau-Tafel: keine Taste leuchtet beim Anschlag; Referenz Thema 3, 5, 7: die gedrückte Taste glüht über die ganze Breite und Länge satt in Notenfarbe, in der Mitte ein heller Kern, innen kleine Lichtpunkte) */
      if (pr > 0.001) {   /* Prüfer 17.12.: nur auf gedrückten Tasten rechnen (Handy), Hash ohne sin, Zeit begrenzt (Mobil-GPU-Genauigkeit), kein pow mit negativer Basis */
      float qx = (vQ.x - 0.5) / 0.2, qn = (vQ.x - 0.5) / 0.09, cr2 = exp(-qx * qx), ln = vQ.y, tt = mod(uT, 64.0);
      vec3 body = mix(mix(sc, vec3(1.0), 0.3), mix(sc, vec3(1.0), 0.6), cr2) * 1.08;   /* Blindmessung Runde 2: Taste leuchtet zu wenig, Referenz glüht fast weiß an der Linie */
      body = mix(body, vec3(1.0, 0.97, 0.9), 0.55 * exp(-qn * qn) * (0.5 + 0.5 * ln));
      body = mix(body, vec3(1.0, 0.97, 0.9), 0.6 * smoothstep(0.75, 1.0, ln));
      vec2 sp = vec2(vQ.x * 5.0, ln * 34.0 - tt * 2.5), sid = floor(sp) + vec2(floor(vX / max(1.0, uKw)) * 7.0, 0.0), sf = fract(sp) - 0.5;
      vec3 h3 = fract(vec3(sid.xyx) * vec3(0.1031, 0.1030, 0.0973)); h3 += dot(h3, h3.yzx + 33.33); float sh = fract((h3.x + h3.y) * h3.z);
      float spk = step(0.8, sh) * smoothstep(0.24, 0.0, length(sf * vec2(1.0, 0.55))) * (0.55 + 0.45 * sin(tt * 8.0 + sh * 40.0));
      body += vec3(1.0, 0.95, 0.85) * spk * 0.65 * smoothstep(0.08, 0.2, ex);
      vec3 fr = mix(sc * 0.9, vec3(1.0, 0.95, 0.85), 0.3 * cr2);
      c = mix(c, body * topF + fr * frontF + sc * 0.55 * max(0.0, side), pr);
      }
    } else {
    float streak = exp(-pow((vQ.x - 0.5) / 0.22, 2.0));
    { float cr = exp(-pow((vQ.x - 0.5) / 0.24, 2.0)), ed = smoothstep(0.18, 0.02, ex); glow = mix(glow, mix(glow * (1.0 + 0.3 * cr), mix(glow, vec3(1.0, 0.95, 0.82), 0.6), 0.38 * cr) * mix(1.0, 0.82, ed), uLum); glow = mix(glow, mix(sc * 1.08, vec3(1.0, 0.93, 0.8), 0.3 * cr), 0.6 * uLum * frontF); }   /* Prüfer nachher: Vorderkante der gedrückten Taste ein blasser Cremeklotz, dort glüht sie jetzt in Notenfarbe weiter */   /* Effekte 13.12. (Blindprüfer: gedrückte Taste flach wie Farbe; Referenz Thema 3, 5, 7: sie leuchtet selbst, in der Mitte fast weiß, an den Rändern satt): Lichtkern längs durch die Taste */
    c = mix(c, glow * (1.0 + 0.1 * streak), pr * 0.95 * (topF + 0.75 * frontF));
    }
  } else {
    c = mix(uB2, uB0, vQ.y) * topF + uB1 * 1.6 * frontF + uB2 * max(0.0, side);
    /* Klavierlack: schmaler Glanzstreifen vorn und eine Spiegelung der Leuchtlinie hinten */
    float gl = exp(-pow((vQ.y - 0.16) / 0.05, 2.0)) * smoothstep(0.08, 0.2, ex);
    c += vec3(0.32) * gl * topF + uLine * 0.25 * smoothstep(0.75, 1.0, vQ.y) * topF;
    c += vec3(0.12) * (1.0 - smoothstep(0.0, 0.06, ex)) * topF;
    /* Runde 33 (Prüfer r38: Klaviatur flach; Referenz Thema 5: schwarze Tasten mit abgeschrägten, hell glänzenden Kanten und hellerer Stirnfläche):
       Fase rundum hell in der Farbe der Leuchtlinie, Stirn vorn heller mit Glanzkante oben */
    float bev = (1.0 - smoothstep(0.02, 0.2, ex)) * smoothstep(0.02, 0.1, vQ.y);
    c += mix(uBv, uLine * 0.4, 0.45) * bev * topF;   /* Runde 37 (Prüfer r43: Fase in Glut kühl lila #716782, Spezifikation #2E2428): Grundton der Fase je Thema */
    c += mix(uBv * 1.35, uLine * 0.45, 0.4) * (1.0 - smoothstep(0.0, 0.05, vQ.y)) * topF;
    c = mix(c, mix(uB0 * 2.4, uLine * 0.3, 0.16) + uBv * 1.5 * smoothstep(0.75, 1.0, vQ.z), frontF);
    c = mix(c, mix(mix(vCol, vec3(1.0), 0.45 * uLum * exp(-pow((vQ.x - 0.5) / 0.26, 2.0))), vCol * 0.55, (1.0 - vQ.y) * (1.0 - 0.4 * uLum)), pr * 0.85 * (topF + frontF));   /* Effekte 13.12.: auch die schwarze Taste glüht in der Mitte */
    c += vCol * pr * 0.25 * topF;
    if (uV2 > 0.5 && pr > 0.001) { float qb = (vQ.x - 0.5) / 0.22; c += mix(vCol, vec3(1.0), 0.45) * pr * 0.4 * exp(-qb * qb) * (0.4 + 0.6 * vQ.y) * topF; }   /* Paket B: auch die gedrückte schwarze Taste mit hellem Kern */
  }
  if (uV2 > 0.5 && blk < 0.5) c *= mix(1.0, mix(0.5, 1.0, smoothstep(0.55, 1.0, vQ.z)), frontF * (1.0 - 0.7 * pr));   /* Paket B 17.12. (Referenz 3, 5, 7: Stirnflächen dunkel mit heller Oberkante, die Taste wirkt dick statt eines hellen Streifens) */
  /* Lichthof dezent auf den Nachbartasten, Spiegelstreifen im Lack nimmt die Notenfarben auf */
  vec3 halo = vec3(0.0), tw = vec3(0.0);
  for (int j = 0; j < 16; j++) {
    if (j >= uActN) break;
    float dx = (vX - uAct[j].x) / max(1.0, uKw);
    halo += uActCol[j] * exp(-dx * dx * 0.7) * clamp(uAct[j].z, 0.0, 1.2);
    tw += uActCol[j] * exp(-dx * dx * 0.42) * clamp(uAct[j].z, 0.0, 1.2);
  }
  halo *= (1.0 + 3.5 * uLum) * (1.0 - 0.72 * uCl); tw *= 1.0 - 0.8 * uCl;   /* Effekte 13.12. (Masterprompt 10.1: Lichthof auf benachbarten Tasten, vorher kaum zu sehen) */
  if (blk < 0.5) { float tm = max(tw.r, max(tw.g, tw.b)); vec3 tt = clamp(tw / max(0.01, tm), 0.0, 1.0); tt = clamp(1.0 - (1.0 - tt) * 1.25, 0.0, 1.0); float tk = min(tm, 1.0) * 0.62 * (topF + 0.6 * frontF) * (1.0 - pr) * (0.5 + 0.5 * smoothstep(0.0, 0.95, vQ.y)); c = mix(c, c * tt, tk); c += halo * 0.05 * (topF + 0.5 * frontF) * (1.0 - pr); }   /* Runde 47 (eigener Vergleich mit Referenz Thema 3, 5, 6, 7 an der Trefferlinie: das Licht der gedrückten Taste färbt die Nachbartasten etwa anderthalb Tasten weit in seiner Farbe; satt-helle Pixel 0 bis 60 pt unter der Linie Referenz 20 bis 36 %, App 0 bis 11 %): Elfenbein nimmt den Farbton an, statt nur aufgehellt zu werden (Aufhellen blieb auf Weiß unsichtbar) */
  else c += halo * 0.22 * exp(-pow((vQ.y - 0.16) / 0.08, 2.0)) * (topF + 0.5 * frontF) * (1.0 - pr);
  if (uV2 > 0.5) { float hm = max(halo.r, max(halo.g, halo.b)), hk = min(hm, 1.0) * (0.75 * smoothstep(0.1, 1.0, vQ.y) * topF + 0.45 * frontF) * (1.0 - 0.6 * pr); vec3 hc = clamp(halo / max(0.01, hm), 0.0, 1.0);
    c = mix(c, c * mix(vec3(1.0), hc, 0.75) * 1.1, hk) + halo * 0.22 * (smoothstep(0.3, 1.0, vQ.y) * topF + 0.4 * frontF) * (blk > 0.5 ? 0.6 : 1.0) * (1.0 - 0.6 * pr); }   /* Blindmessung Runde 2 (größter Hebel: Taste glüht nicht, kein Einschlag): Lichthof in Notenfarbe über Taste und Nachbarn, an der Linie am stärksten; liegt auch in der Spiegelung */
  if (uCl > 0.5) {   /* 23.12. klar23, aus App-PR 79 (Video Perfect Pair): matte, ruhige Tasten, damit Haende und Noten vorn stehen; gedrueckt satt und flach in Notenfarbe, kein Laserstrich */
    if (blk < 0.5) {
      float lw = dot(c, vec3(0.33, 0.5, 0.17)); vec3 mt = mix(vec3(lw), c, 0.45) * 0.94;
      vec3 fc = mix(sc2(vCol), vec3(1.0), 0.10 + 0.16 * smoothstep(0.55, 1.0, vQ.y) + 0.25 * fl) * (0.90 + 0.10 * smoothstep(0.0, 0.12, ex));
      c = mix(mt, fc * topF + fc * 0.62 * frontF + fc * 0.45 * max(0.0, side), pr);
    } else c = mix(c, mix(vCol * 0.78, vec3(1.0), 0.06 + 0.25 * fl) * (topF * (0.82 + 0.18 * vQ.y) + 0.6 * frontF + 0.4 * max(0.0, side)), pr * 0.96);
  }
#ifdef MIRROR
  float fd = clamp(1.0 - (vMy - uFront) / (uKw * (uV2 > 0.5 ? 6.5 : 4.5)), 0.0, 1.0);   /* Paket B: Spiegelung reicht tiefer in den leeren Boden (Blindmessung Runde 2) */
  float mA = uV2 > 0.5 ? max(uMirA, 0.34) : uMirA, fq = uV2 > 0.5 ? fd * sqrt(fd) : fd * fd;   /* Blindset 9 (17.12.): Spiegelzone unter der Klaviatur wirkte leer und dunkel; Referenz 3, 5, 7: glänzender Boden mit deutlichem Spiegelbild der Tasten */
  vec3 cM = c;
  if (uV2 > 0.5) { float sxm = clamp(vX / max(1.0, uW), 0.0, 1.0); cM += mix(uLt, uRt, smoothstep(0.3, 0.7, sxm)) * 0.22 * (0.6 + 0.4 * sin(sxm * 31.0 + vMy * 0.05) * sin(sxm * 13.0)); }   /* nasser Boden nimmt das Bühnenlicht der Seiten auf (Referenz 3, 5, 7: warmer und kühler Schimmer statt Schwarz) */
  gl_FragColor = vec4(cM * mA * fq, 1.0);
  gl_FragColor.a = mA * fq;
  gl_FragColor.rgb = c * gl_FragColor.a;
  return;
#endif
  gl_FragColor = vec4(c, 1.0);
}`;
/* Kontaktblitz und Stern liegen auf der Taste unter der Fingerkuppe: die Finger davor verdecken sie richtig */
const VERT_STAR = `
attribute vec4 aS; attribute vec4 aC;    /* x, Tiefe (Draufsicht), Höhe, Größe | Farbe, Stärke */
uniform float uS, uPs, uKT, uKF;
varying vec2 vQ; varying vec4 vC;
void main(){
  vec2 q = position.xy * 2.0 - 1.0;
  vec3 w = vec3(aS.x + q.x * aS.w, -(aS.y) / uS - q.y * aS.w, aS.z);
  vQ = q; vC = aC;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  gl_Position.x *= 1.0 + uPs * clamp((aS.y - uKT) / max(1.0, uKF - uKT), 0.0, 1.0);
}`;
const FRAG_STAR = `
varying vec2 vQ; varying vec4 vC;
void main(){
  float r = length(vQ), an = atan(vQ.y, vQ.x);
  float ray = pow(abs(cos(an * 4.0)), 22.0) * (0.55 + 0.45 * pow(abs(cos(an * 2.0)), 8.0));
  float a = (ray * exp(-r * 2.4) * 1.2 + exp(-r * r * 14.0)) * vC.a;
  gl_FragColor = vec4(mix(vC.rgb, vec3(1.0), 0.5) * a, 0.0);
}`;
class Deck {
  constructor(scene) {
    this.scene = scene; this.on = false; this.hb = 8;
    const box = new BoxGeometry(1, 1, 1);
    const u = { uKeyTop: { value: 0 }, uS: { value: SIN }, uC: { value: COS }, uZw: { value: 10 }, uHb: { value: 8 }, uDp: { value: 3 }, uKw: { value: 20 }, uFront: { value: 0 }, uMirA: { value: 0.1 }, uWob: { value: 1 }, uH: { value: 800 }, uW: { value: 400 }, uLt: { value: [1, 0.6, 0.3] }, uRt: { value: [1, 0.4, 0.7] }, uLum: { value: 1 }, uPs: { value: 0 }, uT: { value: 0 }, uV2: { value: 1 }, uCl: { value: 0 },
      uAct: { value: new Float32Array(64) }, uActCol: { value: new Float32Array(48) }, uActN: { value: 0 },
      uW0: { value: [1, 1, 1] }, uW1: { value: [1, 1, 1] }, uW2: { value: [1, 1, 1] }, uB0: { value: [0, 0, 0] }, uB1: { value: [0, 0, 0] }, uB2: { value: [0, 0, 0] }, uLine: { value: [1, 1, 1] }, uFr0: { value: [0.6, 0.41, 0.35] }, uFr1: { value: [0.89, 0.85, 0.81] }, uBv: { value: [0.14, 0.15, 0.2] } };
    this.u = u;
    const mk = (mirror) => {
      const g = new InstancedBufferGeometry();
      g.setIndex(box.index); g.setAttribute('position', box.attributes.position); g.setAttribute('normal', box.attributes.normal);
      g.instanceCount = 0;
      const m = new ShaderMaterial({ vertexShader: VERT_KEY3, fragmentShader: FRAG_KEY3, uniforms: u, depthTest: true, depthWrite: !mirror, defines: mirror ? { MIRROR: 1 } : {}, transparent: !!mirror });
      if (mirror) { m.premultipliedAlpha = true; m.side = 1; }
      const me = new Mesh(g, m); me.frustumCulled = false; me.renderOrder = mirror ? -1 : 0; me.visible = false; scene.add(me); return me;
    };
    this.w = mk(false); this.b = mk(false); this.mw = mk(true); this.mb = mk(true);
    /* Sterne auf den Tasten */
    const sg = new InstancedBufferGeometry();
    sg.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3)); sg.setIndex([0, 1, 2, 0, 2, 3]);
    this.sS = new InstancedBufferAttribute(new Float32Array(16 * 4), 4); this.sC = new InstancedBufferAttribute(new Float32Array(16 * 4), 4);
    sg.setAttribute('aS', this.sS); sg.setAttribute('aC', this.sC); sg.instanceCount = 0;
    const sm = new ShaderMaterial({ vertexShader: VERT_STAR, fragmentShader: FRAG_STAR, uniforms: this.su = { uS: { value: SIN }, uPs: { value: 0 }, uKT: { value: 0 }, uKF: { value: 1 } }, transparent: true, depthTest: true, depthWrite: false, blending: 2 });
    sm.premultipliedAlpha = true;   /* Runde 6: der Shader gibt Deckkraft 0 aus; ohne das blieb der Stern unsichtbar */
    this.star = new Mesh(sg, sm); this.star.frustumCulled = false; this.star.renderOrder = 0.5; this.star.visible = false; scene.add(this.star);
    /* Licht auf der gedrückten Taste: glüht über die ganze Länge und strahlt auf die Nachbartasten */
    const kg = new InstancedBufferGeometry();
    kg.setAttribute('position', sg.attributes.position); kg.setIndex([0, 1, 2, 0, 2, 3]);
    this.gS = new InstancedBufferAttribute(new Float32Array(16 * 4), 4); this.gC = new InstancedBufferAttribute(new Float32Array(16 * 4), 4);
    kg.setAttribute('aS', this.gS); kg.setAttribute('aC', this.gC); kg.instanceCount = 0;
    this.ku = { uS: { value: SIN }, uLen: { value: 100 }, uPs: { value: 0 }, uKT: { value: 0 }, uKF: { value: 1 } };
    const km = new ShaderMaterial({ vertexShader: `
attribute vec4 aS; attribute vec4 aC; uniform float uS, uLen, uPs, uKT, uKF; varying vec2 vQ; varying vec4 vC;
void main(){ vec2 q = position.xy * 2.0 - 1.0; float yy = aS.y + q.y * uLen * 0.62; vec3 w = vec3(aS.x + q.x * aS.w, -yy / uS, aS.z); vQ = q; vC = aC;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); gl_Position.x *= 1.0 + uPs * clamp((yy - uKT) / max(1.0, uKF - uKT), 0.0, 1.0); }`, fragmentShader: `
varying vec2 vQ; varying vec4 vC;
void main(){ float a = (exp(-vQ.x * vQ.x * 9.0) * 0.9 + exp(-vQ.x * vQ.x * 2.2) * 0.35) * (0.35 + 0.65 * smoothstep(1.0, -0.8, vQ.y)) * smoothstep(1.0, 0.8, abs(vQ.y)) * vC.a;
  float cm = max(vC.r, max(vC.g, vC.b)), cs2 = (cm - min(vC.r, min(vC.g, vC.b))) / max(0.01, cm); vec3 s2 = clamp(mix(vec3(dot(vC.rgb, vec3(0.3, 0.55, 0.15))), vC.rgb, mix(1.0, 1.9, smoothstep(0.55, 0.75, cs2))), 0.0, 1.0); gl_FragColor = vec4(s2 * a, 0.0); }`, uniforms: this.ku,   /* Runde 23: das Licht auf der Taste in satter Farbe, sonst bleicht es sie aus */ transparent: true, depthTest: true, depthWrite: false, blending: 2 });
    km.premultipliedAlpha = true;   /* Runde 6: ebenso das Leuchten auf der gedrückten Taste */
    this.kglow = new Mesh(kg, km); this.kglow.frustumCulled = false; this.kglow.renderOrder = 0.4; this.kglow.visible = false; scene.add(this.kglow);
  }
  /* die Tasten-Puffer der Bühne mitbenutzen: dieselben Rechtecke, Farben und Druckwerte */
  link(w, b) {
    ['aRect', 'aK', 'aCol'].forEach((n) => { [this.w, this.mw].forEach((m) => m.geometry.setAttribute(n, w.A[n])); [this.b, this.mb].forEach((m) => m.geometry.setAttribute(n, b.A[n])); });
  }
  show(v) { this.w.visible = this.b.visible = this.star.visible = this.kglow.visible = v; this.mw.visible = this.mb.visible = v && this.refl; this.on = v; }
  set(P, nw, nb, act) {
    const u = this.u, kw = P.kw;
    u.uKeyTop.value = P.keyTop; u.uZw.value = kw * KZ; this.hb = kw * 0.5; u.uHb.value = this.hb; u.uDp.value = kw * 0.30; u.uKw.value = kw;
    u.uFront.value = P.keyBot + kw * KZ * COS; u.uWob.value = P.scene === 'teich' ? 0.3 : P.scene === 'mondnacht' ? 0.3 : 0.1; u.uH.value = P.H; u.uW.value = P.W;   /* Runde 47 (Prüfer r53: Teich-Boden unruhig, Spaltenstreuung 15,5 gegen Referenz Thema 4 5,0, gewellte Tastenspiegel wie Zickzack-Blitze): Wellen im Teich flacher, Tastenstreifen im Boden halb so stark, Glanzstreifen gerader */
    this.ku.uS.value = SIN; this.ku.uLen.value = P.keyH;
    u.uT.value = P.time || 0; u.uV2.value = P.kv2 === false ? 0 : 1; const CLN = P.klar23 === true; u.uCl.value = CLN ? 1 : 0;   /* Paket B: neue gedrückte Taste (Schalter kv2, false = wie 6.6.16) */
    u.uPs.value = P.ps || 0; for (const o of [this.ku, this.su]) { o.uPs.value = u.uPs.value; o.uKT.value = P.keyTop; o.uKF.value = u.uFront.value; }
    const c = (a, v) => { a[0] = v[0] / 255; a[1] = v[1] / 255; a[2] = v[2] / 255; };
    /* Materialien aus dem Masterprompt 9.2: Elfenbein #F4F1EC zu #D9D4CC, Klavierlack #0E0D12 */
    const cold = P.scene === 'mondnacht' || P.scene === 'kristall', pond = P.scene === 'teich';   /* Runde 15 (Prüfer r20, Referenzbilder 4 bis 7: in den kalten Themen kühles Weiß bzw. Lavendel statt Elfenbein) */
    if (cold) { c(u.uW0.value, [238, 231, 246]); c(u.uW1.value, [233, 225, 243]); c(u.uW2.value, [208, 198, 224]); c(u.uFr0.value, [104, 92, 134]); c(u.uFr1.value, [222, 216, 236]); }
    else if (pond) { c(u.uW0.value, [236, 236, 241]); c(u.uW1.value, [231, 231, 237]); c(u.uW2.value, [206, 205, 216]); c(u.uFr0.value, [98, 98, 116]); c(u.uFr1.value, [220, 220, 228]); }
    else { c(u.uW0.value, [244, 228, 212]); c(u.uW1.value, [241, 226, 210]); c(u.uW2.value, [223, 208, 195]); c(u.uFr0.value, [153, 105, 89]); c(u.uFr1.value, [227, 217, 207]); }   /* Runde 13 (Prüfer r18: Weiß dumpf, gemessen #E4CDB8): Mitte genau #F1E2D2 wie Spezifikation */   /* warmes Elfenbein wie Referenz #F3E1D0 zu #DFD0C3 */
    if (P.L) c(u.uLt.value, P.L); if (P.R) { const r = P.R; c(u.uRt.value, [r[0] * 0.55 + 230 * 0.45, r[1] * 0.55 + 204 * 0.45, r[2] * 0.55 + 255 * 0.45]); }
    const glut = P.scene === 'glut';
    c(u.uB0.value, glut ? [34, 24, 24] : [30, 28, 38]); c(u.uB1.value, glut ? [17, 11, 11] : [14, 13, 18]); c(u.uB2.value, glut ? [10, 6, 6] : [8, 7, 11]); c(u.uLine.value, P.mid || P.ui);
    c(u.uBv.value, glut ? [40, 24, 20] : [36, 38, 51]);   /* Runde 37: in Glut warmer Lack und braune Fase */
    u.uAct.value = act.uAct.value; u.uActCol.value = act.uActCol.value; u.uActN.value = act.uActN.value;
    [this.w, this.mw].forEach((m) => { m.geometry.instanceCount = nw; }); [this.b, this.mb].forEach((m) => { m.geometry.instanceCount = nb; });
    this.refl = (P.fxl || 0) >= 3 && P.fx && this.reflOn !== false;
    /* Kontaktblitz und Stern unter jeder frisch angeschlagenen Kuppe */
    let ns = 0; const S = this.sS.array, C = this.sC.array;
    for (let j = 0; j < Math.min(16, P.actN || 0); j++) {
      const a = P.act[j], age = a[4] || 0; if (age > 0.6 || !P.fx) continue;
      const blk = a[5] ? 1 : 0, ytd = blk ? P.keyTop + P.keyH * 0.62 * 0.72 : P.keyTop + P.keyH * 0.8, z = blk ? this.hb + 0.6 : 0.6;
      const k = ns * 4, st = age < 0.25 ? 1 - age / 0.25 : 0, fl = Math.exp(-age / 0.06);
      S[k] = a[0]; S[k + 1] = ytd; S[k + 2] = z; S[k + 3] = kw * (0.9 + 0.9 * st + 0.6 * fl);
      C[k] = a[3][0] / 255; C[k + 1] = a[3][1] / 255; C[k + 2] = a[3][2] / 255; C[k + 3] = Math.max(st, fl) * 1.1;
      ns++;
    }
    this.star.geometry.instanceCount = ns; this.sS.needsUpdate = true; this.sC.needsUpdate = true;
    let ng = 0; const GS = this.gS.array, GC = this.gC.array;
    for (let j = 0; j < Math.min(16, P.actN || 0); j++) {
      const a = P.act[j], blk = a[5] ? 1 : 0, k = ng * 4, age = a[4] || 0;
      GS[k] = a[0]; GS[k + 1] = P.keyTop + P.keyH * 0.62; GS[k + 2] = (blk ? this.hb : 0) + 0.8; GS[k + 3] = kw * 1.6;
      GC[k] = a[3][0] / 255; GC[k + 1] = a[3][1] / 255; GC[k + 2] = a[3][2] / 255; GC[k + 3] = (0.55 + 0.75 * Math.exp(-age / 0.15)) * (P.fx ? 1 : 0.5) * (CLN ? 0.12 : 1);   /* Runde 14: weniger aufaddiert, sonst wird die Handfarbe weiß */   /* Runde 6: kräftiger wie im Video */
      ng++;
    }
    this.kglow.geometry.instanceCount = ng; this.gS.needsUpdate = true; this.gC.needsUpdate = true;
    this.show(true);
  }
}
