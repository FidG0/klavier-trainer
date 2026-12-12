/* Gemeinsame 3D-Teile: Renderer mit Bloom, Umgebungslicht für Spiegelungen, Klaviatur */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { W, H, DPR, PW, PH } from './gemeinsam.js';

export function renderer3d(canvas, o = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, alpha: false });
  const ss = o.ss || 1;   /* Runde 57 (agE): intern ss-fach aufgelöst rendern, der Browser verkleinert beim Foto (schärfere Kanten) */
  r.setPixelRatio(DPR * ss); r.setSize(W, H, false);
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = o.belichtung || 1;
  r.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const rt = new THREE.WebGLRenderTarget(PW * ss, PH * ss, { type: THREE.HalfFloatType, samples: 4 });
  const comp = new EffectComposer(r, rt);
  comp.setPixelRatio(1); comp.setSize(PW * ss, PH * ss);
  return { r, scene, comp, ss };
}

export function nachbearbeitung(ctx, scene, cam, o) {
  const { comp } = ctx;
  comp.addPass(new RenderPass(scene, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(PW, PH), o.staerke ?? 0.9, o.radius ?? 0.55, o.schwelle ?? 0.8);
  comp.addPass(bloom);
  comp.addPass(new OutputPass());
  return bloom;
}

export function hintergrund(scene, canvas) {
  const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; return t;
}

/* Umgebung für Lackspiegelungen: dunkler Raum mit farbigen Lichtflächen */
export function umgebung(r, scene, flaechen) {
  const env = new THREE.Scene(); env.background = new THREE.Color(0x07050f);
  for (const f of flaechen) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(f.w, f.h), new THREE.MeshBasicMaterial({ color: new THREE.Color(f.c).multiplyScalar(f.k || 1), side: THREE.DoubleSide }));
    m.position.set(...f.p); m.lookAt(0, 0, 0); env.add(m);
  }
  const pm = new THREE.PMREMGenerator(r);
  scene.environment = pm.fromScene(env, 0.03).texture;
}

export const TASTE = { teil: 0.02345, breite: 0.0222, laenge: 0.15, hoehe: 0.022, sb: 0.0118, sl: 0.094, sh: 0.0115 };
const SCHWARZ_NACH = new Set([0, 1, 3, 4, 5]);   /* nach C, D, F, G, A */

/* Klaviatur: weiße Taste i liegt bei x = i*teil + versatz; Oberkante y = 0, Vorderkante z = 0 */
export function klaviatur(von, bis, o = {}) {
  const g = new THREE.Group();
  const T = o.sx ? Object.assign({}, TASTE, { teil: TASTE.teil * o.sx, breite: TASTE.breite * o.sx, sb: TASTE.sb * o.sx, laenge: TASTE.laenge * (o.sl || 1), sl: TASTE.sl * (o.sl || 1) }) : TASTE;   /* Runde 14: feinere Tasten für Einführung 1 */
  const gw = new RoundedBoxGeometry(T.breite, T.hoehe, T.laenge, 3, 0.0016);
  const gs = new RoundedBoxGeometry(T.sb, T.hoehe, T.sl, 3, 0.0018);
  const mw = new THREE.MeshPhysicalMaterial({ color: o.weiss ?? 0xf2ede6, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.18, envMapIntensity: o.envW ?? 0.6 });
  const ms = new THREE.MeshPhysicalMaterial({ color: 0x040308, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: o.envS ?? 1.2 });
  const tasten = [];
  for (let i = von; i <= bis; i++) {
    const x = i * T.teil + (o.versatz || 0);
    const m = new THREE.Mesh(gw, mw); m.position.set(x, -T.hoehe / 2, -T.laenge / 2); g.add(m);
    tasten.push({ m, x, schwarz: false, i });
    const n = ((i % 7) + 7) % 7;
    if (SCHWARZ_NACH.has(n) && i < bis) {
      const xs = x + T.teil / 2;
      const s = new THREE.Mesh(gs, ms); s.position.set(xs, T.sh - T.hoehe / 2, -T.laenge + T.sl / 2); g.add(s);
      tasten.push({ m: s, x: xs, schwarz: true, i: i + 0.5 });
    }
  }
  /* Gehäuse hinten und unten */
  const breite = (bis - von + 3) * T.teil, mitte = ((von + bis) / 2) * T.teil + (o.versatz || 0);
  const gehMat = new THREE.MeshPhysicalMaterial({ color: 0x07060c, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1 });
  const hinten = new THREE.Mesh(new THREE.BoxGeometry(breite, o.hinterH ?? 0.045, 0.03), gehMat);
  hinten.position.set(mitte, (o.hinterH ?? 0.045) / 2 - 0.022, -T.laenge - 0.016); g.add(hinten);
  const boden = new THREE.Mesh(new THREE.BoxGeometry(breite, 0.012, T.laenge + 0.04), gehMat);
  boden.position.set(mitte, -T.hoehe - 0.006, -T.laenge / 2 - 0.01); g.add(boden);
  return { g, tasten, mw, ms, gehMat, breite, mitte, T };
}

/* eine Taste zum Leuchten bringen (eigener Werkstoff) */
export function leuchtTaste(t, farbe, k, druck = 0) {
  const m = t.m.material.clone();
  m.emissive = new THREE.Color(farbe); m.emissiveIntensity = k;
  if (!t.schwarz && k > 0.5) m.color = new THREE.Color(farbe).lerp(new THREE.Color(0xffffff), 0.55);
  t.m.material = m; t.m.position.y -= druck;
  return m;
}

/* weiche runde Punkttextur für Funken */
export function punktTextur() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,255,255,0.8)'); g.addColorStop(0.5, 'rgba(255,255,255,0.15)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); return t;
}

export function funkenWolke(n, rnd, feld, farben, groesse, tex) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const p = feld(rnd); pos.set(p, i * 3);
    const f = farben[(rnd() * farben.length) | 0], k = 0.6 + rnd() * 2.2;
    col[i * 3] = f[0] * k; col[i * 3 + 1] = f[1] * k; col[i * 3 + 2] = f[2] * k;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.PointsMaterial({ size: groesse, map: tex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, sizeAttenuation: true });
  return new THREE.Points(geo, m);
}

export function warten(ms) { return new Promise((r) => setTimeout(r, ms)); }
export { THREE };
