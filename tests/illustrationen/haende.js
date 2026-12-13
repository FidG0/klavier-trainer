/* Bild 1: zwei leuchtende Hände auf der Klaviatur, fallende Glasnoten, Nebel, Kirschblüten */
import { PW, PH, W, H, zufall, glatt, leinwand, leuchte, rgba, nebel, sterne, funken, auslauf, bluetenast } from './gemeinsam.js';
import { THREE, renderer3d, nachbearbeitung, hintergrund, umgebung, klaviatur, leuchtTaste, punktTextur, funkenWolke, warten, TASTE } from './szene3d.js';
import { notenMalen, notenbahnen } from './glasnoten.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const ORANGE = 0xff8a28, BLAU = 0x3a9cff;
export const EINST = {
  kamera: { pos: [0, 0.17, 1.05], ziel: [0, -0.035, -0.05], fov: 36 },
  rechts: { pos: [0.135, 0.0, 0.065], gier: 0.7, nick: 0.9, roll: -0.15, arm: 0, armSeite: 0 },
};

/* Prüfhilfe: ?e={"rechts":{...},"kamera":{...},"P":{...}} übersteuert Einstellungen */
const UEBER = (() => { try { return JSON.parse(decodeURIComponent(new URLSearchParams(location.search).get('e') || '{}')); } catch (e) { return {}; } })();
for (const k of ['rechts', 'kamera']) if (UEBER[k]) Object.assign(EINST[k], UEBER[k]);

/* ---------- Hand ---------- */
const FINGER = ['index', 'middle', 'ring', 'pinky'];
function laden(url) { return new Promise((ok, err) => new GLTFLoader().load(url, (g) => ok(g.scene), undefined, err)); }

/* Leuchtende Hand nach Spezifikation 8.2: fast volle Notenfarbe, Innen dunkler, Knöchel und Kuppen hell,
   Lichtkante 2 bis 3 pt von Weiß in die Randfarbe. Waagerechter Verlauf von außen (f1) zur Daumenseite (f2).
   arm = true: Unterarm, dunkler und vom Handgelenk weg ausgeblendet */
function leuchtWerkstoff(o, arm) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, depthWrite: !arm });
  m.toneMapped = false;
  const U = { uD: { value: new THREE.Color(o.dunkel) }, uM1: { value: new THREE.Color(o.f1) }, uM2: { value: new THREE.Color(o.f2) },
    uR: { value: new THREE.Color(o.rand) }, uD2: { value: new THREE.Color(o.dunkel2 ?? o.dunkel) }, uX: { value: new THREE.Vector2(o.x0, o.x1) },
    /* Runde 53: Glanzpunkte an Kuppen und Knöcheln (uG, Weltlage, wird nach dem Posieren gesetzt) und Spitzenfarbe uS */
    uG: { value: Array.from({ length: 9 }, () => new THREE.Vector3(100, 100, 100)) }, uGP: { value: new THREE.Vector4(0, 0, 0.01, 0.01) },
    uS: { value: new THREE.Color(o.spitze ?? o.f2) }, uSK: { value: 0 }, uHell: { value: o.hell ?? 1 } };   /* hell: Helligkeit je Hand */
  m.userData.U = U;
  const RR = UEBER.R || [7.0, 2.4, 16.0, 8.5], KS = UEBER.K || [1.05, 2.1], HK = UEBER.H || [0.6, 0.55, 8.0, 0.85], WW = UEBER.W || [0.4, 0.1, 0.25], VZ = UEBER.VZ || [0.84, 1.14];   /* Runde 27 (Prüfer r33: Hände in Einführung 1 matt, Sättigung/Helligkeit 0,57/0,81 und 0,60/0,78 gegen Referenz 0,66/0,91 und 0,78/0,94): Kern heller und satter; eigene Messung heller Handpixel danach links 0,64/0,94, rechts 0,63/0,91, rechts bleibt weniger satt als die Referenz */   /* Runde 26 (Prüfer r32: Hände in Einführung 1 milchig, Sättigung 0,50 gegen 0,68): satter, Lichtkante und Glanz weniger weiß */   /* Runde 21 (Prüfer r27: hellstes Prozent der Hände 210 und 198, Referenz 236 und 223, Lichtkante #FFF9CB links, #C6F9FF rechts): schärfere, hellere Lichtkante; gemessen 231 und 217 */   /* Runde 20 (Prüfer r26: Hände in Einführung 1 lachsrot und violett, hellste Stellen #D47867 und #7067D8, Referenz golden #FEDB76 und himmelblau #64B6FE; Entscheidung: hellere Hände bei gleicher Sättigung): links goldener, rechts himmelblau, heller, weniger übersättigt, kräftigere Lichtkante */
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.fragmentShader = '#define RW0 ' + RR[0].toFixed(2) + '\n#define RK0 ' + RR[1].toFixed(2) + '\n#define RW1 ' + RR[2].toFixed(2) + '\n#define RK1 ' + RR[3].toFixed(2) + '\n#define KB0 ' + KS[0].toFixed(3) + '\n#define KSAT ' + KS[1].toFixed(3) + '\n#define HK0 ' + HK[0].toFixed(3) + '\n#define HK1 ' + HK[1].toFixed(3) + '\n#define HK2 ' + HK[2].toFixed(3) + '\n#define HL0 ' + HK[3].toFixed(3) + '\n' + sh.fragmentShader;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float vArmY; varying vec3 vWP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvArmY = position.y;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uD, uD2, uM1, uM2, uR; uniform vec2 uX; uniform vec3 uG[9]; uniform vec4 uGP; uniform vec3 uS; uniform float uSK, uHell; varying float vArmY; varying vec3 vWP;')
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
        {
          vec3 vd = normalize(vViewPosition);
          float fr = 1.0 - clamp(abs(dot(normalize(normal), vd)), 0.0, 1.0);
          float licht = clamp(dot(outgoingLight, vec3(0.3, 0.5, 0.2)), 0.0, 1.4);
          float t = clamp((vWP.x - uX.x) / (uX.y - uX.x), 0.0, 1.0);
          vec3 mitte = mix(uM1, uM2, t);
          float glanz = 0.0, spitz = 0.0;
          for (int i = 0; i < 9; i++) { vec3 dg = vWP - uG[i]; float q = dot(dg, dg); glanz += exp(-q / (uGP.z * uGP.z)); if (i < 5) spitz += exp(-q / (uGP.w * uGP.w)); }
          glanz = min(glanz, 1.0); spitz = min(spitz, 1.0);
          mitte = mix(mitte, uS, spitz * uSK);   /* Runde 53: zu Kuppen und Daumen hin in die Spitzenfarbe (links Pink) */
          float fz = smoothstep(0.11, -0.035, vWP.z);   /* 1 an den Kuppen (zur Klaviatur hin), 0 am Handgelenk */
          vec3 kern = mix(mix(uD, uD2, t), mitte, smoothstep(0.0, 0.45, licht)) * (KB0 + 0.16 * smoothstep(0.35, 1.1, licht)) * mix(${VZ[0].toFixed(3)}, ${VZ[1].toFixed(3)}, fz);   /* Runde 53: dunkel2 = Kernfarbe zur Daumenseite (links Magenta), VZ = Helligkeit Handgelenk/Kuppen */
          kern = max(mix(vec3(dot(kern, vec3(0.3, 0.5, 0.2))), kern, KSAT), 0.0);   /* satter, damit heller nicht milchig wird (die Tonabbildung bleicht helle Töne aus) */   /* Runde 17 (Prüfer r23: Hände jetzt zu dunkel, V 0,61 statt 0,82/0,70; Bild: Finger glühen hell, zum Handgelenk satt dunkel): heller mit Verlauf zu den Fingern */   /* Runde 16 (Prüfer r21: Hände milchig, Sättigung 0,52 statt 0,69): Körper bleibt unter der Schwelle der neutralen Tonabbildung, die alles darüber Richtung Weiß zieht */   /* Runde 15 (Prüfer r20: Handmitte pastell 242/170/159, Referenz 209/67/126 und 74/101/248): innen satte Handfarbe statt aufgehellt */
          ${UEBER.PL ? 'kern *= mix(' + UEBER.PL[0].toFixed(3) + ', ' + UEBER.PL[1].toFixed(3) + ', smoothstep(0.05, 1.0, licht));' : ''}   /* Runde 60 (agE, Prüfer: Hand flach): plastischer, Licht/Schatten der Szene auf Handrücken und Fingergliedern stärker */
          vec3 rand = mix(uR, vec3(1.0, 0.98, 0.95), pow(fr, 14.0) * ${WW[0].toFixed(3)});
          vec3 c = kern + rand * (pow(fr, RW0) * RK0 + pow(fr, RW1) * RK1);   /* Runde 19 (Prüfer r25: Hände in Einführung 1 etwa 30 % weicher als die Referenz): schmalerer Schein, hellere scharfe Lichtkante */
          vec3 hellF = mix(vec3(1.0, 0.96, 0.9), uR, ${(WW[3] ?? 0).toFixed(3)});   /* Runde 53: Glanz in Randfarbe (links Gold, rechts Cyan) statt weiß, damit hell nicht milchig wird */
          c += mix(mitte, hellF, ${WW[1].toFixed(3)}) * smoothstep(HL0, 1.3, licht) * HK0 + mix(mitte, hellF, ${WW[2].toFixed(3)}) * pow(fz, HK2) * HK1;   /* Sättigung halten: weiß nur ganz vorn an den Kuppen und am Umriss */   /* Runde 17: wo das Notenlicht voll auftrifft (Knöchel, Kuppen), glüht die Hand fast weiß wie im Bild (Spitzlicht 0,99) */   /* Runde 14 (Prüfer r19: Hände matt): neonhelle Lichtkante; Runde 15: nur am Umriss (die Kamera sieht flach über die Handrücken, breites Kantenlicht machte die ganze Hand blass) */
          c += mix(mitte, vec3(1.0, 0.97, 0.94), uGP.y) * glanz * uGP.x;   /* Runde 53: fast weiße Glanzlichter an Kuppen und Knöcheln */
          c *= uHell;
          float a = ${UEBER.DS ? 'mix(' + UEBER.DS[0].toFixed(3) + ', 1.0, pow(fr, ' + UEBER.DS[1].toFixed(3) + '))' : '1.0'};   /* Runde 59 (agE): glasig, innen etwas durchscheinend, Rand voll */
          ${arm ? 'c = mix(c, uD * 0.9 + mitte * 0.25 + rand * pow(fr, 2.4) * 1.1, ' + (UEBER.AD ?? 0.55).toFixed(3) + ' * smoothstep(-0.5, 0.1, vArmY)); a = 1.0 - smoothstep(' + (UEBER.AF || [-0.05, 0.5])[0].toFixed(3) + ', ' + (UEBER.AF || [-0.05, 0.5])[1].toFixed(3) + ', vArmY);' : ''}
          gl_FragColor = vec4(c, a);
        }`);
  };
  return m;
}

/* Runde 61 (agE, Weg 3): Zeichenvorlage aus dem Modell. art 0: R Gliedkennung, G Licht (0,5 + 0,5 n·l), B Tiefe;
   art 1: R Kantenlicht (1 - |n.z|), G Lage längs des Unterarms (0 am Handgelenk), B Gliedkennung stetig (für glatte Gelenkfalten) */
function vorlageWerkstoff(art) {
  return new THREE.ShaderMaterial({
    uniforms: { art: { value: art }, lr: { value: new THREE.Vector3(...(UEBER.VL || [-0.25, 0.85, 0.45])).normalize() }, zb: { value: new THREE.Vector2(0.6, 1.3) } },
    side: THREE.DoubleSide,
    vertexShader: `#include <common>
#include <skinning_pars_vertex>
attribute float seg; flat varying float vSeg; varying float vSegS; varying vec3 vN; varying float vZ; varying float vY;
void main() {
  #include <skinbase_vertex>
  #include <beginnormal_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vSeg = seg; vSegS = seg; vN = normalize(transformedNormal); vZ = -mvPosition.z; vY = position.y + 0.5;
}`,
    fragmentShader: `flat varying float vSeg; varying float vSegS; varying vec3 vN; varying float vZ; varying float vY; uniform int art; uniform vec3 lr; uniform vec2 zb;
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  float l = 0.5 + 0.5 * dot(n, lr), fr = 1.0 - abs(n.z);
  if (art == 0) gl_FragColor = vec4(vSeg / 255.0, l, clamp((vZ - zb.x) / (zb.y - zb.x), 0.0, 1.0), 1.0);
  else gl_FragColor = vec4(fr, vSeg < 1.0 ? clamp(vY, 0.0, 1.0) : 0.0, vSegS / 255.0, 1.0);
}` });
}

class Hand {
  constructor(root, mat, armMat) {
    this.root = root; root.matrixAutoUpdate = false; root.matrix.identity(); root.updateMatrixWorld(true);
    this.B = {}; root.traverse((o) => { if (o.isBone) this.B[o.name] = o; if (o.isSkinnedMesh) { this.mesh = o; o.frustumCulled = false; } });
    this.mesh.material = mat;
    if (UEBER.PASS) this.glieder();
    this.rp = {}; this.rwq = {};
    for (const n in this.B) { this.rp[n] = new THREE.Vector3().setFromMatrixPosition(this.B[n].matrixWorld); this.rwq[n] = this.B[n].getWorldQuaternion(new THREE.Quaternion()); }
    const arm = this.B.wrist.parent;
    this.armInv = arm.matrixWorld.clone().invert();
    this.armQ = new THREE.Quaternion().setFromRotationMatrix(arm.matrixWorld).invert();
    if (UEBER.VJ) this.verjuengen(UEBER.VJ);
    this.unterarm(armMat || mat);
  }
  /* Runde 61 (agE, Weg 3): Gliedkennung je Ecke für die Zeichenvorlage: 16 * Finger + 4 * Glied + 2
     (Finger 0 Handrücken mit Mittelhand, 1 Daumen, 2 Zeige- bis 5 kleiner Finger; Glied 0 bis 3), Unterarm 0 */
  glieder() {
    const g = this.mesh.geometry; if (g.attributes.seg) return;
    const si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bones = this.mesh.skeleton.bones, F = ['thumb', ...FINGER];
    const code = (nm) => {
      const k = F.findIndex((x) => nm.startsWith(x)); let f = 0, gl = 0;
      if (k === 0) { f = 1; gl = nm.includes('metacarpal') ? 0 : nm.includes('proximal') ? 1 : 2; }
      else if (k > 0 && !nm.includes('metacarpal')) { f = k + 1; gl = nm.includes('proximal') ? 1 : nm.includes('intermediate') ? 2 : 3; }
      return 16 * f + 4 * gl + 2;
    };
    const a = new Float32Array(si.count);
    for (let i = 0; i < si.count; i++) {
      const w = [sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i)], b = [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)];
      let j = 0; for (let q = 1; q < 4; q++) if (w[q] > w[j]) j = q;
      a[i] = code(bones[b[j]].name);
    }
    g.setAttribute('seg', new THREE.BufferAttribute(a, 1));
  }
  /* Runde 58 (agE): Fingerform in der Ruhelage. VJ = [Spitze, Einschnürung, Breite, Ballen]: Finger verjüngen sich zur Kuppe
     (Querschnitt bis Faktor Spitze), leichte Einschnürung an zwei Gelenken je Finger (Tiefe Einschnürung, Breite in Metern),
     Daumen mit breitem Ballen (Mittelhandglied bis Faktor Ballen verdickt). Nur der Abstand zur Fingerachse wird skaliert. */
  verjuengen(VJ) {
    const g = this.mesh.geometry; if (g.userData.vj) return; g.userData.vj = true;
    const [kt, c, w, th] = VJ, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bones = this.mesh.skeleton.bones;
    const M = this.mesh.matrixWorld, Mi = M.clone().invert(), v = new THREE.Vector3();
    const ketten = { thumb: ['thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip'].map((n) => this.rp[n]) };
    for (const f of FINGER) ketten[f] = [`${f}-finger-phalanx-proximal`, `${f}-finger-phalanx-intermediate`, `${f}-finger-phalanx-distal`, `${f}-finger-tip`].map((n) => this.rp[n]);
    for (let i = 0; i < pos.count; i++) {
      const wv = [sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i)], bi = [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)];
      let j = 0; for (let q = 1; q < 4; q++) if (wv[q] > wv[j]) j = q;
      const nm = bones[bi[j]].name, f = nm.startsWith('thumb') ? 'thumb' : FINGER.find((x) => nm.startsWith(x));
      if (!f || (f !== 'thumb' && nm.includes('metacarpal'))) continue;
      const P = ketten[f]; v.fromBufferAttribute(pos, i).applyMatrix4(M);
      let best = null, s0 = 0; const L = [];
      for (let k = 0; k < 3; k++) {
        const d = P[k + 1].clone().sub(P[k]), l = d.length(), t = v.clone().sub(P[k]).dot(d) / (l * l), tc = Math.min(Math.max(t, 0), 1);
        const ab = v.distanceTo(P[k].clone().addScaledVector(d, tc));
        if (!best || ab < best.ab) best = { ab, k, t, tc, d, l, s0 };
        s0 += l; L.push(l);
      }
      const t = best.k === 0 && best.t < 0 ? best.t : best.tc;   /* hinter der Spitze ganz mitskalieren: runde Kuppe statt Spitze */
      const fuss = P[best.k].clone().addScaledVector(best.d, t), s = best.s0 + best.tc * best.l;
      let k;
      if (best.k === 0 && best.t < 0) k = 1;
      else if (f === 'thumb') {
        if (best.k === 0) k = 1 + (th - 1) * Math.sin(Math.PI * Math.min(best.tc * 1.15, 1));   /* Ballen: Mitte des Mittelhandglieds am dicksten */
        else k = 1 + (kt - 1) * (s - L[0]) / (L[1] + L[2]);
        k *= 1 - c * Math.exp(-(((s - L[0] - L[1]) / w) ** 2)) - 0.6 * c * Math.exp(-(((s - L[0]) / w) ** 2));
      } else {
        k = 1 + (kt - 1) * s / (L[0] + L[1] + L[2]);
        k *= 1 - c * Math.exp(-(((s - L[0]) / w) ** 2)) - c * Math.exp(-(((s - L[0] - L[1]) / w) ** 2));
      }
      v.sub(fuss).multiplyScalar(k).add(fuss).applyMatrix4(Mi); pos.setXYZ(i, v.x, v.y, v.z);
    }
    pos.needsUpdate = true; g.computeBoundingSphere();
  }
  /* Unterarm: Röhre, die am Handgelenk anschließt (Modell endet dort offen) */
  unterarm(mat) {
    const pos = this.mesh.geometry.attributes.position, v = new THREE.Vector3();
    let maxY = -1; const pts = [];
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(this.mesh.matrixWorld); pts.push(v.clone()); if (v.y > maxY) maxY = v.y; }
    const ring = pts.filter((p) => p.y > maxY - 0.006);
    const bx = new THREE.Box3().setFromPoints(ring), c = bx.getCenter(new THREE.Vector3()), s = bx.getSize(new THREE.Vector3());
    const h = UEBER.AH || 0.32;
    const g = new THREE.CylinderGeometry(1.75, 1.0, 1, 40, 12, true);
    const m = new THREE.Mesh(g, mat);
    m.scale.set(s.x / 2 * 0.98, h, s.z / 2 * 0.98); m.position.set(0, h / 2, 0);
    const dreh = new THREE.Group(); dreh.position.set(c.x, maxY - 0.03, c.z); dreh.add(m);
    this.armDreh = dreh; this.ringS = s; this.armMat = mat; this.root.add(dreh); this.root.updateMatrixWorld(true);
  }
  /* Beugung: je Finger [Grund, Mittel, End] in Bogenmaß, Spreizung je Finger, Daumen eigene Werte */
  pose(P) {
    const B = this.B, rp = this.rp, n = new THREE.Vector3(1, 0, 0);
    const setze = (name, ziel, q) => {
      const b = B[name]; b.position.copy(ziel).applyMatrix4(this.armInv);
      b.quaternion.copy(this.armQ).multiply(q.clone().multiply(this.rwq[name]));
    };
    const kette = (namen, winkel, spreiz, achseExtra) => {
      /* namen[0] bleibt fest, Glieder ab namen[0] werden gedreht */
      const d0 = rp[namen[1]].clone().sub(rp[namen[0]]).normalize();
      const achse = new THREE.Vector3().crossVectors(n, d0).normalize();
      if (achseExtra) achse.applyAxisAngle(d0, achseExtra);
      const qs = new THREE.Quaternion().setFromAxisAngle(n, spreiz);
      let p = rp[namen[0]].clone(), sum = 0;
      for (let i = 0; i < namen.length - 1; i++) {
        sum += winkel[i];
        const q = new THREE.Quaternion().setFromAxisAngle(achse.clone().applyQuaternion(qs), sum).multiply(qs);
        setze(namen[i], p, q);
        const seg = rp[namen[i + 1]].clone().sub(rp[namen[i]]).applyQuaternion(q);
        p = p.clone().add(seg);
        if (i === namen.length - 2) setze(namen[i + 1], p, q);
      }
    };
    FINGER.forEach((f, k) => kette([`${f}-finger-phalanx-proximal`, `${f}-finger-phalanx-intermediate`, `${f}-finger-phalanx-distal`, `${f}-finger-tip`], P.f[k], P.s[k], 0));
    kette(['thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip'], P.d, P.ds, P.dt);
    this.root.updateMatrixWorld(true);
  }
  platziere(M) { this.root.matrix.copy(M); this.root.matrixWorldNeedsUpdate = true; this.root.updateMatrixWorld(true); }
  spitzen() {
    return ['thumb-tip', ...FINGER.map((f) => `${f}-finger-tip`)].map((nm) => new THREE.Vector3().setFromMatrixPosition(this.B[nm].matrixWorld));
  }
}

function lage(o, spiegel) {
  const R0 = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0));
  const R = new THREE.Matrix4().makeRotationY(o.gier).multiply(new THREE.Matrix4().makeRotationX(o.nick)).multiply(new THREE.Matrix4().makeRotationZ(o.roll)).multiply(R0);
  const M = new THREE.Matrix4().makeTranslation(o.pos[0], o.pos[1], o.pos[2]).multiply(new THREE.Matrix4().makeScale(o.skala || 1, o.skala || 1, o.skala || 1)).multiply(R).multiply(new THREE.Matrix4().makeTranslation(-0.0391, -0.0558, -0.0092));
  if (spiegel) M.premultiply(new THREE.Matrix4().makeScale(-1, 1, 1));
  return M;
}

/* ---------- Hintergrund (2D) ---------- */
function hintergrundMalen(c) {
  const ctx = c.getContext('2d'), rnd = zufall(1234);
  const g = ctx.createLinearGradient(0, 0, 0, PH);
  g.addColorStop(0, '#0b0618'); g.addColorStop(0.22, '#120a30'); g.addColorStop(0.36, '#2a1352'); g.addColorStop(0.44, '#1c0d40'); g.addColorStop(0.6, '#0e0a28'); g.addColorStop(1, '#0e0a28');
  ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH);
  nebel(ctx, { skala: 3, ox: 2, oy: 4, unten: 0.45, oben: 0.9, staerke: 0.38, f1: [120, 50, 200], f2: [80, 70, 230], maske: (y) => glatt(0.0, 0.18, y) * glatt(0.58, 0.32, y) });
  nebel(ctx, { skala: 6, ox: 7, oy: 1, unten: 0.52, oben: 0.95, staerke: 0.22, f1: [200, 70, 190], f2: [110, 60, 240], maske: (y) => glatt(0.05, 0.25, y) * glatt(0.55, 0.35, y) });
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  leuchte(ctx, PW * 0.5, PH * 0.4, 650, [130, 50, 220], 0.2);
  leuchte(ctx, PW * 0.28, PH * 0.42, 380, [255, 100, 30], 0.12);
  leuchte(ctx, PW * 0.72, PH * 0.42, 380, [40, 110, 255], 0.13);
  /* Lichtband hinter der Klaviatur */
  const b = ctx.createLinearGradient(0, PH * 0.36, 0, PH * 0.44);
  b.addColorStop(0, 'rgba(160,90,255,0)'); b.addColorStop(0.6, 'rgba(170,100,255,0.16)'); b.addColorStop(1, 'rgba(160,90,255,0)');
  ctx.fillStyle = b; ctx.fillRect(0, PH * 0.36, PW, PH * 0.08);
  ctx.restore();
  const D = UEBER.D || null;   /* Paket D (12.12., Prüfer: Hintergrund unruhig, Bäume nur Blütenwolken): weniger Sterne und Funken, Bäume größer mit dunklem Stamm vor hellerem Schein */
  sterne(ctx, D ? D.sterne : 360, rnd, [0, 0, PW, PH * 0.45], [[255, 255, 255], [210, 190, 255], [180, 200, 255]], [0.5, 2.4], [0.2, 0.9]);
  notenbahnen(ctx);
  /* Kirschblüten an beiden Rändern oben */
  /* Lichtschein hinter den Bäumen, damit die Silhouetten lesbar sind */
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  leuchte(ctx, 60, PH * 0.27, 340, [110, 40, 160], D ? D.baumschein : 0.18); leuchte(ctx, PW - 60, PH * 0.38, 340, [110, 40, 160], D ? D.baumschein : 0.18);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = D ? D.baumalpha : 0.7;
  const BS = D ? D.baum : [1, 1, 1];
  bluetenast(ctx, zufall(5), -20, PH * 0.4, -1.3, 100 * BS[0], 22 * BS[1], 4, { s: 0.6, hell: 0.6 * BS[2], dichte: 2.4 });
  bluetenast(ctx, zufall(8), -20, PH * 0.2, -0.35, 80 * BS[0], 12 * BS[1], 3, { s: 0.54, hell: 0.55 * BS[2], dichte: 2.2 });
  bluetenast(ctx, zufall(13), PW + 20, PH * 0.47, Math.PI + 1.3, 95 * BS[0], 20 * BS[1], 4, { s: 0.6, hell: 0.55 * BS[2], dichte: 2.4 });
  bluetenast(ctx, zufall(21), PW + 20, PH * 0.3, Math.PI + 0.4, 75 * BS[0], 11 * BS[1], 3, { s: 0.54, hell: 0.5 * BS[2], dichte: 2.2 });
  ctx.restore();
}

function vordergrundMalen(c, lagen) {
  const ctx = c.getContext('2d'), rnd = zufall(777);
  /* weicher additiver Schein in Handfarbe */
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  if (!UEBER.D) {   /* Paket D: der Schein der alten Hände entfällt, die neuen Hände bringen ihr Licht selbst mit */
  leuchte(ctx, lagen[0][0], lagen[0][1] + 20, 300, [255, 110, 60], 0.12);   /* Runde 15: der große Schein über den Händen machte sie milchig */
  leuchte(ctx, lagen[1][0], lagen[1][1] + 20, 300, [70, 110, 255], 0.13);
  }
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.save(); ctx.translate(PW * 0.505, PH * 0.402); ctx.scale(2.2, 0.5); leuchte(ctx, 0, 0, 130, [190, 120, 255], 0.3); ctx.restore();   /* Runde 16 (Prüfer r21: Hände milchig): der lila Lichtfleck lag über den Daumen, nur noch halb so stark */
  leuchte(ctx, PW * 0.505, PH * 0.4, 40, [240, 220, 255], 0.35);
  ctx.restore();
  if (!(UEBER.D && UEBER.D.ohneNoten)) notenMalen(ctx);   /* Paket D: Hintergrund für Einführung 3 ohne die Noten von Bild 1 */
  /* fliegende Blütenblätter */
  for (let i = 0; i < (UEBER.D ? UEBER.D.blaetter : 12); i++) {
    const links = rnd() < 0.5, x = links ? rnd() * PW * 0.25 : PW - rnd() * PW * 0.25, y = PH * (0.05 + rnd() * 0.3);
    ctx.save(); ctx.globalAlpha = 0.6 + rnd() * 0.4; ctx.translate(x, y); ctx.rotate(rnd() * 6.28);
    const r = 5 + rnd() * 9; const f = [[255, 170, 215], [255, 130, 200], [240, 150, 230]][(rnd() * 3) | 0];
    ctx.fillStyle = rgba(f, 0.9); ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.55, 0, 0, 6.28); ctx.fill();
    ctx.restore();
  }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  leuchte(ctx, PW / 2, PH * 0.45, 220, [170, 90, 255], 0.06);
  leuchte(ctx, PW / 2, PH * 0.45, 70, [230, 200, 255], 0.05);
  ctx.restore();
  funken(ctx, UEBER.D ? UEBER.D.funken : 70, rnd, (r) => [PW * (0.1 + r() * 0.8), PH * (0.08 + r() * 0.3), -Math.PI / 2], [[255, 170, 70], [120, 180, 255], [200, 140, 255], [255, 230, 190]], 1.0);
  const AL = UEBER.AL || [0.485, 0.69];
  auslauf(ctx, PH * AL[0], PH * AL[1], [14, 10, 40]);
}

/* ---------- Notenbuchstabe ---------- */
function buchstabe(z, farbe) {
  const c = leinwand(256, 256), x = c.getContext('2d');
  x.font = '600 150px Outfit, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.shadowColor = farbe; x.shadowBlur = 24; x.fillStyle = '#fff'; x.fillText(z, 128, 136); x.shadowBlur = 0; x.fillText(z, 128, 136);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function spurTextur() {
  const c = leinwand(64, 512), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 512, 0, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.1, 'rgba(255,255,255,0.9)'); g.addColorStop(0.25, 'rgba(255,255,255,0.5)'); g.addColorStop(0.6, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 512);
  /* seitlich weich */
  x.globalCompositeOperation = 'destination-in';
  const s = x.createLinearGradient(0, 0, 64, 0); s.addColorStop(0, 'rgba(0,0,0,0)'); s.addColorStop(0.5, 'rgba(0,0,0,1)'); s.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = s; x.fillRect(0, 0, 64, 512);
  return new THREE.CanvasTexture(c);
}

function note(scene, o, spurTex) {
  const g = new THREE.Group();
  const col = new THREE.Color(o.farbe);
  const kern = new THREE.Mesh(new RoundedBoxGeometry(o.b * 0.62, o.h * 0.86, o.t * 0.5, 4, o.b * 0.28),
    new THREE.MeshBasicMaterial({ color: col.clone().lerp(new THREE.Color(0xffffff), 0.35).multiplyScalar(2.6), toneMapped: false }));
  const huelle = new THREE.Mesh(new RoundedBoxGeometry(o.b, o.h, o.t, 5, o.b * 0.45),
    new THREE.MeshPhysicalMaterial({ color: col, emissive: col, emissiveIntensity: 0.9, roughness: 0.08, transmission: 0, transparent: true, opacity: 0.55, clearcoat: 1, envMapIntensity: 2, depthWrite: false }));
  g.add(kern); g.add(huelle);
  if (o.z) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(o.b * 1.25, o.b * 1.25), new THREE.MeshBasicMaterial({ map: buchstabe(o.z, '#' + col.getHexString()), transparent: true, depthWrite: false, toneMapped: false, color: new THREE.Color(1.6, 1.6, 1.6) }));
    p.position.set(0, -o.h * 0.08, o.t * 0.55); g.add(p);
  }
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(o.b * 0.95, o.spur), new THREE.MeshBasicMaterial({ map: spurTex, color: col.clone().multiplyScalar(o.spurK || 1.6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  sp.position.set(0, o.spur / 2 - o.h * 0.05, -0.001); g.add(sp);
  const hof = new THREE.Mesh(new THREE.PlaneGeometry(o.b * 4, o.h * 1.8), new THREE.MeshBasicMaterial({ map: punktTextur(), color: col.clone().multiplyScalar(0.7), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  hof.position.z = -0.003; g.add(hof);
  g.position.set(o.x, o.y + o.h / 2, o.zpos); g.rotation.x = o.kipp || -0.12;
  scene.add(g); return g;
}

/* ---------- Szene ---------- */
export async function haende(ebene) {
  const bg = leinwand(); hintergrundMalen(bg);
  const glc = ebene(1), vg = ebene(2);
  const SS = UEBER.SS || 1; const ctx3 = renderer3d(glc, { ss: SS }); const { r, scene } = ctx3;
  hintergrund(scene, bg);
  umgebung(r, scene, [
    { w: 3, h: 2, p: [-3, 1.5, -1], c: 0xff7a20, k: 2 }, { w: 3, h: 2, p: [3, 1.5, -1], c: 0x2a80ff, k: 2 },
    { w: 6, h: 1.5, p: [0, 3, -2], c: 0xa060ff, k: 1.6 }, { w: 3, h: 1, p: [0, 1, 3], c: 0xffffff, k: 0.8 }]);

  const KL = UEBER.KL || 1;   /* Runde 54 (agE): Tasten länger zur Kamera hin (Faktor), Hinterkante und Leuchtlinie bleiben, wo sie waren */
  const kb = klaviatur(-19, 19, { versatz: 0.0117 * 0.55, envW: 0.35, hinterH: 0.05, sx: 0.55, sl: 0.8 * KL });   /* Runde 14 (Prüfer r19: grobe Quader 25 bis 30 pt): Tasten etwa halb so breit wie vorher, wie im Referenzbild */
  kb.g.position.z = kb.T.laenge - 0.12;
  kb.mw.color.set(0x383052); kb.mw.emissive = new THREE.Color(0x201a3a); kb.mw.emissiveIntensity = 1.0; kb.mw.clearcoat = 0.8; kb.mw.roughness = 0.3; kb.ms.color.set(0x05040a);
  scene.add(kb.g);
  /* Leuchtlinie hinten auf der Klaviatur */
  const lc = leinwand(512, 4), lx = lc.getContext('2d'), lg = lx.createLinearGradient(0, 0, 512, 0);
  [[0, '#5a2a10'], [0.25, '#ffb040'], [0.42, '#ff9a6a'], [0.5, '#f0e0ff'], [0.58, '#a070ff'], [0.75, '#40d0ff'], [1, '#103060']].forEach(([t, c]) => lg.addColorStop(t, c));
  lx.fillStyle = lg; lx.fillRect(0, 0, 512, 4);
  const ltex = new THREE.CanvasTexture(lc); ltex.colorSpace = THREE.SRGBColorSpace;
  const linie = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.0026, 0.0026), new THREE.MeshBasicMaterial({ map: ltex, color: new THREE.Color(3.2, 3.2, 3.2), toneMapped: false }));
  linie.position.set(0, 0.0235, -0.12 - 0.0015);   /* Runde 14: Leuchtlinie heller und über die ganze Breite (Referenz) */ scene.add(linie);
  if (UEBER.OK) { kb.g.visible = false; linie.visible = false; }   /* Paket D (12.12.): Hintergrund ohne Klaviatur für den Blender-Neuaufbau */

  /* Licht */
  scene.add(new THREE.HemisphereLight(0x9a80ff, 0x1a0828, 0.3));
  const dl = new THREE.DirectionalLight(0xe0d0ff, 0.3); dl.position.set(0, 1, -0.4); scene.add(dl);
  const pl = (c, i, p) => { const l = new THREE.PointLight(c, i, 0, 2); l.position.set(...p); scene.add(l); return l; };
  /* Licht von den Noten her (hinten oben) und schwaches Fülllicht */
  pl(ORANGE, 0.03, [-0.07, 0.16, -0.16]); pl(0xff7a20, 0.012, [-0.2, 0.1, 0.05]);
  pl(BLAU, 0.03, [0.07, 0.16, -0.16]); pl(0x2a70ff, 0.012, [0.2, 0.1, 0.05]);
  pl(0xb070ff, 0.02, [0, 0.12, -0.2]);

  /* Hände */
  const [sr, sl] = await Promise.all([laden('hand3d.glb'), laden('hand3d.glb')]);
  const ROH = /roh/.test(location.search);
  const FL = Object.assign({ dunkel: 0x9a3f1c, f1: 0xff9a3a, f2: 0xff6f7a, rand: 0xfff9cb, x0: -0.2, x1: -0.02 }, UEBER.FL || {});
  const FR = Object.assign({ dunkel: 0x1c3290, f1: 0x2f8cff, f2: 0x3fb8ff, rand: 0xc6f9ff, x0: 0.2, x1: 0.02 }, UEBER.FR || {});
  const mR = ROH ? new THREE.MeshStandardMaterial({ color: 0x8899bb, side: THREE.DoubleSide }) : leuchtWerkstoff(FR);
  const mL = ROH ? new THREE.MeshStandardMaterial({ color: 0xbb9977, side: THREE.DoubleSide }) : leuchtWerkstoff(FL);
  const aR = ROH ? mR : leuchtWerkstoff(FR, true);
  const aL = ROH ? mL : leuchtWerkstoff(FL, true);
  const hR = new Hand(sr, mR, aR), hL = new Hand(sl, mL, aL);
  scene.add(sr); scene.add(sl);
  const P = { f: [[0.4, 1.2, 0.6], [0.38, 1.25, 0.62], [0.36, 1.22, 0.62], [0.32, 1.15, 0.6]], s: [0.3, 0.1, -0.1, -0.3], d: [0.1, 0.1, 0.15], ds: -1.35, dt: 0.0 };
  if (UEBER.P) Object.assign(P, UEBER.P);
  for (const h of [hR, hL]) { h.armDreh.rotation.set(0, 0, 0); h.armDreh.rotateZ(EINST.rechts.arm || 0); h.armDreh.rotateX(-(EINST.rechts.armSeite || 0)); }
  hR.pose(P); hL.pose(P);
  const ER = EINST.rechts;
  /* Hand so absenken, dass die Fingerkuppen auf den Tasten liegen */
  const setz = (h, spiegel) => {
    let o = { ...ER, pos: ER.pos.slice() };
    h.platziere(lage(o, spiegel));
    const tips = h.spitzen(); const minY = Math.min(...tips.slice(1).map((v) => v.y));
    o.pos[1] += 0.0075 - minY;
    h.platziere(lage(o, spiegel));
    return h.spitzen();
  };
  const tR = setz(hR, false), tL = setz(hL, true);
  /* Runde 53 (agE, Rückmeldung: Hände pastellig statt glühend): Glanzpunkte an Kuppen und Knöcheln, Spitzenfarbe.
     GL = [Glanzstärke, Weißanteil, Radius m, Radius Spitzenfarbe m, Stärke Spitzenfarbe, Knöchel an (1) oder aus (0)], SL/SR = Spitzenfarbe links/rechts */
  if (UEBER.GL) {
    const GL = UEBER.GL, wp = (h, n) => new THREE.Vector3().setFromMatrixPosition(h.B[n].matrixWorld);
    for (const [h, sp, mat] of [[hR, UEBER.SR ?? 0x7fe8ff, mR], [hL, UEBER.SL ?? 0xff4fa0, mL]]) {
      const U = mat.userData.U; if (!U) continue;
      const kuppe = (a, b) => wp(h, a).lerp(wp(h, b), 0.55);
      const pts = [kuppe('thumb-phalanx-distal', 'thumb-tip'), ...FINGER.map((f) => kuppe(`${f}-finger-phalanx-distal`, `${f}-finger-tip`)),
        ...FINGER.map((f) => wp(h, `${f}-finger-phalanx-proximal`))];
      pts.forEach((p, i) => { if (i < 5 || (GL[5] ?? 1)) U.uG.value[i].copy(p); });   /* GL[5] = 0: nur Kuppen, keine Knöchel */
      U.uGP.value.set(GL[0], GL[1], GL[2], GL[3]); U.uSK.value = GL[4]; U.uS.value.set(sp);
    }
  }
  /* Runde 50 (agE): Unterarm als eigenes gerades Teil, schräg nach unten aus den Bildecken (Spezifikation 8.2),
     beginnt etwas im Handgelenk, damit keine Naht reißt. UA = { d:[x,y,z] Richtung (rechte Hand, links gespiegelt),
     l: Länge, ein: wie weit der Arm in der Hand beginnt, r: [Breite, Dicke] am Gelenk, rw: Aufweitung zum Ellbogen } */
  if (UEBER.UA) {
    const ua = UEBER.UA;
    for (const [h, sp] of [[hR, 1], [hL, -1]]) {
      h.armDreh.visible = false;
      const M = h.root.matrixWorld;
      const W0 = h.armDreh.position.clone().applyMatrix4(M);
      const ax = new THREE.Vector3(0, 1, 0).transformDirection(M);
      const start = W0.clone().addScaledVector(ax, -(ua.ein ?? 0.012));
      const dir = new THREE.Vector3(ua.d[0] * sp, ua.d[1], ua.d[2]).normalize();
      const hx = new THREE.Vector3(1, 0, 0).transformDirection(M);
      const X = hx.clone().addScaledVector(dir, -hx.dot(dir)).normalize();
      const Z = new THREE.Vector3().crossVectors(X, dir).normalize();
      const sk = EINST.rechts.skala || 1, rx = h.ringS.x / 2 * sk * (ua.r ? ua.r[0] : 1), rz = h.ringS.z / 2 * sk * (ua.r ? ua.r[1] : 1), L = ua.l || 0.4;
      const g = new THREE.CylinderGeometry(ua.rw || 1.5, 1.0, 1, 48, 16, true);
      const m = new THREE.Mesh(g, h.armMat); m.matrixAutoUpdate = false; m.frustumCulled = false;
      m.matrix.makeBasis(X.multiplyScalar(rx), dir.clone().multiplyScalar(L), Z.multiplyScalar(rz));
      m.matrix.setPosition(start.clone().addScaledVector(dir, L / 2));
      m.renderOrder = 2; h.mesh.renderOrder = 1;
      scene.add(m);
    }
  }
  console.log('Kuppen rechts', JSON.stringify(tR.map((v) => v.toArray().map((x) => +x.toFixed(3)))));
  /* Tasten unter den Kuppen leuchten */
  const unter = (p) => kb.tasten.filter((t) => !t.schwarz).reduce((a, t) => (Math.abs(t.x - p.x) < Math.abs(a.x - p.x) ? t : a));
  const getroffen = new Set();
  /* nur die angeschlagenen Tasten glühen in der Handfarbe (dunkle Grundfarbe, starkes Eigenleuchten) */
  const glueh = (t, f) => { const m = t.m.material.clone(); m.color = new THREE.Color(f).multiplyScalar(0.2); m.emissive = new THREE.Color(f); m.emissiveIntensity = UEBER.G || 1.4; t.m.material = m; t.m.position.y -= 0.003; };
  /* angeschlagen: Daumen, Mittelfinger, kleiner Finger (ein Dreiklang je Hand) */
  [0, 2, 4].forEach((i) => { const t = unter(tR[i]); if (!getroffen.has(t)) { getroffen.add(t); glueh(t, 0x4f6bff); } });
  [0, 2, 4].forEach((i) => { const t = unter(tL[i]); if (!getroffen.has(t)) { getroffen.add(t); glueh(t, 0xff7a2f); } });
  /* Nachbartasten glimmen schwächer */
  /* Runde 19 (Prüfer r24: Klaviatur wirkte nur 133 pt breit, Referenz Einführung 1 zeigt sie über die volle Breite): die übrigen Tasten schimmern je nach Lage, links Orange, Mitte Violett, rechts Blau */
  const KG = UEBER.KG || [0.8, 0.04, 0.22];   /* Runde 21 (Prüfer r27: Klaviatur in Einführung 1 dunkler als die Referenz): Tasten leuchten kräftiger */
  for (const t of kb.tasten) if (!getroffen.has(t)) {
    const ax = Math.abs(t.x), k = KG[0] * Math.min(1, Math.max(0, (ax - KG[1]) / (KG[2] - KG[1]))) * (t.schwarz ? 0.35 : 1);
    const m = t.m.material.clone(); const ziel = new THREE.Color(t.x < 0 ? 0xff7a2f : 0x3a70ff);
    m.emissive = m.emissive.clone().lerp(ziel, k); m.emissiveIntensity = (m.emissiveIntensity || 1); t.m.material = m;
  }
  /* keine Lichtflächen mehr auf den Tasten */

  /* Fingerkuppen glühen: weiche Lichtpunkte an den Kuppen */
  const pt = punktTextur(), KP = UEBER.KP || [2.0, 1.1];   /* Runde 24 (Prüfer r30: Einführung 1 matt; eigene Messung: Hände Sättigung 0,63, Referenz 0,73; heller machen bleichte sie nur aus, Fassungen mit 5 bis 6 % hellen Punkten wurden milchig): Hände satter, links Orange zu Rosa, rechts Blau zu Türkis wie im Referenzbild, Kuppen und angeschlagene Tasten leuchten stärker */
  const kuppe = (p, f, g) => { if (UEBER.NK) return; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: pt, color: new THREE.Color(f).multiplyScalar(KP[0]), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: !!UEBER.KT, toneMapped: false })); sp.scale.set(g * KP[1], g * KP[1], 1); sp.position.copy(p); scene.add(sp); };
  tL.forEach((p, i) => kuppe(p, i ? 0xff8fd0 : 0xffd0f0, i ? 0.03 : 0.034));
  tR.forEach((p, i) => kuppe(p, i ? 0x8fd8ff : 0xc0f4ff, i ? 0.03 : 0.034));

  const K = EINST.kamera;
  const cam = new THREE.PerspectiveCamera(K.fov, W / H, 0.01, 20);
  cam.position.set(...K.pos); cam.lookAt(...K.ziel);
  if (UEBER.PASS) {   /* Runde 61 (agE, Weg 3): Hände als Vorlage für den 2D-Neuaufbau ausgeben */
    cam.updateMatrixWorld(true);
    const knochen = {};
    for (const [n, h] of [['L', hL], ['R', hR]]) { knochen[n] = {}; for (const b in h.B) { const v = new THREE.Vector3().setFromMatrixPosition(h.B[b].matrixWorld).project(cam); knochen[n][b] = [+((v.x + 1) / 2 * PW).toFixed(2), +((1 - v.y) / 2 * PH).toFixed(2)]; } }
    window.__knochen = knochen;
    if (UEBER.PASS === 'bg') { sr.visible = false; sl.visible = false; }
    else {
      for (const h of [hR, hL]) h.root.traverse((o) => { if (o.isMesh) o.layers.enable(1); });
      scene.background = null; scene.overrideMaterial = vorlageWerkstoff(UEBER.PASS === 'id' ? 0 : 1);
      cam.layers.set(1); r.setRenderTarget(null); r.setClearColor(0x000000, 1); r.clear(); r.render(scene, cam);
      return;
    }
  }
  if (ROH) { scene.background = new THREE.Color(0x202030); }
  const BL = UEBER.B || [0.4, 0.28];
  nachbearbeitung(ctx3, scene, cam, { staerke: ROH ? 0 : BL[0], radius: BL[1], schwelle: 0.95 });   /* Runde 19: Bloom knapper, die Hände bleiben scharf (vorher 0,55 und 0,4) */
  /* Runde 52 (agE, Prüfer 51: je Hand nur zwei Fingerbögen lesbar, Hände klumpig): Fingerkanten aus einem Tiefenbild
     der Hände. Liegt ein Finger vor einem anderen, bekommt seine Kante einen hellen Saum (links gold, rechts cyan) und
     die Fläche dahinter einen schmalen dunklen Spalt; so trennen sich auch Finger, die sich im Bild überdecken.
     FK = [Saum innen, Saum außen, Spalt, Schwelle in m, Radius in px, Ausblendung unten (uv.y)] */
  if (!ROH && UEBER.FK) {
    const FK = UEBER.FK;
    const dRT = new THREE.WebGLRenderTarget(PW * SS, PH * SS);
    for (const h of [hR, hL]) h.root.traverse((o) => { if (o.isMesh) o.layers.enable(1); });
    const altBg = scene.background, altC = r.getClearColor(new THREE.Color()), altA = r.getClearAlpha();
    scene.background = null; scene.overrideMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
    cam.layers.set(1); r.setRenderTarget(dRT); r.setClearColor(0xffffff, 1); r.clear(); r.render(scene, cam);
    r.setRenderTarget(null); cam.layers.set(0); scene.overrideMaterial = null; scene.background = altBg; r.setClearColor(altC, altA);
    const kante = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, tTiefe: { value: dRT.texture }, px: { value: new THREE.Vector2(1 / (PW * SS), 1 / (PH * SS)) },
        near: { value: cam.near }, far: { value: cam.far }, fk: { value: new THREE.Vector4(FK[0], FK[1], FK[2], FK[3]) }, rad: { value: FK[4] }, unten: { value: FK[5] }, weich: { value: FK[6] ?? 1.0 },
        fL: { value: new THREE.Color(UEBER.FKL ?? 0xffd27a) }, fR: { value: new THREE.Color(UEBER.FKR ?? 0x9ff2ff) } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `#include <packing>
        uniform sampler2D tDiffuse, tTiefe; uniform vec2 px; uniform float near, far, rad, unten, weich; uniform vec4 fk; uniform vec3 fL, fR; varying vec2 vUv;
        float vz(vec2 uv) { float d = unpackRGBAToDepth(texture2D(tTiefe, uv)); return d > 0.9999 ? -1000.0 : perspectiveDepthToViewZ(d, near, far); }
        void main() {
          vec4 c = texture2D(tDiffuse, vUv);
          float z0 = vz(vUv); float vi = 0.0, va = 0.0, hi = 0.0;
          for (int i = 0; i < 16; i++) {
            float a = float(i) * 0.3927; vec2 d = vec2(cos(a), sin(a)) * px;
            for (int k = 1; k <= 8; k++) {
              float w = pow(1.0 - (float(k) - 1.0) / 8.0, weich); float z = vz(vUv + d * rad * float(k) / 8.0);   /* Runde 53: weicher Lichtsaum statt Linie */
              if (z < -999.0) va = max(va, w);
              else { vi = max(vi, smoothstep(fk.w, fk.w * 3.0, z0 - z) * w); hi = max(hi, smoothstep(fk.w, fk.w * 3.0, z - z0) * w); }
            }
          }
          float yf = smoothstep(unten, unten + 0.08, vUv.y);
          if (z0 > -999.0) {
            vec3 rim = mix(fL, fR, step(0.5, vUv.x));
            c.rgb *= max(1.0 - fk.z * hi * (1.0 - vi) * yf, 0.0);   /* Runde 60 (agE): nicht unter 0, sonst kippt die Farbe ins Grüne */
            c.rgb += rim * (fk.x * vi + fk.y * va) * yf;
          }
          gl_FragColor = c;
        }` });
    kante.uniforms.tTiefe.value = dRT.texture;   /* ShaderPass klont die Uniforms ohne Render-Target-Texturen */
    ctx3.comp.insertPass(kante, 1);
    /* Runde 53 (agE, Rückmeldung: Hände pastellig und milchig): die neutrale Tonabbildung bleicht helle Töne aus.
       Nach ihr werden nur die Hände (weiche Maske aus dem Tiefenbild) satter und kontrastreicher: Kern dunkler, Glanz heller.
       FS = [Sättigung (links), Kontrast, Maskenradius in px, Drehpunkt des Kontrasts, Sättigung rechts, Helligkeit links, Helligkeit rechts] */
    if (UEBER.FS) {
      const FS = UEBER.FS;
      const farbe = new ShaderPass({
        uniforms: { tDiffuse: { value: null }, tTiefe: { value: dRT.texture }, px: { value: new THREE.Vector2(1 / (PW * SS), 1 / (PH * SS)) }, fs: { value: new THREE.Vector4(FS[0], FS[1], FS[2] ?? 4, FS[3] ?? 0.5) }, fsR: { value: FS[4] ?? FS[0] }, gew: { value: new THREE.Vector2(FS[5] ?? 1, FS[6] ?? 1) } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `#include <packing>
          uniform sampler2D tDiffuse, tTiefe; uniform vec2 px; uniform vec4 fs; uniform float fsR; uniform vec2 gew; varying vec2 vUv;
          float hand(vec2 uv) { return unpackRGBAToDepth(texture2D(tTiefe, uv)) > 0.9999 ? 0.0 : 1.0; }
          void main() {
            vec4 c = texture2D(tDiffuse, vUv);
            float m = hand(vUv) * 0.2;
            for (int i = 0; i < 8; i++) { float a = float(i) * 0.7854; m += hand(vUv + vec2(cos(a), sin(a)) * px * fs.z) * 0.1; }
            vec3 g = clamp(c.rgb, 0.0, 1.0); float l = dot(g, vec3(0.299, 0.587, 0.114));
            vec3 n = mix(vec3(l), g, mix(fs.x, fsR, smoothstep(0.45, 0.55, vUv.x)));   /* Runde 56: Sättigung je Hand (FS[4] rechts) */
            n = clamp(((n - fs.w) * fs.y + fs.w) * mix(gew.x, gew.y, smoothstep(0.45, 0.55, vUv.x)), 0.0, 1.0);   /* Runde 56: Helligkeit je Hand als Faktor (hält die Sättigung) */
            c.rgb = mix(c.rgb, n, m);
            gl_FragColor = c;
          }` });
      farbe.uniforms.tTiefe.value = dRT.texture;
      ctx3.comp.addPass(farbe);
    }
  }
  window.__szene = scene; window.__THREE = THREE;
  ctx3.comp.render();
  await warten(50);
  /* Lage der Hände auf dem Bild für den weichen Schein */
  const proj = (h) => { const v = new THREE.Vector3().setFromMatrixPosition(h.B['middle-finger-phalanx-proximal'].matrixWorld).project(cam); return [(v.x + 1) / 2 * PW, (1 - v.y) / 2 * PH]; };
  const lagen = [proj(hL), proj(hR)];
  if (!/ohneVg/.test(location.search)) vordergrundMalen(vg, lagen);
}
