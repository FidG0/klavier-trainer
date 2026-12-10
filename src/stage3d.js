/* Neue Bühne (Umsetzungsplan Phase 2): zeichnet Hintergrund, Raster, fallende Noten, Klaviatur und Trefferlinie
   mit dem Grafikchip (three.js). Die App liefert jedes Bild die fertigen Rechtecke in CSS-Pixeln,
   diese Datei legt sie in feste Puffer (keine neuen Objekte pro Bild) und zeichnet alles in wenigen Zeichenbefehlen.
   Hände, Funken und Bedienung bleiben vorerst auf der 2D-Ebene darüber.
   Gebaut mit: npx esbuild src/stage3d.js --bundle --minify --format=iife --outfile=ktstage3d.js */
import {
  WebGLRenderer, Scene, OrthographicCamera, PlaneGeometry, InstancedBufferGeometry, InstancedBufferAttribute,
  BufferAttribute, Mesh, ShaderMaterial, DoubleSide, AdditiveBlending, CanvasTexture, LinearFilter, Vector2, LinearSRGBColorSpace, NoToneMapping
} from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const CAP = { note: 1536, key: 96, grid: 160, label: 1536 };
const GLOW = 12;                       /* Rand um jede Note für ihren Schein, in Pixeln */
const NAMES = ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'B', 'H'];

let R = null, scene, labelScene, cam, composer, bloomComposer, bloom, ok = false, W = 1, H = 1, PR = 1, atlasReady = false;
const M = {};                          /* Ebenen */
const N = { note: 0, key: 0, grid: 0, label: 0 };
const LW = new Float32Array(12);       /* Breite jedes Namens im Schrift-Sammelbild, in Schriftgrößen */

/* ---------- Bausteine ---------- */
const VERT_RECT = `
attribute vec4 aRect;  /* x, y, w, h in Pixeln */
uniform float uPad;
varying vec2 vP;       /* Position relativ zum Rechteck, in Pixeln */
varying vec2 vS;       /* Größe des Rechtecks */
void main(){
  vec2 q = position.xy;                     /* 0..1 */
  vec2 p = aRect.xy - uPad + q * (aRect.zw + 2.0 * uPad);
  vP = p - aRect.xy; vS = aRect.zw;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}`;

function quad01() {
  const g = new InstancedBufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
}
function inst(g, name, size, cap) {
  const a = new InstancedBufferAttribute(new Float32Array(cap * size), size);
  a.setUsage(35048);                       /* DYNAMIC_DRAW */
  g.setAttribute(name, a);
  return a;
}
function layer(name, cap, attrs, vert, frag, uniforms, order, sc) {
  const g = quad01(), A = {};
  attrs.forEach(([n, s]) => { A[n] = inst(g, n, s, cap); });
  g.instanceCount = 0;
  const m = new ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms, transparent: true, depthTest: false, depthWrite: false, side: DoubleSide });
  const mesh = new Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = order;
  (sc || scene).add(mesh);
  M[name] = { mesh, g, A, u: uniforms };
}

/* ---------- Hintergrund, Tastaturbett ---------- */
const FRAG_BG = `
uniform vec2 uRes; uniform float uKeyTop, uKeyBot, uTime, uFx;
uniform vec3 uBgTop, uBgBot, uUi, uBed0, uBed1;
varying vec2 vP; varying vec2 vS;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
void main(){
  vec2 p = vP; vec3 c;
  if (p.y < uKeyTop) {
    float v = p.y / max(1.0, uKeyTop);
    c = mix(uBgTop, uBgBot, v);
    /* weicher Lichtfleck über der Trefferlinie */
    float r = length(p - vec2(uRes.x * 0.5, uKeyTop)) / (max(uRes.x, uKeyTop) * 0.75);
    c += uUi * 0.12 * clamp(1.0 - r, 0.0, 1.0);
    /* Schleier an den Seiten: langsam wandernd, nie im gleichen Takt */
    if (uFx > 0.5) {
      for (int s = 0; s < 2; s++) {
        float sx = s == 0 ? 0.0 : uRes.x, dir = s == 0 ? 1.0 : -1.0;
        float dx = (p.x - sx) * dir / max(1.0, uRes.x);
        float n = noise(vec2(dx * 3.0 + uTime * 0.05, v * 2.5 - uTime * 0.12 + float(s) * 7.3));
        float band = exp(-pow((dx - 0.06 - 0.08 * n) / (0.07 + 0.05 * n), 2.0)) * smoothstep(0.05, 0.75, v);
        c += uUi * band * 0.10;
        float blob = exp(-pow(dx / 0.45, 2.0) - pow((v - 0.72) / 0.5, 2.0));
        c += uUi * 0.8 * blob * 0.11;
      }
    }
  } else if (p.y < uKeyBot) {
    c = uBed1;
  } else {
    float v = (p.y - uKeyBot) / max(1.0, uRes.y - uKeyBot);
    c = mix(uBed0, uBed1, v);
    float d = p.y - uKeyBot;
    c += uUi * 0.45 * clamp(1.0 - d / 16.0, 0.0, 1.0);
    if (d < 1.5) c = mix(c, mix(uUi, vec3(1.0), 0.35), 0.9);
  }
  gl_FragColor = vec4(c, 1.0);
}`;

/* ---------- Raster ---------- */
const VERT_GRID = VERT_RECT.replace('varying vec2 vS;', 'varying vec2 vS; attribute float aA; varying float vA;').replace('vS = aRect.zw;', 'vS = aRect.zw; vA = aA;');
const FRAG_GRID2 = `varying float vA; void main(){ gl_FragColor = vec4(vec3(0.965, 0.937, 0.89) * vA, vA); }`;

/* ---------- Noten: Glasstab mit hellem Kern, Glanzkante, Lichtstreifen und Schein ---------- */
const VERT_NOTE = VERT_RECT
  .replace('varying vec2 vS;', 'varying vec2 vS; attribute vec3 aCol; attribute vec4 aInfo; varying vec3 vCol; varying vec4 vInfo;')
  .replace('vS = aRect.zw;', 'vS = aRect.zw; vCol = aCol; vInfo = aInfo;');
const FRAG_NOTE = `
uniform float uTime, uFx, uBloom;
varying vec2 vP; varying vec2 vS; varying vec3 vCol; varying vec4 vInfo;   /* vInfo: schwarz, klingt, nah, Länge in s */
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 hs = vS * 0.5, c = vP - hs;
  float r = min(8.0, vS.x * 0.38);
  float d = sdRound(c, hs, r);
  float blk = vInfo.x, on = vInfo.y, near = vInfo.z;
  vec3 col = vCol;
  vec3 light = mix(col, vec3(1.0), 0.28), mid = col * 0.78;   /* satter als in 2D: das Leuchten kommt danach noch dazu */
  vec3 c1 = blk > 0.5 ? col * 0.72 : light, c2 = blk > 0.5 ? col * 0.58 : col, c3 = blk > 0.5 ? col * 0.45 : mid;
#ifdef GLOW
  /* eigener Durchgang, addiert: Scheine benachbarter Noten verdunkeln sich nicht gegenseitig */
  if (d <= 0.0) discard;
  float a = (near + on > 0.0 ? 0.30 + 0.25 * on : 0.16) * exp(-d / 4.5) * uFx;
  gl_FragColor = vec4(col * a, 0.0);
  return;
#else
  if (d > 0.0) discard;
#endif
  float u = vP.x / max(1.0, vS.x);
  vec3 hi = mix(c1, vec3(1.0), blk > 0.5 ? 0.08 : 0.22);
  vec3 g = u < 0.46 ? mix(c2, hi, u / 0.46) : mix(hi, c3, (u - 0.46) / 0.54);
  /* Lichtstreifen leicht links, Glanzkante oben */
  float sx = smoothstep(0.20, 0.24, u) * (1.0 - smoothstep(0.34, 0.38, u));
  float sy = smoothstep(0.0, 6.0, vP.y) * (1.0 - smoothstep(vS.y * 0.6, vS.y * 0.7, vP.y));
  g = mix(g, vec3(1.0), (blk > 0.5 ? 0.18 : 0.42) * sx * sy * step(14.0, vS.y));
  g = mix(g, vec3(1.0), (blk > 0.5 ? 0.12 : 0.28) * (1.0 - smoothstep(1.5, 4.0, vP.y)));
  /* heller Lichtkern in der Mitte, wie ein leuchtender Faden im Glas */
  g = mix(g, mix(col, vec3(1.0), 0.8), (blk > 0.5 ? 0.25 : 0.45) * exp(-pow((u - 0.5) / 0.16, 2.0)));
  /* lange Noten: ruhiger Lichtstrom im Inneren */
  float flow = 0.5 + 0.5 * sin(vP.y * 0.06 - uTime * 2.2);
  g += col * 0.10 * flow * smoothstep(60.0, 140.0, vS.y) * uFx;
  /* klingend: unten heller Spielton */
  float playZone = 1.0 - smoothstep(0.0, max(8.0, min(vS.y * 0.35, 46.0)), vS.y - vP.y);
  g = mix(g, mix(col, vec3(1.0), 0.75), on * playZone * 0.75);
  /* Kante */
  float edge = 1.0 - smoothstep(0.0, 1.2, -d);
  g = mix(g, blk > 0.5 ? mix(col, vec3(1.0), 0.55) : vec3(1.0), edge * (blk > 0.5 ? 0.6 : 0.55));
  float aa = clamp(-d + 0.5, 0.0, 1.0);
  /* für das Leuchten zählt nur ein Teil des Kerns, sonst überstrahlt die Note ihren Namen */
  if (uBloom > 0.5) g = col * (0.45 + 0.55 * on * playZone);
  gl_FragColor = vec4(g * aa, aa);
}`;

/* ---------- Notennamen aus dem Schrift-Sammelbild ---------- */
const VERT_LABEL = `
attribute vec4 aRect; attribute vec4 aUv; attribute vec4 aCol;
varying vec2 vUv; varying vec4 vCol;
void main(){
  vec2 q = position.xy;
  vec2 p = aRect.xy + q * aRect.zw;
  vUv = aUv.xy + q * aUv.zw; vCol = aCol;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}`;
const FRAG_LABEL = `
uniform sampler2D uAtlas; varying vec2 vUv; varying vec4 vCol;
void main(){ float a = texture2D(uAtlas, vUv).a * vCol.a; gl_FragColor = vec4(vCol.rgb * a, a); }`;

/* ---------- Tasten ---------- */
const VERT_KEY = VERT_RECT
  .replace('varying vec2 vS;', 'varying vec2 vS; attribute vec4 aK; attribute vec3 aCol; varying vec4 vK; varying vec3 vCol;')
  .replace('vS = aRect.zw;', 'vS = aRect.zw; vK = aK; vCol = aCol;');
const FRAG_KEY = `
uniform vec3 uW0, uW1, uW2, uW3, uB0, uB1, uB2;
varying vec2 vP; varying vec2 vS; varying vec4 vK; varying vec3 vCol;   /* vK: schwarz, gedrückt */
float sdBot(vec2 p, vec2 s, float r){
  /* unten abgerundet, oben gerade */
  vec2 hs = s * 0.5, c = p - hs, q = abs(c) - hs + r;
  float rounded = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float box = max(abs(c.x) - hs.x, abs(c.y) - hs.y);
  return c.y < 0.0 ? box : rounded;
}
void main(){
  float blk = vK.x, pr = vK.y;
  float r = blk > 0.5 ? min(4.0, vS.x * 0.3) : min(6.0, vS.x * 0.2);
  float d = sdBot(vP, vS, r);
  float aa = clamp(-d + 0.5, 0.0, 1.0);
  if (aa <= 0.0) discard;
  float v = vP.y / max(1.0, vS.y);
  vec3 c;
  if (blk < 0.5) {
    c = v < 0.6 ? mix(uW0, uW1, v / 0.6) : (v < 0.9 ? mix(uW1, uW2, (v - 0.6) / 0.3) : mix(uW2, uW3, (v - 0.9) / 0.1));
    vec3 pc = mix(vCol, vCol * 0.88, v);
    c = mix(c, pc, clamp(pr, 0.0, 1.0) * mix(0.96, 0.62, v));
  } else {
    c = v < 0.7 ? mix(uB0, uB1, v / 0.7) : mix(uB1, uB2, (v - 0.7) / 0.3);
    float st = smoothstep(0.12, 0.15, vP.x / vS.x) * (1.0 - smoothstep(0.26, 0.29, vP.x / vS.x)) * smoothstep(1.0, 3.0, vP.y) * (1.0 - smoothstep(0.7, 0.75, v));
    c += vec3(0.09) * st;
    c = mix(c, mix(vCol, vCol * 0.55, v), clamp(pr, 0.0, 1.0) * mix(0.95, 0.8, v));
  }
  gl_FragColor = vec4(c * aa, aa);
}`;

/* ---------- Schatten an der Oberkante der Tasten, Trefferlinie ---------- */
const FRAG_SHADE = `varying vec2 vP; varying vec2 vS; void main(){ float a = 0.22 * (1.0 - vP.y / max(1.0, vS.y)); gl_FragColor = vec4(0.0, 0.0, 0.0, a); }`;
const FRAG_LINE = `
uniform float uTime, uFz, uGlowH, uFx; uniform vec3 uUi, uMid;
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN;
varying vec2 vP; varying vec2 vS;
float hash(float x){ return fract(sin(x * 91.3) * 43758.5); }
void main(){
  float yb = vS.y - uFz;                     /* Oberkante des Streifens */
  vec3 c = vec3(0.0); float a = 0.0;
  float u = vP.x / max(1.0, vS.x);
  /* Flackern: kleine Zacken nach oben, wandern langsam */
  float fl = 0.0;
  if (uFx > 0.5) {
    float k = vP.x * 0.11 + uTime * 3.0, i = floor(k), f = fract(k);
    fl = mix(hash(i), hash(i + 1.0), f * f * (3.0 - 2.0 * f));
    float k2 = vP.x * 0.27 - uTime * 4.7, i2 = floor(k2), f2 = fract(k2);
    fl = 0.6 * fl + 0.4 * mix(hash(i2 + 17.0), hash(i2 + 18.0), f2);
  }
  /* aktive Tasten machen die Linie dort heller und höher */
  float boost = 0.0; vec3 bc = vec3(0.0);
  for (int j = 0; j < 16; j++) {
    if (j >= uActN) break;
    float dx = abs(vP.x - uAct[j].x) / max(1.0, uAct[j].y);
    float w = exp(-dx * dx) * uAct[j].z;
    boost += w; bc += uActCol[j] * w;
  }
  if (vP.y < yb) {
    float h = (yb - vP.y) / max(1.0, uGlowH * (1.0 + 0.6 * boost) * (0.75 + 0.5 * fl));
    float g = clamp(1.0 - h, 0.0, 1.0); g = g * g;
    vec3 gc = mix(uUi, bc / max(0.001, boost), clamp(boost, 0.0, 1.0));
    a = 0.32 * g * (1.0 + 0.8 * clamp(boost, 0.0, 1.5)); c = gc * a;
  } else {
    float y = (vP.y - yb) / max(1.0, uFz);
    vec3 band = mix(uUi * 0.85, uMid, 1.0 - abs(u - 0.5) * 2.0);
    band = mix(band, vec3(1.0, 0.94, 1.0), 0.75 * (1.0 - smoothstep(0.0, 0.25, abs(y - 0.5))));
    band += bc * 0.6;
    c = band; a = 1.0;
  }
  gl_FragColor = vec4(c, a);
}`;

/* ---------- Aufbau ---------- */
function buildAtlas() {
  const cw = 128, ch = 64, cv = document.createElement('canvas'); cv.width = cw * 4; cv.height = ch * 3;
  const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '800 44px Schibsted, system-ui';
  NAMES.forEach((n, i) => { const x = (i % 4) * cw, y = Math.floor(i / 4) * ch; g.fillText(n, x + cw / 2, y + 48); LW[i] = g.measureText(n).width / 44; });
  const t = new CanvasTexture(cv); t.minFilter = LinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = false; t.flipY = false;
  if (M.label) M.label.u.uAtlas.value = t;
  atlasReady = true;
}

function init(canvas) {
  try {
    R = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', premultipliedAlpha: true });
  } catch (e) { return false; }
  R.outputColorSpace = LinearSRGBColorSpace; R.toneMapping = NoToneMapping; R.autoClear = true;
  scene = new Scene(); labelScene = new Scene();
  cam = new OrthographicCamera(0, 1, 0, 1, -10, 10);
  const blendPre = (m) => { m.premultipliedAlpha = true; };

  /* Hintergrund als ein Rechteck über alles */
  const ub = { uPad: { value: 0 }, uRes: { value: new Vector2() }, uKeyTop: { value: 0 }, uKeyBot: { value: 0 }, uTime: { value: 0 }, uFx: { value: 1 },
    uBgTop: { value: [0, 0, 0] }, uBgBot: { value: [0, 0, 0] }, uUi: { value: [0, 0, 0] }, uBed0: { value: [0, 0, 0] }, uBed1: { value: [0, 0, 0] } };
  layer('bg', 1, [['aRect', 4]], VERT_RECT, FRAG_BG, ub, 0);
  M.bg.mesh.material.transparent = false;

  layer('grid', CAP.grid, [['aRect', 4], ['aA', 1]], VERT_GRID, FRAG_GRID2, { uPad: { value: 0 } }, 1);
  layer('note', CAP.note, [['aRect', 4], ['aCol', 3], ['aInfo', 4]], VERT_NOTE, FRAG_NOTE, { uPad: { value: GLOW }, uTime: { value: 0 }, uFx: { value: 1 }, uBloom: { value: 0 } }, 2);
  /* Schein der Noten: gleiche Puffer, eigener Werkstoff, unter den Noten */
  const gm = new ShaderMaterial({ vertexShader: VERT_NOTE, fragmentShader: FRAG_NOTE, uniforms: M.note.u, defines: { GLOW: 1 }, transparent: true, depthTest: false, depthWrite: false, side: DoubleSide, blending: AdditiveBlending });
  const glowMesh = new Mesh(M.note.g, gm); glowMesh.frustumCulled = false; glowMesh.renderOrder = 1.5; scene.add(glowMesh); M.noteGlow = { mesh: glowMesh };
  layer('label', CAP.label, [['aRect', 4], ['aUv', 4], ['aCol', 4]], VERT_LABEL, FRAG_LABEL, { uAtlas: { value: null } }, 3, labelScene);
  const uk = { uPad: { value: 0 }, uW0: { value: [0, 0, 0] }, uW1: { value: [0, 0, 0] }, uW2: { value: [0, 0, 0] }, uW3: { value: [0, 0, 0] }, uB0: { value: [0, 0, 0] }, uB1: { value: [0, 0, 0] }, uB2: { value: [0, 0, 0] } };
  layer('keyW', CAP.key, [['aRect', 4], ['aK', 4], ['aCol', 3]], VERT_KEY, FRAG_KEY, uk, 4);
  layer('shade', 1, [['aRect', 4]], VERT_RECT, FRAG_SHADE, { uPad: { value: 0 } }, 5);
  layer('keyB', CAP.key, [['aRect', 4], ['aK', 4], ['aCol', 3]], VERT_KEY, FRAG_KEY, uk, 6);
  const ul = { uPad: { value: 0 }, uTime: { value: 0 }, uFz: { value: 4 }, uGlowH: { value: 30 }, uFx: { value: 1 }, uUi: { value: [0, 0, 0] }, uMid: { value: [0, 0, 0] },
    uAct: { value: new Float32Array(64) }, uActCol: { value: new Float32Array(48) }, uActN: { value: 0 } };
  layer('line', 1, [['aRect', 4]], VERT_RECT, FRAG_LINE, ul, 7);
  ['grid', 'note', 'label', 'keyW', 'shade', 'keyB', 'line'].forEach((k) => blendPre(M[k].mesh.material));

  /* Beim Addieren wird hell nicht einfach abgeschnitten (sonst wird Orange gelb), sondern im Farbton gehalten.
     Leuchten nur aus Noten und Trefferlinie: erst diese allein weich zeichnen, dann zum ganzen Bild dazugeben.
     So strahlen die weißen Tasten nicht, und die Notennamen bleiben lesbar. */
  bloomComposer = new EffectComposer(R);
  bloomComposer.renderToScreen = false;
  bloomComposer.addPass(new RenderPass(scene, cam));
  bloom = new UnrealBloomPass(new Vector2(256, 256), 0.9, 0.45, 0.0);
  bloomComposer.addPass(bloom);
  composer = new EffectComposer(R);
  composer.addPass(new RenderPass(scene, cam));
  const mixPass = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, tBloom: { value: null }, uK: { value: 1.1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform sampler2D tDiffuse, tBloom; uniform float uK; varying vec2 vUv; void main(){ vec4 b = texture2D(tDiffuse, vUv); vec3 g = texture2D(tBloom, vUv).rgb; vec3 c = b.rgb + g * uK; float m = max(c.r, max(c.g, c.b)); if (m > 1.0) c = mix(c / m, vec3(1.0), clamp((m - 1.0) * 0.25, 0.0, 0.35)); gl_FragColor = vec4(c, 1.0); }'
  }, 'tDiffuse');
  mixPass.uniforms.tBloom.value = bloomComposer.renderTarget2.texture;
  M.mix = mixPass;
  composer.addPass(mixPass);
  /* Notennamen zuletzt, über dem Leuchten: so bleiben sie scharf und lesbar */
  const lp = new RenderPass(labelScene, cam); lp.clear = false; composer.addPass(lp);
  composer.addPass(new OutputPass());

  buildAtlas();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildAtlas);
  ok = true;
  return true;
}

/* ---------- Pro Bild: füllen ---------- */
function begin() { N.note = 0; N.key = 0; N.grid = 0; N.label = 0; NK.w = 0; NK.b = 0; }
const NK = { w: 0, b: 0 };
function grid(x, y, w, h, a) {
  if (N.grid >= CAP.grid) return;
  const i = N.grid++, A = M.grid.A, r = A.aRect.array; r[i * 4] = x; r[i * 4 + 1] = y; r[i * 4 + 2] = w; r[i * 4 + 3] = h; A.aA.array[i] = a;
}
function note(x, y, w, h, rgb, black, on, near, len) {
  if (N.note >= CAP.note) return;
  const i = N.note++, A = M.note.A, r = A.aRect.array, c = A.aCol.array, f = A.aInfo.array;
  r[i * 4] = x; r[i * 4 + 1] = y; r[i * 4 + 2] = w; r[i * 4 + 3] = h;
  c[i * 3] = rgb[0] / 255; c[i * 3 + 1] = rgb[1] / 255; c[i * 3 + 2] = rgb[2] / 255;
  f[i * 4] = black ? 1 : 0; f[i * 4 + 1] = on ? 1 : 0; f[i * 4 + 2] = near ? 1 : 0; f[i * 4 + 3] = len;
}
/* Notenname: Mitte x, Grundlinie y, Schriftgröße fs, Farbe rgb (0..255) und Deckkraft */
function label(idx, cx, base, fs, rgb, a) {
  if (N.label >= CAP.label || !atlasReady) return;
  const i = N.label++, A = M.label.A, s = fs / 44, w = 128 * s, h = 64 * s;
  const r = A.aRect.array, uv = A.aUv.array, c = A.aCol.array, j = i * 4;
  r[j] = cx - w / 2; r[j + 1] = base - 48 * s; r[j + 2] = w; r[j + 3] = h;
  uv[j] = (idx % 4) / 4; uv[j + 1] = Math.floor(idx / 4) / 3; uv[j + 2] = 0.25; uv[j + 3] = 1 / 3;
  c[j] = rgb[0] / 255; c[j + 1] = rgb[1] / 255; c[j + 2] = rgb[2] / 255; c[j + 3] = a;
}
function labelWidth(idx, fs) { return LW[idx] * fs; }
function key(x, y, w, h, black, pr, rgb) {
  const L = black ? M.keyB : M.keyW, k = black ? 'b' : 'w';
  if (NK[k] >= CAP.key) return;
  const i = NK[k]++;
  const r = L.A.aRect.array, kk = L.A.aK.array, c = L.A.aCol.array, j = i * 4;
  r[j] = x; r[j + 1] = y; r[j + 2] = w; r[j + 3] = h; kk[j] = black ? 1 : 0; kk[j + 1] = pr;
  c[i * 3] = rgb[0] / 255; c[i * 3 + 1] = rgb[1] / 255; c[i * 3 + 2] = rgb[2] / 255;
}
/* Farbe 0..255 in eine vorhandene Uniform schreiben, ohne neues Objekt */
const c3 = (o, c) => { o[0] = c[0] / 255; o[1] = c[1] / 255; o[2] = c[2] / 255; return o; };
function upd(L, n, names) { L.g.instanceCount = n; names.forEach((nm) => { const a = L.A[nm]; a.needsUpdate = true; a.clearUpdateRanges(); a.addUpdateRange(0, Math.max(1, n) * a.itemSize); }); }

/* P: W, H, pr (Pixeldichte), keyTop, keyBot, kw, fz, fx, time, bgTop, bgBot, ui, mid, bed0, bed1, white[4], black[3], act[] */
function end(P) {
  if (!ok) return;
  const pr = Math.min(P.pr, 2);
  if (P.W !== W || P.H !== H || pr !== PR) {
    W = P.W; H = P.H; PR = pr;
    R.setPixelRatio(PR); R.setSize(W, H, false); composer.setPixelRatio(PR); composer.setSize(W, H);
    bloomComposer.setPixelRatio(PR); bloomComposer.setSize(W, H); M.mix.uniforms.tBloom.value = bloomComposer.renderTarget2.texture;
    bloom.resolution.set(W * PR / 2, H * PR / 2);
    cam.left = 0; cam.right = W; cam.top = 0; cam.bottom = H; cam.updateProjectionMatrix();
  }
  const u = M.bg.u;
  setRect(M.bg, 0, 0, W, H);
  u.uRes.value.set(W, H); u.uKeyTop.value = P.keyTop; u.uKeyBot.value = P.keyBot; u.uTime.value = P.time; u.uFx.value = P.fx ? 1 : 0;
  c3(u.uBgTop.value, P.bgTop); c3(u.uBgBot.value, P.bgBot); c3(u.uUi.value, P.ui); c3(u.uBed0.value, P.bed0); c3(u.uBed1.value, P.bed1);
  upd(M.grid, N.grid, ['aRect', 'aA']);
  M.note.u.uTime.value = P.time; M.note.u.uFx.value = P.fx ? 1 : 0;
  upd(M.note, N.note, ['aRect', 'aCol', 'aInfo']);
  upd(M.label, N.label, ['aRect', 'aUv', 'aCol']);
  const uk = M.keyW.u;
  c3(uk.uW0.value, P.white[0]); c3(uk.uW1.value, P.white[1]); c3(uk.uW2.value, P.white[2]); c3(uk.uW3.value, P.white[3]);
  c3(uk.uB0.value, P.black[0]); c3(uk.uB1.value, P.black[1]); c3(uk.uB2.value, P.black[2]);
  upd(M.keyW, NK.w, ['aRect', 'aK', 'aCol']); upd(M.keyB, NK.b, ['aRect', 'aK', 'aCol']);
  setRect(M.shade, 0, P.keyTop, W, P.keyH * 0.16);
  const glowH = P.kw * 1.6, ul = M.line.u;
  setRect(M.line, 0, P.keyTop - P.fz - glowH, W, glowH + P.fz);
  ul.uTime.value = P.time; ul.uFz.value = P.fz; ul.uGlowH.value = glowH; ul.uFx.value = P.fx ? 1 : 0; c3(ul.uUi.value, P.ui); c3(ul.uMid.value, P.mid);
  const na = Math.min(16, P.actN || 0);
  const av = ul.uAct.value, ac = ul.uActCol.value;
  for (let j = 0; j < na; j++) { const a = P.act[j]; av[j * 4] = a[0]; av[j * 4 + 1] = a[1]; av[j * 4 + 2] = a[2]; ac[j * 3] = a[3][0] / 255; ac[j * 3 + 1] = a[3][1] / 255; ac[j * 3 + 2] = a[3][2] / 255; }
  ul.uActN.value = na;
  if (P.fx) {
    /* erster Durchgang: nur was leuchtet */
    const hide = [M.bg, M.grid, M.keyW, M.shade, M.keyB];
    hide.forEach((L) => { L.mesh.visible = false; });
    M.note.u.uBloom.value = 1;
    bloomComposer.render();
    hide.forEach((L) => { L.mesh.visible = true; });
    M.note.u.uBloom.value = 0;
    composer.render();
  } else { R.render(scene, cam); R.autoClear = false; R.render(labelScene, cam); R.autoClear = true; }
}

function setRect(L, x, y, w, h) { const r = L.A.aRect.array; r[0] = x; r[1] = y; r[2] = w; r[3] = h; upd(L, 1, ['aRect']); }
function lost() { return !R || R.getContext().isContextLost(); }

window.KTStage3D = { init, begin, grid, note, label, labelWidth, key, end, lost, names: NAMES };
