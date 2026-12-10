/* Bild 1: zwei leuchtende Hände auf der Klaviatur, fallende Glasnoten, Nebel, Kirschblüten */
import { PW, PH, W, H, zufall, glatt, leinwand, leuchte, rgba, nebel, sterne, funken, auslauf, bluetenast } from './gemeinsam.js';
import { THREE, renderer3d, nachbearbeitung, hintergrund, umgebung, klaviatur, leuchtTaste, punktTextur, funkenWolke, warten, TASTE } from './szene3d.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const ORANGE = 0xff8a28, BLAU = 0x3a9cff;
export const EINST = {
  kamera: { pos: [0, 0.22, 0.74], ziel: [0, -0.035, -0.03], fov: 40 },
  rechts: { pos: [0.105, 0.0, 0.07], gier: 0.35, nick: 0.85, roll: -0.15, arm: -0.1, armSeite: -0.2 },
};

/* Prüfhilfe: ?e={"rechts":{...},"kamera":{...},"P":{...}} übersteuert Einstellungen */
const UEBER = (() => { try { return JSON.parse(decodeURIComponent(new URLSearchParams(location.search).get('e') || '{}')); } catch (e) { return {}; } })();
for (const k of ['rechts', 'kamera']) if (UEBER[k]) Object.assign(EINST[k], UEBER[k]);

/* ---------- Hand ---------- */
const FINGER = ['index', 'middle', 'ring', 'pinky'];
function laden(url) { return new Promise((ok, err) => new GLTFLoader().load(url, (g) => ok(g.scene), undefined, err)); }

/* Hand wie leuchtendes Glas: halb durchsichtige Füllung, Fresnel-Lichtkante von Weiß in die Handfarbe.
   arm = true: Unterarm, blendet vom Handgelenk weg aus */
function glasWerkstoff(fill, arm) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, depthWrite: !arm, side: THREE.FrontSide });
  m.toneMapped = false;
  const U = { uFill: { value: new THREE.Color(fill) } };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vArmY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvArmY = position.y;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uFill; varying float vArmY;')
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
        {
          vec3 vd = normalize(vViewPosition);
          float fr = 1.0 - clamp(abs(dot(normalize(normal), vd)), 0.0, 1.0);
          float licht = clamp(dot(outgoingLight, vec3(0.3, 0.5, 0.2)), 0.0, 1.5);
          vec3 kern = uFill * (0.5 + 0.7 * licht);
          float kante = pow(fr, 2.2);
          vec3 rand = mix(uFill * 1.6, vec3(1.6), pow(fr, 7.0));
          vec3 c = kern + rand * kante * 1.9;
          float a = 0.72 + 0.28 * pow(fr, 1.4);
          ${arm ? 'a *= 1.0 - smoothstep(-0.5, 0.15, vArmY); c *= 0.9;' : ''}
          gl_FragColor = vec4(c, a);
        }`);
  };
  return m;
}

class Hand {
  constructor(root, mat, armMat) {
    this.root = root; root.matrixAutoUpdate = false; root.matrix.identity(); root.updateMatrixWorld(true);
    this.B = {}; root.traverse((o) => { if (o.isBone) this.B[o.name] = o; if (o.isSkinnedMesh) { this.mesh = o; o.frustumCulled = false; } });
    this.mesh.material = mat;
    this.rp = {}; this.rwq = {};
    for (const n in this.B) { this.rp[n] = new THREE.Vector3().setFromMatrixPosition(this.B[n].matrixWorld); this.rwq[n] = this.B[n].getWorldQuaternion(new THREE.Quaternion()); }
    const arm = this.B.wrist.parent;
    this.armInv = arm.matrixWorld.clone().invert();
    this.armQ = new THREE.Quaternion().setFromRotationMatrix(arm.matrixWorld).invert();
    this.unterarm(armMat || mat);
  }
  /* Unterarm: Röhre, die am Handgelenk anschließt (Modell endet dort offen) */
  unterarm(mat) {
    const pos = this.mesh.geometry.attributes.position, v = new THREE.Vector3();
    let maxY = -1; const pts = [];
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(this.mesh.matrixWorld); pts.push(v.clone()); if (v.y > maxY) maxY = v.y; }
    const ring = pts.filter((p) => p.y > maxY - 0.006);
    const bx = new THREE.Box3().setFromPoints(ring), c = bx.getCenter(new THREE.Vector3()), s = bx.getSize(new THREE.Vector3());
    const h = 0.32;
    const g = new THREE.CylinderGeometry(1.1, 0.82, 1, 40, 12, true);
    const m = new THREE.Mesh(g, mat);
    m.scale.set(s.x / 2, h, s.z / 2); m.position.set(0, h / 2, 0);
    const dreh = new THREE.Group(); dreh.position.set(c.x, maxY - 0.012, c.z); dreh.add(m);
    this.armDreh = dreh; this.root.add(dreh); this.root.updateMatrixWorld(true);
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
  const M = new THREE.Matrix4().makeTranslation(o.pos[0], o.pos[1], o.pos[2]).multiply(R).multiply(new THREE.Matrix4().makeTranslation(-0.0391, -0.0558, -0.0092));
  if (spiegel) M.premultiply(new THREE.Matrix4().makeScale(-1, 1, 1));
  return M;
}

/* ---------- Hintergrund (2D) ---------- */
function hintergrundMalen(c) {
  const ctx = c.getContext('2d'), rnd = zufall(1234);
  const g = ctx.createLinearGradient(0, 0, 0, PH);
  g.addColorStop(0, '#0e0a28'); g.addColorStop(0.22, '#140a36'); g.addColorStop(0.4, '#1e0e44'); g.addColorStop(0.5, '#160a38'); g.addColorStop(0.62, '#0e0a28'); g.addColorStop(1, '#0e0a28');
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
  sterne(ctx, 360, rnd, [0, 0, PW, PH * 0.45], [[255, 255, 255], [210, 190, 255], [180, 200, 255]], [0.5, 2.4], [0.2, 0.9]);
  /* Lichtstreifen im Hintergrund (sehr fein) */
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) {
    const x = PW * (0.08 + rnd() * 0.84), y0 = PH * (0.02 + rnd() * 0.2), y1 = PH * (0.3 + rnd() * 0.1);
    const f = [[150, 90, 255], [90, 120, 255], [200, 110, 255]][(rnd() * 3) | 0];
    const lg = ctx.createLinearGradient(0, y0, 0, y1); lg.addColorStop(0, rgba(f, 0)); lg.addColorStop(1, rgba(f, 0.25 + rnd() * 0.3));
    ctx.fillStyle = lg; ctx.fillRect(x, y0, 1.5 + rnd() * 2, y1 - y0);
  }
  ctx.restore();
  /* Kirschblüten an beiden Rändern oben */
  /* Lichtschein hinter den Bäumen, damit die Silhouetten lesbar sind */
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  leuchte(ctx, 60, PH * 0.25, 360, [110, 40, 160], 0.2); leuchte(ctx, PW - 60, PH * 0.25, 360, [110, 40, 160], 0.2);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.7;
  bluetenast(ctx, zufall(5), -20, PH * 0.36, -1.45, 90, 20, 4, { s: 0.6, hell: 0.6, dichte: 2.2 });
  bluetenast(ctx, zufall(8), -20, PH * 0.17, -0.45, 72, 11, 3, { s: 0.54, hell: 0.55, dichte: 2 });
  bluetenast(ctx, zufall(13), PW + 20, PH * 0.36, Math.PI + 1.45, 90, 20, 4, { s: 0.6, hell: 0.6, dichte: 2.2 });
  bluetenast(ctx, zufall(21), PW + 20, PH * 0.15, Math.PI + 0.45, 72, 11, 3, { s: 0.54, hell: 0.55, dichte: 2 });
  ctx.restore();
}

function vordergrundMalen(c, lagen) {
  const ctx = c.getContext('2d'), rnd = zufall(777);
  /* weicher additiver Schein in Handfarbe */
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  leuchte(ctx, lagen[0][0], lagen[0][1] + 20, 330, [255, 122, 47], 0.22);
  leuchte(ctx, lagen[1][0], lagen[1][1] + 20, 330, [79, 107, 255], 0.24);
  ctx.restore();
  /* fliegende Blütenblätter */
  for (let i = 0; i < 26; i++) {
    const links = rnd() < 0.5, x = links ? rnd() * PW * 0.22 : PW - rnd() * PW * 0.22, y = PH * (0.03 + rnd() * 0.24);
    ctx.save(); ctx.globalAlpha = 0.6 + rnd() * 0.4; ctx.translate(x, y); ctx.rotate(rnd() * 6.28);
    const r = 5 + rnd() * 9; const f = [[255, 170, 215], [255, 130, 200], [240, 150, 230]][(rnd() * 3) | 0];
    ctx.fillStyle = rgba(f, 0.9); ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.55, 0, 0, 6.28); ctx.fill();
    ctx.restore();
  }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  leuchte(ctx, PW / 2, PH * 0.45, 220, [170, 90, 255], 0.18);
  leuchte(ctx, PW / 2, PH * 0.45, 70, [230, 200, 255], 0.18);
  ctx.restore();
  funken(ctx, 70, rnd, (r) => [PW * (0.1 + r() * 0.8), PH * (0.08 + r() * 0.3), -Math.PI / 2], [[255, 170, 70], [120, 180, 255], [200, 140, 255], [255, 230, 190]], 1.0);
  auslauf(ctx, PH * 0.52, PH * 0.67, [14, 10, 40]);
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
  const ctx3 = renderer3d(glc); const { r, scene } = ctx3;
  hintergrund(scene, bg);
  umgebung(r, scene, [
    { w: 3, h: 2, p: [-3, 1.5, -1], c: 0xff7a20, k: 2 }, { w: 3, h: 2, p: [3, 1.5, -1], c: 0x2a80ff, k: 2 },
    { w: 6, h: 1.5, p: [0, 3, -2], c: 0xa060ff, k: 1.6 }, { w: 3, h: 1, p: [0, 1, 3], c: 0xffffff, k: 0.8 }]);

  const kb = klaviatur(-16, 16, { versatz: 0.0117, envW: 0.35, hinterH: 0.05 });
  kb.mw.color.set(0x221d38); kb.mw.clearcoat = 0.6; kb.mw.roughness = 0.35; kb.ms.color.set(0x05040a);
  scene.add(kb.g);
  /* Leuchtlinie hinten auf der Klaviatur */
  const linie = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.0022, 0.002), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xd8b8ff).multiplyScalar(2.4), toneMapped: false }));
  linie.position.set(0, 0.0235, -TASTE.laenge - 0.0015); scene.add(linie);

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
  const mR = ROH ? new THREE.MeshStandardMaterial({ color: 0x8899bb, side: THREE.DoubleSide }) : glasWerkstoff(0x4f6bff);
  const mL = ROH ? new THREE.MeshStandardMaterial({ color: 0xbb9977, side: THREE.DoubleSide }) : glasWerkstoff(0xff7a2f);
  const aR = ROH ? mR : glasWerkstoff(0x4f6bff, true);
  const aL = ROH ? mL : glasWerkstoff(0xff7a2f, true);
  const hR = new Hand(sr, mR, aR), hL = new Hand(sl, mL, aL);
  scene.add(sr); scene.add(sl);
  const P = { f: [[0.6, 0.7, 0.25], [0.58, 0.75, 0.28], [0.56, 0.72, 0.28], [0.5, 0.68, 0.25]], s: [0.36, 0.12, -0.13, -0.38], d: [0.12, 0.1, 0.18], ds: -1.05, dt: 0.0 };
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
  console.log('Kuppen rechts', JSON.stringify(tR.map((v) => v.toArray().map((x) => +x.toFixed(3)))));
  /* Tasten unter den Kuppen leuchten */
  const unter = (p) => kb.tasten.filter((t) => !t.schwarz).reduce((a, t) => (Math.abs(t.x - p.x) < Math.abs(a.x - p.x) ? t : a));
  const getroffen = new Set();
  /* nur die angeschlagenen Tasten glühen in der Handfarbe (dunkle Grundfarbe, starkes Eigenleuchten) */
  const glueh = (t, f) => { const m = t.m.material.clone(); m.color = new THREE.Color(f).multiplyScalar(0.25); m.emissive = new THREE.Color(f); m.emissiveIntensity = 0.8; t.m.material = m; t.m.position.y -= 0.003; };
  tR.forEach((p) => { const t = unter(p); if (!getroffen.has(t)) { getroffen.add(t); glueh(t, 0x4f6bff); } });
  tL.forEach((p) => { const t = unter(p); if (!getroffen.has(t)) { getroffen.add(t); glueh(t, 0xff7a2f); } });
  /* Nachbartasten glimmen schwächer */
  for (const t of kb.tasten) if (!getroffen.has(t) && !t.schwarz) {
    /* übrige Tasten bleiben dunkel */
  }
  /* Lichtpfützen auf den Tasten */
  const pf = (x, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.1), new THREE.MeshBasicMaterial({ map: punktTextur(), color: new THREE.Color(c).multiplyScalar(0.22), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.0125, -0.035); scene.add(m); };
  /* keine Lichtflächen mehr auf den Tasten */

  /* Noten */
  const st = spurTextur();
  note(scene, { x: -0.058, y: 0.092, zpos: -0.135, b: 0.021, h: 0.058, t: 0.011, farbe: 0xff7a1a, z: 'C', spur: 0.2, spurK: 2.2 }, st);
  note(scene, { x: 0.064, y: 0.104, zpos: -0.135, b: 0.021, h: 0.058, t: 0.011, farbe: 0x2a8cff, z: 'G', spur: 0.2, spurK: 2.2 }, st);
  note(scene, { x: -0.13, y: 0.05, zpos: -0.13, b: 0.012, h: 0.03, t: 0.008, farbe: 0xff6a20, spur: 0.2, spurK: 1.1 }, st);
  note(scene, { x: 0.0, y: 0.04, zpos: -0.14, b: 0.008, h: 0.028, t: 0.006, farbe: 0xa060ff, spur: 0.25, spurK: 1.2 }, st);
  note(scene, { x: 0.125, y: 0.06, zpos: -0.13, b: 0.012, h: 0.032, t: 0.008, farbe: 0x3a80ff, spur: 0.2, spurK: 1.1 }, st);
  /* feine Lichtstreifen */
  const rnd = zufall(31);
  for (let i = 0; i < 14; i++) {
    const x = (rnd() - 0.5) * 0.36, f = [0x9a5cff, 0x5a7aff, 0xc070ff][(rnd() * 3) | 0];
    const h = 0.12 + rnd() * 0.25, m = new THREE.Mesh(new THREE.PlaneGeometry(0.0015 + rnd() * 0.002, h), new THREE.MeshBasicMaterial({ map: st, color: new THREE.Color(f).multiplyScalar(1 + rnd() * 1.2), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    m.position.set(x, 0.03 + h / 2 + rnd() * 0.08, -0.16 - rnd() * 0.05); m.rotation.x = -0.12; scene.add(m);
  }
  /* Funken */
  scene.add(funkenWolke(160, rnd, (q) => [(q() - 0.5) * 0.4, q() * 0.25, -0.05 - q() * 0.2], [[1, 0.6, 0.25], [0.4, 0.65, 1], [0.75, 0.5, 1], [1, 0.9, 0.8]], 0.0035, punktTextur()));

  const K = EINST.kamera;
  const cam = new THREE.PerspectiveCamera(K.fov, W / H, 0.01, 20);
  cam.position.set(...K.pos); cam.lookAt(...K.ziel);
  if (ROH) { scene.background = new THREE.Color(0x202030); }
  nachbearbeitung(ctx3, scene, cam, { staerke: ROH ? 0 : 0.7, radius: 0.45, schwelle: 0.92 });
  ctx3.comp.render();
  await warten(50);
  /* Lage der Hände auf dem Bild für den weichen Schein */
  const proj = (h) => { const v = new THREE.Vector3().setFromMatrixPosition(h.B['middle-finger-phalanx-proximal'].matrixWorld).project(cam); return [(v.x + 1) / 2 * PW, (1 - v.y) / 2 * PH]; };
  const lagen = [proj(hL), proj(hR)];
  if (!/ohneVg/.test(location.search)) vordergrundMalen(vg, lagen);
}
