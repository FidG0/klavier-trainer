/* Neue Bühne: zeichnet Hintergrund-Szene, Raster, Glasnoten, Akkordbögen, Klaviatur, Trefferlinie, Energieschleier,
   Funken und (wenn eingeschaltet) die 3D-Hände mit dem Grafikchip (three.js).
   Die App liefert jedes Bild die fertigen Rechtecke in CSS-Pixeln, diese Datei legt sie in feste Puffer
   (keine neuen Objekte pro Bild) und zeichnet alles in wenigen Zeichenbefehlen.
   Gebaut mit: npx esbuild src/stage3d.js --bundle --minify --format=iife --outfile=ktstage3d.js */
import {
  WebGLRenderer, Scene, OrthographicCamera, InstancedBufferGeometry, InstancedBufferAttribute,
  BufferAttribute, Mesh, ShaderMaterial, DoubleSide, AdditiveBlending, CanvasTexture, Texture, LinearFilter, LinearMipmapLinearFilter, Vector2, Vector3, LinearSRGBColorSpace, NoToneMapping
} from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { Hands3D, COS, KZ } from './hands3d.js';
import { FRAG_NB, FRAG_NB_SCHEIN } from './noten22.js';

const CAP = { note: 1536, key: 96, grid: 160, label: 1600, arc: 64, veil: 16, spark: 600 };   /* Runde 59b (Koordinator nach Runde 59: Nachher dünner, die Obergrenze 300 verdrängte in Glut die Fächer): höchstens 600 Funken */   /* höchstens 300 Funken (Masterprompt 10.2) */
const GLOW = 30;                       /* Rand um jede Note für ihren Schein, in Pixeln */
const NAMES = ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'B', 'H'];
/* Schrift-Sammelbild: 12 Namen, dazu C0 bis C8 */
const ATLAS = NAMES.concat(['C0', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8']);
const SCENES = { klassik: 0, mondnacht: 1, glut: 2, teich: 3, kristall: 4 };
/* 13.12. Sternenhimmel je Thema: Sterne, Lichtteilchen, Nebelband, Sternfarbe. Glut hat Feuerhimmel: kaum Sterne, die Teilchen steigen als Glut */
const STARS = { klassik: [1.0, 0.9, 1.0, [0.72, 0.8, 1.0]], mondnacht: [0.55, 0.8, 0.0, [0.8, 0.86, 1.0]], glut: [0.12, 0.9, 0.0, [1.0, 0.8, 0.6]], teich: [0.35, 0.7, 0.0, [0.8, 1.0, 0.9]], kristall: [0.7, 0.85, 0.0, [0.86, 0.76, 1.0]] };
/* Runde 59 (Koordinator nach Prüfer 58: Glut im Lauf diesig, zwischen den Noten L 55 gegen Referenz Thema 3 35, Band 0 bis 40 pt satt-hell 18,2 gegen 11,5 %, 10 pt über der Linie 76 gegen 41; Standbilder passen; eigene Ebenenprüfung mit angehaltener Bildschleife im laufenden Spiel, 6 Zeitpunkte: ohne Leuchten (Bloom) Band L 73 auf 54, zwischen den Noten 47 auf 39, 10 pt 53 auf 34; ohne Funken 73 auf 59, aber ohne Leuchten und Funken nur 52, also kommt der Dunst fast ganz aus dem Leuchten der Funken und Noten; Flammen, Rauch, Staub, Säulen, Stern, Bogen und Tasten ändern zwischen den Noten höchstens 2): in Glut tragen die breiten Leuchtstufen (ab etwa einer Notenbreite seitlich) deutlich weniger, die engen bleiben, so klebt der Schein an Note und Funke */
const BF_STD = [1.0, 0.85, 0.5, 0.18, 0.06], BF_GLUT = [1.0, 0.75, 0.2, 0.04, 0.0];

let R = null, scene, labelScene, cam, composer, bloomComposer, bloom, ok = false, W = 1, H = 1, PR = 1, atlasReady = false, lastT = 0;
const M = {};                          /* Ebenen */
const N = { note: 0, key: 0, grid: 0, label: 0, labelS: 0, arc: 0, veil: 0, tail: 0 };
const LW = new Float32Array(ATLAS.length), LWS = new Float32Array(ATLAS.length);   /* LWS: Serifenschrift (lf15) */
let atlasSReady = false;
let hands = null;

/* ---------- gemeinsame Bausteine ---------- */
const NOISE = `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 hash2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
`;
const VERT_RECT = `
attribute vec4 aRect;  /* x, y, w, h in Pixeln */
uniform float uPad;
varying vec2 vP;       /* Position relativ zum Rechteck, in Pixeln */
varying vec2 vS;       /* Größe des Rechtecks */
varying vec2 vScr;     /* Bildschirm-Position */
void main(){
  vec2 q = position.xy;
  vec2 p = aRect.xy - uPad + q * (aRect.zw + 2.0 * uPad);
  vP = p - aRect.xy; vS = aRect.zw; vScr = p;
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
function layer(name, cap, attrs, vert, frag, uniforms, order, sc, extra) {
  const g = quad01(), A = {};
  attrs.forEach(([n, s]) => { A[n] = inst(g, n, s, cap); });
  g.instanceCount = 0;
  const m = new ShaderMaterial(Object.assign({ vertexShader: vert, fragmentShader: frag, uniforms, transparent: true, depthTest: false, depthWrite: false, side: DoubleSide }, extra || {}));
  m.premultipliedAlpha = true;
  const mesh = new Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = order;
  (sc || scene).add(mesh);
  M[name] = { mesh, g, A, u: uniforms };
}
const addv = (V, a, b) => V.replace('varying vec2 vS;', 'varying vec2 vS; ' + a).replace('vS = aRect.zw;', 'vS = aRect.zw; ' + b);

/* ---------- Hintergrund-Szenen (Teil 9 des Plans): alles aus Code, höchstens 40 % hell, langsam bewegt ---------- */
const FRAG_BG = `
uniform vec2 uRes; uniform float uKeyTop, uKeyBot, uTime, uFx, uSw, uScene, uEnergy, uFloor, uRefl, uKw, uC4;
uniform vec3 uBgTop, uBgBot, uUi, uSp, uBed0, uBed1, uL, uR;
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN; uniform vec2 uNb[16];
uniform sampler2D uArt; uniform float uArtMix, uArtA, uLR, uKi, uV2; uniform vec3 uBgV, uMoon; uniform float uPort;
varying vec2 vP; varying vec2 vS;
${NOISE}
float ridge(float x, float s, float h){ return h * (0.55 * fbm(vec2(x * s, s)) + 0.45 * abs(sin(x * s * 1.7 + s))); }
/* Kristall: langes Sechseck, gedreht, mit Facetten */
vec4 shard(vec2 p, vec2 c, float ang, float len, float wid){
  vec2 q = p - c; float s = sin(ang), co = cos(ang); q = vec2(co * q.x + s * q.y, -s * q.x + co * q.y);
  float t = q.y / len;                 /* 0 unten, 1 Spitze */
  float hw = wid * (t < 0.78 ? 1.0 : (1.0 - t) / 0.22);
  float d = max(abs(q.x) - hw, max(-q.y, q.y - len));
  float face = q.x < -hw * 0.25 ? 0.55 : (q.x > hw * 0.3 ? 0.25 : 1.0);
  if (t > 0.78) face *= 1.15;
  return vec4(d, face, t, q.x / max(1.0, wid));
}
float gMoon = 0.0; vec3 gMoonC = vec3(0.0);
/* leuchtende Kristallgruppe: Facetten, helle Kanten, Schein (für Kristall und Mondnacht) */
vec3 crystals(vec2 p, vec3 c, vec2 base, float sc, float seed, float bright, vec3 kc){
  for (int k = 0; k < 5; k++) {
    float fk = float(k), h = hash(vec2(fk, seed));
    float ang = -0.55 + 0.28 * fk + (h - 0.5) * 0.3, len = sc * (0.55 + 0.6 * h) * (k == 2 ? 1.4 : 1.0), wid = len * 0.2;
    vec4 s = shard(p, base + vec2((fk - 2.0) * sc * 0.16, 0.0), ang, len, wid);
    if (s.x < 0.0) {
      vec3 cc = mix(kc * 0.28, kc * 0.95, s.z) * (0.45 + 0.7 * s.y);
      cc += mix(kc, vec3(1.0), 0.35) * 0.8 * smoothstep(-2.0, 0.0, s.x);   /* helle Kante */
      cc += mix(kc, vec3(1.0), 0.3) * 0.6 * smoothstep(0.08, 0.0, abs(s.w)) * s.z;   /* leuchtende Ader in der Mitte */
      c = mix(c, cc * bright, 0.95);
    } else c += kc * 0.22 * bright * exp(-s.x / (sc * 0.12));
  }
  return c;
}
float sdSeg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
/* Kirschblütenzweig oben links (wie auf Bild 2): dunkler Ast, leuchtende Blüten, ein paar fallende Blätter */
vec3 blossom(vec2 p, vec3 c){
  vec2 A = vec2(-0.04, 0.02) * uRes.x, B = vec2(0.22, 0.12) * uRes.x, C = vec2(0.38, 0.1) * uRes.x, D = vec2(0.12, 0.2) * uRes.x, E = vec2(0.28, 0.02) * uRes.x;
  float br = min(min(sdSeg(p, A, B) - 3.5, sdSeg(p, B, C) - 2.0), min(sdSeg(p, mix(A, B, 0.4), D) - 2.0, sdSeg(p, mix(A, B, 0.7), E) - 1.6));
  if (br < 0.0) c = vec3(0.05, 0.03, 0.07);
  /* 6.5.0: größere, weiche Blüten (Prüfer: pixelig) */
  vec2 g = floor(p / 16.0); float h = hash(g + 31.0);
  if (br < 22.0 && h > 0.35) {
    vec2 o = 6.0 + hash2(g) * 4.0, q = p - g * 16.0 - o;   /* Blüte bleibt ganz in ihrer Zelle, sonst eckige Ränder */ float r = length(q), an = atan(q.y, q.x);
    float rr = r * (0.82 + 0.18 * cos(an * 5.0 + h * 6.0)), R0 = 3.4 + 1.2 * h;
    float pet = smoothstep(R0 + 1.2, R0 - 0.8, rr);
    vec3 pk = mix(vec3(0.93, 0.42, 0.86), vec3(1.0, 0.86, 0.96), smoothstep(R0 * 0.6, 0.0, r));
    c = mix(c, pk * 0.9, pet * 0.92);
    c += vec3(0.85, 0.3, 0.75) * 0.16 * exp(-r / (R0 * 1.6));
  }
  /* fallende Blütenblätter */
  vec2 fp = vec2(p.x - uTime * 9.0, p.y - uTime * 16.0); vec2 fg = floor(fp / 70.0); float fh = hash(fg + 77.0);
  if (fh > 0.82 && p.x < uRes.x * 0.55 && p.y < uKeyTop * 0.6) { vec2 o = hash2(fg) * 70.0; float d0 = length((fp - fg * 70.0 - o) * vec2(1.0, 1.8));
    c = mix(c, vec3(1.0, 0.6, 0.9) * 0.8, smoothstep(2.6, 1.4, d0)); }
  return c;
}
/* 6.5.0 Runde 5 (Video-Messlatte): gemaltes Bühnenbild je Thema, füllt die Bühne wie "cover"; im Querformat ein Streifen um den Horizont */
vec2 artUV(vec2 p){
  float sa = uRes.x / max(1.0, uKeyTop); vec2 uv;
  if (uPort > 0.5) { float bw = min(1.0, sa / 0.72), bh = min(1.0, 0.72 / sa); return vec2(0.5 + (p.x / max(1.0, uRes.x) - 0.5) * bw, ((uScene < 1.5) ? mix(1.0, 0.8, smoothstep(0.8, 1.5, sa)) : 1.0) - (1.0 - p.y / max(1.0, uKeyTop)) * bh); }   /* 21.12. art21: Hochkant-Bild 1080 x 1500, füllt die Bühne, unten fest an der Linie, nie über den Rand hinaus gelesen */
  if (sa > uArtA) { float bh = uArtA / sa, cy = clamp(0.62, bh * 0.5, 1.0 - bh * 0.5); uv = vec2(p.x / max(1.0, uRes.x), cy - bh * 0.5 + p.y / max(1.0, uKeyTop) * bh); }
  else { float bw = sa / uArtA; uv = vec2(0.5 - bw * 0.5 + p.x / max(1.0, uRes.x) * bw, p.y / max(1.0, uKeyTop)); }
  if (uLR > 0.5 && uScene > 0.5 && uScene < 1.5 && sa < 1.7) { float ih = uRes.x / uArtA, y0 = uKeyTop - ih * 0.84; if (uV2 > 0.5) y0 += max(0.0, uKeyTop * 0.17 + ih * 0.07 * uMoon.z - (y0 + uMoon.y * ih)); uv = vec2(p.x / max(1.0, uRes.x), (p.y - y0) / ih); }   /* Paket B 17.12. (Blindmessung: Mond angeschnitten): Bild so weit tiefer, dass der Mond ganz im Bild steht */   /* 14.12. Mondnacht mit Tiefe (Masterprompt, Referenz Thema 7: Mond unter der Handwahl, Berge in der Mitte, See bis an die Linie): Bild auf volle Breite, so tief gesetzt, dass Mond, Bergketten und See zwischen Bedienleiste und Linie liegen */
  if (uScene > 2.5 && uScene < 3.5) uv = vec2(0.5) + (uv - vec2(0.5)) * 0.8;   /* Runde 35 (Prüfer r41: Seerosen bei 13 und 83 % der Breite hinter den fallenden Noten, Referenz Thema 4 nur am Rand): Teich-Bild 1,25-fach, die Rosen rücken an die Ränder und werden dort angeschnitten wie im Referenzbild */
  /* Runde 10 (Prüfer r14, Video): Bühnenbild leicht unscharf wie mit Tiefenschärfe, damit die Deko nicht mit den Noten konkurriert */
  return uv;
}
/* Runde 42: Lage des gemalten Mondes im Bühnenbild Mondnacht (bg/mondnacht.webp 1000 x 900, Mitte 740/150, Radius 100 Bildpunkte), in Mondradien */
vec2 moonQ(vec2 p){ return (artUV(p) - uMoon.xy) * vec2(10.0, 9.0) / uMoon.z; }   /* 15.12.: Lage und Größe des gemalten Mondes je Bild (uMoon), Standard 0,74 / 0,1667 / 1 */
float moonR(vec2 p){ return length(moonQ(p)); }
vec3 artC(vec2 p){ vec2 uv = artUV(p); if (uPort > 0.5) return texture2D(uArt, uv).rgb * (uScene < 1.5 ? 0.6 : uScene < 2.5 ? 0.8 : 0.82); if (uScene > 3.5) uv.y = min(uv.y, mix(1.0, 0.935, 1.0 - smoothstep(0.07, 0.11, uv.x)));   /* Runde 49 (Prüfer r55: rosa Splitter etwa 10 x 10 pt am linken Rand auf der Linie; Ursache: im Bühnenbild bg/kristall.webp steht unten links die angeschnittene Spitze eines Kristalls, Bildbereich x 0 bis 5,4 %, y ab 95,7 %, und die Bildunterkante liegt auf der Trefferlinie): in Kristall wird unten links die dunkle Zeile darüber gelesen, auch für Glanzsterne und Bodenspiegel */
  float bias = (uScene > 0.5 && uScene < 1.5) || (uScene > 2.5 && uScene < 3.5) ? 1.0 : 0.7;
  bias *= 1.0 - 0.6 * uKi;   /* 15.12. neue gemalte Bühnenbilder (bg/<thema>_ki.webp): schärfer zeigen, sonst verschwimmen Berge, Ast und Splitter */
  if (uLR > 0.5 && uScene > 0.5 && uScene < 1.5 && length((uv - uMoon.xy) * vec2(10.0, 9.0) / uMoon.z) < 1.25) bias = 0.0;   /* 14.12.: der Mond scharf (Blindprüfer: fleckig), der Rest des Bildes bleibt weich */
  if (uv.y < 0.0 && uScene > 0.5 && uScene < 1.5) {   /* 22.12. Mondnacht hochkant: über dem Bildrand wiederholte sich die oberste Bildzeile als bunte senkrechte Streifen. Jetzt gespiegelt weiter und weich in den Nachthimmel */
    float up = -uv.y; return mix(texture2D(uArt, vec2(uv.x, up), bias).rgb, texture2D(uArt, vec2(0.45, 0.08), 5.0).rgb, smoothstep(0.0, mix(0.16, 0.012, smoothstep(0.42, 0.56, uv.x)), up)); }   /* rechts sofort, sonst stünde der Mond doppelt */
  return texture2D(uArt, uv, bias).rgb; }
/* Runde 20 (Prüfer r26, Referenz Thema 4: Seerosen leuchten von innen): Rosa im Bild erkennen und weich leuchten lassen */
float lotus(vec3 a){ return smoothstep(0.04, 0.16, min(a.r, a.b) - a.g * 0.85) * smoothstep(0.25, 0.5, a.r); }
/* was sich auf dem Bild bewegt: Glut steigt, Sterne funkeln, Blütenblätter fallen, Glühwürmchen, Ringwellen bei jedem Ton */
vec3 artLive(vec2 p, vec3 c){
  float v = p.y / max(1.0, uKeyTop), t = uTime;
  if (uScene > 1.5 && uScene < 2.5) {
    /* Runde 11 (Prüfer r16: Glut oben fast einfarbig; Referenzbild Thema 2: roter Rauch über die ganze Höhe): langsame Rauchschleier, an den Rändern dichter, unten frei für die Glut */
    if (uFx > 0.5 && uKi < 0.5) {   /* 15.12.: mit dem neuen gemalten Glut-Bild trägt das Bild den Rauch, die gerechneten Schwaden und das Abdunkeln der Ränder entfallen */
      vec2 sp = vec2(p.x * 0.0105, p.y * 0.0075 + t * 0.035);
      sp.x += 0.9 * noise(sp * 0.6 + vec2(t * 0.02, 3.3)) - t * 0.012;
      float sk = fbm(sp), sk2 = fbm(sp * 1.9 + vec2(5.2, -t * 0.05));
      float wisp = smoothstep(0.31, 0.56, sk) * (0.55 + 0.45 * smoothstep(0.3, 0.6, sk2));   /* Runde 40 (Prüfer r46: Rotanteil der Bühne 10,5 bis 11,5 %, Referenz Thema 3 17,7 %, Rauch an Rändern und oben): Schwaden breiter */   /* Runde 34 (Prüfer r40: rote Rauchpixel oben 9 bis 12 %, Referenz Thema 3 20 %): Schwaden dichter */   /* fbm streut nur um 0,47: enge Schwellen, sonst unsichtbar */
      float sr = smoothstep(0.07, 0.4, abs(p.x / max(1.0, uRes.x) - 0.5)), side = 0.2 + 0.8 * sr;   /* Runde 13 (Prüfer r18, Referenz Thema 3): Rauch an beiden Rändern, die Mitte bleibt frei */
      float band = smoothstep(0.0, 0.12, v) * (1.0 - smoothstep(0.5, 0.7, v));   /* Runde 12 (Prüfer r17: Bühne zu hell, Noten verschwinden vor der Linie): Rauch endet weit über der Linie */
      c *= 1.0 - 0.3 * band - 0.3 * (1.0 - sr) * smoothstep(0.05, 0.2, v) * (1.0 - smoothstep(0.75, 0.92, v));   /* Mitte dunkler (Referenz R 18 bis 26) */
      c *= 1.0 - 0.42 * sr * (1.0 - smoothstep(0.35, 0.6, v));   /* Runde 31 (Prüfer r37: oben links am Rand roter Schleier #43100B, Referenz Rand #220507): der Grund am Rand dunkler, die Rauchfahnen darüber bleiben */
      c += mix(vec3(0.46, 0.09, 0.05), vec3(0.7, 0.2, 0.07), smoothstep(0.6, 0.85, sk2)) * wisp * side * band * 1.0;   /* Runde 35 (Prüfer r41: rote Pixel in notenfreien Spalten oben 5,1 %, Randstreifen 9,7 %; Referenz Thema 3 11,6 und 15,5 %): Schwaden kräftiger */
      c += vec3(0.62, 0.13, 0.07) * smoothstep(0.44, 0.66, sk) * smoothstep(0.36, 0.64, sk2) * side * smoothstep(0.0, 0.1, v) * (1.0 - smoothstep(0.34, 0.55, v)) * 0.72;   /* Runde 26 (Prüfer r32: Glut oben ohne roten Rauch, oberes Drittel R p90 58 bis 64 gegen Referenz 78, p99 98 gegen 144): oben an den Rändern dichtere, hellere Rauchballen */   /* Runde 18 (Prüfer r24: Rauch am Rand als roter Fleck #5A150D, Referenz-Ränder #250507 und #1D0406): Rauch leiser */
    }
    vec2 ep = vec2(p.x, p.y + t * 34.0); vec2 ec = floor(ep / 24.0); float eh = hash(ec);
    if (eh > 0.85 && uFx > 0.5) { vec2 o = 4.0 + hash2(ec) * 16.0; o.x += sin(t * 1.3 + eh * 30.0) * 3.5;   /* Runde 13: mehr Glutpunkte, ganz in ihrer Zelle (sonst Kanten wie im Teich) */
      float dd = length((ep - ec * 24.0 - o) * vec2(1.0, 0.6)); c += mix(uL, vec3(1.0, 0.85, 0.45), 0.5) * 0.7 * smoothstep(1.8, 0.0, dd) * smoothstep(0.0, 0.6, v); }
  } else if (uScene > 0.5 && uScene < 1.5) {
    vec2 sc = floor(p / 9.0); float st = hash(sc + 4.0);
    if (st > 0.988 && v < 0.55) { vec2 o = (hash2(sc) - 0.5) * 5.0; float dd = length(fract(p / 9.0) * 9.0 - 4.5 - o);
      c += vec3(0.85, 0.85, 1.0) * 0.5 * max(0.0, sin(t * (1.0 + st * 3.0) + st * 40.0)) * smoothstep(1.4, 0.0, dd); }
    vec2 fp = vec2(p.x - t * 11.0, p.y - t * 18.0); vec2 fg = floor(fp / 64.0); float fh = hash(fg + 77.0);
    if (fh > 0.8 && uFx > 0.5) { vec2 o = hash2(fg) * 64.0; float d0 = length((fp - fg * 64.0 - o) * vec2(1.0, 1.8));
      c = mix(c, vec3(1.0, 0.68, 0.9) * 0.85, smoothstep(2.8, 1.4, d0) * 0.8); }
    /* Runde 33 (Prüfer r39: Mond grauweiß #E1E7F6 und flach, Streuung L 24; Referenz Thema 7 bläulich #A5BEF8 mit klaren Kratern, Streuung 42): Mond bläulich, Krater kräftiger */
    /* Runde 42 (Prüfer r48, eigener Zoom gegen Referenz Thema 7: die aus dem Bild umgefärbte Scheibe wirkte fleckig wie ein Tarnmuster, blass, ohne Hof; Referenz blaues Glas mit feinen Kratern, hellem Rand und weichem Lichthof): eigene Mondscheibe genau über dem gemalten Mond */
    { float mrr = moonR(p);
      if (uPort < 0.5 && mrr < 1.8) {
        vec2 mq = moonQ(p); float sph = sqrt(max(0.0, 1.0 - min(1.0, mrr * mrr)));
        float ma = fbm(mq * 1.7 + 2.0), fc = fbm(mq * 6.5 + 9.0), fc2 = noise(mq * 15.0 + 3.0);
        vec2 cq = mq * 5.5, ci = floor(cq); float chh = hash(ci + 11.0); vec2 co = fract(cq) - 0.5 - (hash2(ci) - 0.5) * 0.45; float cd = length(co) / (0.6 + 0.5 * hash(ci + 3.0));
        float cra = chh > 0.8 ? smoothstep(0.3, 0.18, cd) : 0.0, crr = chh > 0.8 ? exp(-pow((cd - 0.3) / 0.06, 2.0)) * (0.5 + 0.5 * smoothstep(-0.2, 0.2, co.y)) : 0.0;
        float al = dot(c, vec3(0.3, 0.59, 0.11));   /* die weichen Meere kommen aus dem gemalten Mond */
        float lum = clamp((al - 0.72) / 0.26, 0.0, 1.0) * 0.8 + 0.12 - 0.14 * smoothstep(0.4, 0.62, ma) + 0.24 * (fc - 0.5) + 0.16 * (fc2 - 0.5) - 0.08 * cra + 0.06 * crr;
        vec3 mcol = mix(vec3(0.2, 0.3, 0.74), vec3(0.84, 0.9, 0.95), clamp(lum, 0.0, 1.0));   /* unter der Helligkeitsgrenze bleiben, sonst wird die Scheibe flach */
        mcol += vec3(0.22, 0.27, 0.3) * pow(1.0 - sph, 4.0) + vec3(0.05, 0.06, 0.08) * sph;   /* der Rand leuchtet wie in der Referenz */
        float disc = smoothstep(1.0, 0.975, mrr), ho = max(0.0, mrr - 1.0);
        vec3 halo = vec3(0.42, 0.58, 1.0) * (0.3 * exp(-ho / 0.07) + 0.16 * exp(-ho / 0.32));
        c = mix(c * (1.0 - 0.35 * smoothstep(1.6, 1.0, mrr)) + halo, mcol, disc);
      } }
  } else if (uScene > 2.5 && uScene < 3.5) {
    vec2 fc = floor(p / 44.0); float fh = hash(fc + 3.0);
    if (fh > 0.86 && uFx > 0.5) { vec2 o = 13.0 + hash2(fc) * 18.0 + vec2(sin(t * 0.7 + fh * 20.0), cos(t * 0.5 + fh * 9.0)) * 4.5;   /* Runde 12 (Prüfer r17: Kästen im Teich): Licht bleibt in seiner Zelle und läuft dort auf null aus */
      float dd = length(p - fc * 44.0 - o); c += mix(uSp, vec3(0.9, 1.0, 0.7), 0.5) * (0.5 + 0.5 * sin(t * 2.0 + fh * 50.0)) * (0.9 * smoothstep(2.2, 0.0, dd) + 0.25 * exp(-dd / 6.0) * (1.0 - smoothstep(6.0, 12.0, dd))); }
    for (int j = 0; j < 16; j++) {
      if (j >= uActN) break;
      float age = uAct[j].w; if (age > 1.6) continue;
      vec2 q = vec2(p.x - uAct[j].x, (p.y - uKeyTop) * 2.6);
      float rr = age * uRes.x * 0.12; float ring = exp(-pow((length(q) - rr) / 3.0, 2.0)) * (1.0 - age / 1.6);
      c += uActCol[j] * 0.35 * ring * uFx;
    }
  } else {
    vec2 fc = floor(p / 22.0); float fh = hash(fc + 9.0);
    if (fh > 0.93) { vec2 o = 7.0 + hash2(fc) * 8.0; float dd = length(p - fc * 22.0 - o);   /* Runde 12: Strahlen (6 px) nicht an der Zellkante abschneiden */
      float tw = max(0.0, sin(t * (1.5 + fh * 2.0) + fh * 60.0)); vec2 q = abs(p - fc * 22.0 - o);
      c += mix(uSp, vec3(1.0), 0.6) * 0.7 * tw * (smoothstep(1.6, 0.0, dd) + 0.5 * smoothstep(0.7, 0.0, min(q.x, q.y)) * smoothstep(6.0, 0.0, max(q.x, q.y))); }
  }
  /* Runde 7 (Vorbildvideo): weiche Lichtkugeln wie unscharfe Lichter hinter der Szene, langsam treibend, in den Hand- und Themenfarben */
  if (uFx > 0.5) {
    for (int L = 0; L < 2; L++) {
      float cs = L == 0 ? 96.0 : 61.0; vec2 bp = vec2(p.x + t * (L == 0 ? 2.5 : -4.0), p.y - t * (L == 0 ? 3.0 : 5.5)); vec2 bc = floor(bp / cs); float bh = hash(bc + float(L) * 31.0);
      if (bh > (L == 0 ? 0.55 : 0.68)) {   /* Runde 8 (Prüfer r12): Lichtkugeln halb so groß und seltener */
        vec2 o = (0.25 + 0.5 * hash2(bc + 5.0)) * cs; float rad = cs * (L == 0 ? 0.08 + 0.07 * bh : 0.05 + 0.04 * bh), dd = length(bp - bc * cs - o);
        float disc = exp(-dd * dd / (rad * rad) * 2.4), rim = 0.0;   /* Runde 9 (Prüfer r13: hartkantig wie Staub auf der Linse): weich auslaufend */
        vec3 bcol = bh > 0.8 ? uSp : (hash(bc + 11.0) > 0.5 ? uL : uR);
        float tw = 0.75 + 0.25 * sin(t * 0.6 + bh * 40.0);
        c += mix(bcol, vec3(1.0, 0.82, 0.6), 0.3) * (disc + rim) * (L == 0 ? 0.2 : 0.15) * tw * smoothstep(0.05, 0.35, v);
      }
    }
    if (uScene > 1.5 && uScene < 2.5) c += vec3(0.15, 0.055, 0.035) * (1.0 - smoothstep(0.0, 0.6, v)) * 0.55;   /* Glut: warmer Nebel oben statt Schwarz (Prüfer r11: #0B0304) */
  }
  return c;
}
vec3 scene(vec2 p){
  float v = p.y / max(1.0, uKeyTop), x = p.x / max(1.0, uRes.x), asp = uRes.x / max(1.0, uKeyTop);
  vec3 c = mix(uBgTop, uBgBot, v);
  float t = uTime;
  float artK = (uScene > 1.5 && uScene < 2.5) ? 0.85 * (1.0 - 0.78 * smoothstep(0.5, 0.92, v)) * mix(0.7, 1.0, smoothstep(0.22, 0.45, v)) : 1.0;   /* Runde 42 (Prüfer r48: Glut oberes Drittel L 15,4, Referenz Thema 3 10,8): oben ein knappes Drittel dunkler */   /* Runde 20 (Prüfer r26 und eigene Messung: 10 bis 50 pt über der Linie R 85 bis 120, Referenz Thema 3 R 67 bei 8 pt, 41 bei 20 pt, 37 bei 27 pt): Bild an der Linie noch dunkler */   /* Runde 12 (Referenz Thema 3 und Collage: zwischen den Noten fast dunkel bis an die Linie, R 35 bis 43; das Bild hatte dort R 162) */   /* Runde 10: Abdunklung von Mondnacht und Teich wieder raus (Prüfer r15: Mond und Seerosen zu blass) */   /* Runde 8 (Prüfer r12): Glut-Bergkamm oben nicht heller als das Licht über der Linie */
  if (uPort > 0.5) artK = 1.0; else
  if (uKi > 0.5 && uScene > 1.5 && uScene < 2.5) artK *= 1.7;   /* 15.12. neues Glut-Bild ist sehr dunkel gemalt: der Rauch soll sichtbar bleiben */
  if (uPort < 0.5 && uV2 > 0.5 && uScene > 1.5 && uScene < 2.5) artK *= mix(1.0, 2.2, smoothstep(0.5, 0.92, v));   /* Paket B 17.12. (Blindmessung PR 62: Glut leer, nur dunkler Rauch): untere Bühne nicht mehr fast schwarz */
  if (uArtMix > 0.995) {
    c = artLive(p, artC(p) * artK);
    if (uV2 > 0.5 && uScene > 1.5 && uScene < 2.5) { c += vec3(0.62, 0.13, 0.04) * pow(smoothstep(0.5, 1.0, v), 1.6) * 0.32 * (0.85 + 0.15 * sin(t * 0.8 + x * 7.0));   /* Bodenlicht: rote Glut steigt von der Linie auf wie in Referenz Thema 3 */
      vec2 eq = vec2(p.x + 6.0 * sin(p.y * 0.03 + t), p.y + t * 26.0) / 11.0, eid = floor(eq), ef = fract(eq) - 0.5; float eh = hash(eid);
      c += vec3(1.0, 0.42, 0.1) * step(0.94, eh) * smoothstep(0.2, 0.0, length(ef)) * smoothstep(0.2, 0.85, v) * (0.5 + 0.5 * sin(t * 5.0 + eh * 60.0)) * 0.9; }   /* aufsteigende Glutfunken */
  } else if (uScene < 0.5) {
    float r = length(p - vec2(uRes.x * 0.5, uKeyTop)) / (max(uRes.x, uKeyTop) * 0.75);
    c += uUi * 0.12 * clamp(1.0 - r, 0.0, 1.0);
  } else if (uScene < 1.5) {
    /* Mondnacht: Sterne, Mond aus Punkten, Berge, See mit Spiegelung */
    c = mix(vec3(0.085, 0.05, 0.22), vec3(0.17, 0.1, 0.38), smoothstep(0.0, 0.75, v));   /* 6.5.0 Spezifikation: violetter Himmel #1D114C bis #2F1B6B */
    vec2 sc = floor(p / 7.0); float st = hash(sc);
    if (st > 0.985 && v < 0.62) { vec2 o = (hash2(sc) - 0.5) * 4.0; float dd = length(fract(p / 7.0) * 7.0 - 3.5 - o);
      c += vec3(0.85, 0.85, 1.0) * (0.35 + 0.35 * sin(t * (1.0 + st * 3.0) + st * 40.0)) * smoothstep(1.3, 0.0, dd); }
    vec2 mc = vec2(uRes.x * 0.84, uKeyTop * 0.11); float mr = min(uRes.x * 0.13, uKeyTop * 0.1), md = length(p - mc);   /* Mond oben am Rand, nicht hinter den Noten (Masterprompt 12, Bild 2) */
    /* Mond: leuchtende Scheibe mit weichen Kratern, Lichthof, Wolkenschleier davor */
    c += mix(uSp, vec3(0.8, 0.85, 1.0), 0.5) * (0.16 * exp(-max(0.0, md - mr) / (mr * 0.6)) + 0.06 * exp(-max(0.0, md - mr) / (mr * 2.5)));
    if (md < mr) {
      vec2 q = (p - mc) / mr; float sph = sqrt(max(0.0, 1.0 - dot(q, q)));
      float cr = fbm(q * 2.6 + 4.0), cr2 = fbm(q * 7.0 + 1.3);
      float lum = 0.62 + 0.25 * sph - 0.22 * smoothstep(0.45, 0.7, cr) - 0.08 * cr2;
      vec3 mcol = mix(vec3(0.78, 0.80, 0.95), vec3(1.0, 0.98, 1.0), sph) * lum;
      gMoon = smoothstep(mr, mr - 1.5, md); gMoonC = mcol * 1.15;
    }
    float cl = fbm(vec2(p.x / uRes.x * 3.0 - t * 0.02, p.y / uKeyTop * 6.0));
    c = mix(c, c * 0.7 + vec3(0.06, 0.05, 0.12), smoothstep(0.55, 0.75, cl) * smoothstep(0.45, 0.15, v) * 0.6);
    float hz = 0.66;
    float m1 = hz - 0.05 - ridge(x * asp, 1.3, 0.11), m2 = hz - ridge(x * asp + 4.0, 2.4, 0.06);
    if (v > m1 && v < hz) c = mix(c, vec3(0.06, 0.05, 0.13) + uSp * 0.03 * smoothstep(m1 + 0.02, m1, v), 0.92);
    if (v > m2 && v < hz) c = mix(c, vec3(0.035, 0.03, 0.08), 0.95);
    if (v > hz) {
      float w = (v - hz) / (1.0 - hz);
      c = mix(vec3(0.05, 0.045, 0.12), vec3(0.08, 0.06, 0.17), w);
      float sh = noise(vec2(p.x * 0.05, p.y * 0.4 - t * 0.6)) * noise(vec2(p.x * 0.11 + t * 0.2, p.y * 0.9));
      float col0 = exp(-pow((p.x - mc.x) / (mr * 0.9), 2.0));
      c += mix(uSp, vec3(1.0), 0.2) * 0.30 * col0 * smoothstep(0.25, 0.6, sh) * (1.0 - w * 0.6);
      c += uL * 0.10 * exp(-pow((x - 0.12) / 0.08, 2.0)) * smoothstep(0.3, 0.7, sh) + uR * 0.10 * exp(-pow((x - 0.9) / 0.07, 2.0)) * smoothstep(0.3, 0.7, sh);
    }
    c = blossom(p, c);
    /* 6.5.0 Runde 3: keine Kristalle in der Mondnacht (gehören zum Thema Kristall, Spezifikation: Himmel, Kirschblüten, Berge, See) */
    for (int s = 0; s < 2; s++) {
      float dx = s == 0 ? x : 1.0 - x;
      float band = exp(-pow((dx - 0.05 - 0.05 * noise(vec2(v * 3.0 - t * 0.1, float(s) * 5.0))) / 0.06, 2.0)) * smoothstep(0.1, 0.8, v);
      c += uUi * band * 0.08 * uFx;
    }
  } else if (uScene < 2.5) {
    /* Glut: Rauch steigt, Glutstücke fliegen, Horizont glüht */
    /* 6.5.0 nach Referenz: warmes Rotbraun, links oranges, rechts pinkes Licht, Rauch steigt, zur Linie hin heller */
    /* 6.5.0 Runde 3: oben fast schwarz-rotbraun (Referenz #261413 links, #160915 rechts), Licht nur nahe der Linie */
    c = mix(mix(vec3(0.075, 0.038, 0.036), vec3(0.05, 0.022, 0.05), x), vec3(0.1, 0.042, 0.048), v * v);
    c += mix(uL, vec3(1.0, 0.6, 0.3), 0.3) * 0.13 * pow(1.0 - x, 2.2) * (0.1 + 0.9 * v * v);
    c += uR * 0.06 * pow(x, 2.2) * (0.1 + 0.9 * v * v);
    float sm = fbm(vec2(x * asp * 2.2, v * 2.0 + t * 0.12)) * fbm(vec2(x * asp * 1.1 - t * 0.03, v * 3.0 + t * 0.2));
    c += mix(mix(uL, uR, x), vec3(1.0, 0.7, 0.5), 0.2) * 0.06 * smoothstep(0.15, 0.55, sm) * smoothstep(0.2, 0.95, v);
    c += mix(uL, uR, smoothstep(0.3, 0.7, x)) * 0.12 * exp(-(1.0 - v) * 7.0);
    vec2 ep = vec2(p.x, p.y + t * 38.0); vec2 ec = floor(ep / 22.0); float eh = hash(ec);
    if (eh > 0.93 && uFx > 0.5) { vec2 o = hash2(ec) * 22.0; o.x += sin(t * 1.3 + eh * 30.0) * 6.0;
      float dd = length(ep - ec * 22.0 - o); c += mix(uL, vec3(1.0, 0.9, 0.5), 0.5) * 0.55 * smoothstep(2.0, 0.0, dd) * smoothstep(0.0, 0.5, v); }
  } else if (uScene < 3.5) {
    /* Teich: dunkles Wasser, Blätter, Lichtfunken, Ringe */
    c = mix(vec3(0.02, 0.05, 0.06), vec3(0.04, 0.11, 0.11), v);
    float wv = noise(vec2(p.x * 0.012 + t * 0.05, p.y * 0.03 - t * 0.08));
    c += uSp * 0.05 * smoothstep(0.55, 0.8, wv);
    for (int k = 0; k < 6; k++) {
      float fk = float(k); vec2 lc = vec2(uRes.x * (fk < 3.0 ? 0.08 + fk * 0.06 : 0.78 + (fk - 3.0) * 0.08), uKeyTop * (0.25 + 0.2 * fk - (fk < 3.0 ? 0.0 : 0.55)));
      lc += vec2(sin(t * 0.2 + fk) * 4.0, cos(t * 0.17 + fk) * 3.0);
      float lr = uRes.x * (0.07 + 0.02 * hash(vec2(fk, 1.0)));
      vec2 q = (p - lc) / vec2(lr, lr * 0.55); float ld = length(q);
      float notch = abs(atan(q.y, q.x) - 0.6 - fk) < 0.18 ? 1.0 : 0.0;
      if (ld < 1.0 && notch < 0.5) {
        float an = atan(q.y, q.x), vein = smoothstep(0.06, 0.0, abs(fract(an * 2.2 + fk) - 0.5) * ld) * 0.25;
        vec3 leaf = mix(vec3(0.03, 0.10, 0.08), vec3(0.06, 0.20, 0.14), 1.0 - ld) + uSp * 0.05 * vein;
        leaf += uSp * 0.14 * smoothstep(0.86, 1.0, ld);                 /* heller Rand, vom Wasser beleuchtet */
        c = mix(c, leaf, 0.9 * smoothstep(1.0, 0.96, ld));
      }
      if (k == 1 || k == 4) {
        /* Seerose: Blütenblätter um eine helle Mitte */
        vec2 fp = p - lc - vec2(lr * 0.3, -lr * 0.25); float fr = length(fp), fa = atan(fp.y, fp.x);
        float pr0 = fr / (lr * 0.3), shape = 0.72 + 0.28 * pow(abs(cos(fa * 2.5 + fk)), 0.6);
        float pet = smoothstep(1.0, 0.85, pr0 / shape);
        vec3 pc = mix(mix(uL, vec3(1.0, 0.62, 0.82), 0.45) * 0.32, vec3(0.42, 0.36, 0.40), smoothstep(0.7, 0.0, pr0));
        c = mix(c, pc, pet * 0.9);
        c += mix(uL, vec3(1.0, 0.7, 0.85), 0.4) * 0.12 * exp(-fr / (lr * 0.35));
      }
    }
    vec2 fc = floor(p / 40.0); float fh = hash(fc + 3.0);
    if (fh > 0.9 && uFx > 0.5) { vec2 o = hash2(fc) * 40.0 + vec2(sin(t * 0.7 + fh * 20.0), cos(t * 0.5 + fh * 9.0)) * 8.0;
      c += mix(uSp, vec3(1.0), 0.4) * 0.6 * (0.5 + 0.5 * sin(t * 2.0 + fh * 50.0)) * smoothstep(3.0, 0.0, length(p - fc * 40.0 - o)); }
    for (int j = 0; j < 16; j++) {
      if (j >= uActN) break;
      float age = uAct[j].w; if (age > 1.6) continue;
      vec2 q = vec2(p.x - uAct[j].x, (p.y - uKeyTop) * 2.6);
      float rr = age * uRes.x * 0.12; float ring = exp(-pow((length(q) - rr) / 3.0, 2.0)) * (1.0 - age / 1.6);
      c += uActCol[j] * 0.35 * ring * uFx;
    }
  } else {
    /* Kristall: Kristallgruppen an den Seiten, funkelnde Splitter */
    c = mix(vec3(0.025, 0.02, 0.07), vec3(0.07, 0.04, 0.16), v);
    c += uSp * 0.07 * fbm(vec2(x * asp * 1.5, v * 2.0 + t * 0.03));
    /* 6.5.0: Kristalle an den Rändern, nicht mitten in der Notenbahn (Prüfer: flache Splitter in der Bühne) */
    c = crystals(p, c, vec2(-uRes.x * 0.04, uKeyTop * 0.62), uRes.x * 0.22, 11.0, 0.8, uSp);
    c = crystals(p, c, vec2(uRes.x * 1.04, uKeyTop * 0.55), uRes.x * 0.2, 5.0, 0.8, uSp);
    c = crystals(p, c, vec2(uRes.x * 0.5, -uKeyTop * 0.02), uRes.x * 0.12, 2.0, 0.7, uSp);
    for (int k = 0; k < 0; k++) {
      float fk = float(k), side = k < 4 ? 0.0 : (k < 8 ? 1.0 : 0.5);
      vec2 base = side < 0.25 ? vec2(-0.02 * uRes.x, uKeyTop * (0.38 + 0.07 * fk)) : (side > 0.75 ? vec2(uRes.x * 1.02, uKeyTop * (0.3 + 0.08 * (fk - 4.0))) : vec2(uRes.x * 0.5, -0.02 * uKeyTop));
      float ang = side < 0.25 ? -1.15 + 0.32 * fk : (side > 0.75 ? 1.15 - 0.32 * (fk - 4.0) : 3.14159);
      float len = uRes.x * (0.16 + 0.07 * hash(vec2(fk, 2.0))), wid = len * 0.16;
      vec4 s = shard(p, base, ang, len, wid);
      if (s.x < 0.0) {
        vec3 cc = mix(uSp * 0.30, mix(uSp, vec3(1.0), 0.4) * 0.45, s.z) * s.y;
        cc += mix(uSp, vec3(1.0), 0.5) * 0.25 * smoothstep(-2.5, 0.0, s.x);
        c = mix(c, cc, 0.9);
      } else c += uSp * 0.12 * exp(-s.x / 14.0);
    }
    vec2 fc = floor(p / 52.0); float fh = hash(fc + 9.0);   /* Runde 53 (Prüfer 53: Video 62 %, „die App zerfasert in Kleinteile“; eigene Zählung kleiner heller Einzelflecken über der Linie): statt vieler 1,6 pt kleiner Sternpunkte wenige große, weiche Lichtpunkte in der Tiefe */
    if (fh > 0.8) { vec2 o = (0.2 + 0.6 * hash2(fc)) * 52.0; float dd = length(p - fc * 52.0 - o), rb = 3.5 + 3.0 * fract(fh * 17.0);
      float tw = 0.6 + 0.4 * sin(t * (0.4 + fh * 0.5) + fh * 60.0); c += mix(uSp, vec3(1.0), 0.35) * 0.16 * tw * exp(-dd * dd / (rb * rb)); }
  }
  if (uArtMix > 0.005 && uArtMix <= 0.995) c = mix(c, artLive(p, artC(p) * artK), uArtMix);   /* Bild blendet weich ein */
  /* Runde 15 (Prüfer r20: Mond flach, Helligkeit 170 bis 196; Referenz Thema 6: hell mit Lichthof): die Mondscheibe des Bildes wird nicht mit abgedunkelt */
  float moonK = (uPort < 0.5 && uScene > 0.5 && uScene < 1.5) ? max(smoothstep(1.0, 0.97, moonR(p)), 0.6 * smoothstep(1.5, 1.0, moonR(p))) * uArtMix : 0.0;   /* Runde 42: Scheibe und Hof nach der Lage, nicht nach der Helligkeit, sonst dunkelten die blauen Meere fleckig ab */ vec3 moonC = c;
  /* Licht über der Trefferlinie: lebt mit der Musik (laut heller, Pausen ruhiger) */
  { bool gl = uScene > 1.5 && uScene < 2.5; c += uUi * (0.06 + 0.10 * uEnergy) * (gl ? 0.8 : 1.0) * exp(-(1.0 - v) * (gl ? 40.0 : 9.0)); }   /* Runde 22 (Prüfer r28: 8 pt über der Linie R 53, Referenz 67 bis 85; 20 pt im Ziel): Saum direkt an der Linie heller, oben gleich */   /* Runde 20: in Glut nur noch ein schmaler Saum (vorher etwa 50 pt hoch, brauner Dunst über die ganze Breite) */
  /* die Szene bleibt dunkel (höchstens 40 %), nur der Mond darf heller sein */
  float dkA = (uScene > 1.5 && uScene < 2.5) ? 0.8 : (uScene > 0.5 && uScene < 1.5 ? 0.7 : 0.42);   /* Mondnacht: Himmel und Berge sichtbar (Spezifikation) */   /* Glut ist auf dem Referenzbild oben kaum dunkler */
  dkA = mix(dkA, uScene > 3.5 ? 0.72 : (uScene > 2.5 ? 0.6 : 0.8), uArtMix);   /* Runde 24 (Prüfer r30; eigene Messung im gleichen Ausschnitt über der Linie: Kristall Median 29,8 gegen Referenz Thema 5 33,2): Kristall oben etwas heller */   /* Runde 16 (Prüfer r21: Teich #222636 statt #151520, Kristall #221744 statt #191732): beide Bühnen oben dunkler */   /* gemaltes Bild: oben nur leicht dunkler (Runde 6: etwas heller, Referenz Bühnenmitte etwa 27 von 255) */
  /* Runde 51 (Prüfer 50: Teich-Wasser im mittleren Bühnendrittel L 17 bis 21, Referenz Thema 4 29): dort etwa zwei Fünftel heller, oben und an der Linie wie bisher */
  c *= (dkA + (1.0 - dkA) * exp(-(1.0 - v) * 3.5)) * ((uScene > 2.5 && uScene < 3.5) ? mix(1.0, (0.74 + 0.16 * smoothstep(0.1, 0.35, dot(c, vec3(0.3, 0.59, 0.11)))) * (1.0 + 0.42 * smoothstep(0.4, 0.54, v) * (1.0 - smoothstep(0.74, 0.88, v))), uArtMix) : 1.0) * ((uScene > 0.5 && uScene < 1.5) ? mix(1.0, 0.76, uArtMix) : 1.0);   /* Runde 20 (eigene Messung: Mondnacht-Grund Helligkeit 43, Referenz Thema 6 und 7: 29 bis 35): Mondnacht ein Viertel dunkler (Runde 24, Prüfer r30, eigene Messung: Teich obere Viertel 62 gegen Referenz Thema 4 68: helle Blätter und Wasserflächen im Teich etwas heller, der dunkle Grund bleibt), der Mond bleibt */   /* Runde 17 (Prüfer r23, Referenz Thema 4: Teich unten #1A1927 statt #2B333E, oben #12121C statt #1C2031): ganze Teichbühne gut ein Drittel dunkler */   /* RESONANCE: oben dunkel wie auf den Bildern, Licht sammelt sich an der Linie */
  float lim = mix(0.5, 0.82, uArtMix);   /* der Mond darf auf dem Bild hell bleiben */
  c = mix(c, moonC * 1.06, moonK); lim = mix(lim, 0.96, moonK);
  float mx = max(c.r, max(c.g, c.b)); if (mx > lim) c *= lim / mx;   /* begrenzen, ohne die Farbe auszubleichen */
  /* Runde 21 (Prüfer r27, Referenz Thema 4: Seerosen #D3A1C3 mit Spitzen 234, App #A8A2B0 mit 180, grau und ohne Hof): Seerosen erst nach dem Abdunkeln und über der Grenze, satt rosa mit hellem Kern und 6 bis 10 pt Schein */
  if (uScene > 2.5 && uScene < 3.5 && uArtMix > 0.005) { vec3 a0 = artC(p), ab = texture2D(uArt, artUV(p), 4.5).rgb; float lk = lotus(a0), lb = lotus(ab), pul = 0.88 + 0.12 * sin(uTime * 0.9 + p.x * 0.01), lm = max(a0.r, max(a0.g, a0.b));
    c = mix(c, min(a0 * vec3(1.0, 0.72, 0.84) * (0.86 + 0.12 * pul), vec3(0.94)), lk * 0.85 * uArtMix);   /* Runde 22 (Prüfer r28: Seerosen jetzt flache Bonbon-Silhouetten #F19FE3 ohne Blattzeichnung, Referenz #99679A schattiert): Farbe aus dem Bild selbst, nur rosa getönt, die Blätter bleiben gezeichnet */
    c += vec3(0.5, 0.15, 0.36) * lb * lb * 0.3 * uArtMix * pul; }
  /* Runde 23 (Prüfer r29, Referenz Thema 7: Mondnacht zu karg, im Bild glitzert der See unter dem Mond, Dunst liegt über dem Wasser; Teich ohne Glanzlichter, Wasser und Blätter matt): Mondbahn und Dunst, im Teich Glitzern und stille Ringe abseits der Linie */
  if (uPort < 0.5 && uFx > 0.5 && uArtMix > 0.005 && uScene > 0.5 && uScene < 1.5) { vec2 uv = artUV(p); float lk = smoothstep(0.64, 0.7, uv.y) * (1.0 - smoothstep(0.92, 0.99, uv.y)), hw = 0.035 + 0.06 * clamp((uv.y - 0.66) / 0.3, 0.0, 1.0), cx = exp(-pow((uv.x - uMoon.x - 0.005) / hw, 2.0));
    vec2 gp = vec2(uv.x * 150.0, uv.y * 110.0), gi = floor(gp), gf = fract(gp) - 0.5; float gh = hash(gi + 17.0); float gl = smoothstep(0.34, 0.05, length((gf - (vec2(hash(gi + 3.0), hash(gi + 9.0)) - 0.5) * 0.4) * vec2(1.0, 1.5))) * step(0.9, gh) * pow(max(0.0, sin(t * (1.0 + gh * 2.2) + gh * 70.0)), 2.0) * 1.6;   /* Runde 53 (Prüfer 53: „die App zerfasert in Kleinteile“): halb so viele Funkel in der Mondbahn, die Säule bleibt */   /* Runde 30 (Prüfer r35: Mondbahn aus waagerechten Strichreihen, wirkt gerastert; Referenz Thema 7: senkrechte schimmernde Lichtsäule mit feinen Funkeln): kleine runde Funkel statt Striche, dazu eine weiche senkrechte Säule mit Schlieren */   /* Runde 26 (Prüfer r32: Mondbahn aus harten waagerechten Strichen wirkt unruhig): kürzere, weichere Glanzpunkte, ruhiger */
    c += vec3(0.78, 0.84, 1.0) * lk * uArtMix * (0.5 * gl * cx + 0.12 * cx * (0.7 + 0.3 * noise(vec2(uv.x * 34.0, uv.y * 6.0 - t * 0.2))));
    float hz = smoothstep(0.58, 0.66, uv.y) * (1.0 - smoothstep(0.7, 0.8, uv.y)) * smoothstep(0.45, 0.7, fbm(vec2(uv.x * 4.0 - t * 0.025, uv.y * 14.0)));
    c += vec3(0.1, 0.1, 0.19) * hz * uArtMix; }
  if (uFx > 0.5 && uArtMix > 0.005 && uScene > 2.5 && uScene < 3.5) {
    vec2 wc = floor(vec2(p.x / 26.0, p.y / 9.0)); float wh = hash(wc + 41.0);
    if (wh > 0.9 && v > 0.18 && v < 0.9) { vec2 o = vec2(6.0 + hash(wc + 3.0) * 14.0, 4.5); vec2 q = p - vec2(wc.x * 26.0, wc.y * 9.0) - o;
      float tw = max(0.0, sin(t * (1.1 + wh * 2.0) + wh * 80.0)); c += mix(uSp, vec3(1.0), 0.55) * 0.45 * tw * uArtMix * smoothstep(1.2, 0.0, abs(q.y)) * smoothstep(5.0, 1.0, abs(q.x)); }
    vec2 rc = floor(p / 120.0); float rh = hash(rc + 57.0), ph = fract(t / 4.5 + rh * 7.0);
    if (rh > 0.55 && v > 0.15 && v < 0.85) { vec2 o = (0.3 + 0.4 * hash2(rc + 9.0)) * 120.0; vec2 q = p - rc * 120.0 - o; q.y *= 2.6;
      float rr = 6.0 + ph * 34.0; c += mix(uSp, vec3(0.8, 1.0, 0.9), 0.4) * 0.16 * (1.0 - ph) * exp(-pow((length(q) - rr) / 1.6, 2.0)) * uArtMix; }
  }
  /* Runde 22 (Prüfer r27: Lichtpunkte im Bühnenbild Kristall 0,2 % gegen Referenz Thema 5 1,2 %, Teich 0,8 % gegen 1,5 %): Glanzsterne auf den hellen Kristallen des Bildes und mehr Glühwürmchen über dem Wasser, erst nach dem Abdunkeln */
  if (uFx > 0.5 && uArtMix > 0.005 && uScene > 2.5) {
    bool kr = uScene > 3.5; float cs = kr ? 18.0 : 30.0; vec2 gc = floor(p / cs); float gh = hash(gc + (kr ? 21.0 : 13.0));
    if (gh > (kr ? 0.8 : 0.9)) {   /* Runde 53 (Prüfer 53: „die App zerfasert in Kleinteile“): halb so viele Glanzsterne und Glühwürmchen */
      vec2 o = (0.3 + 0.4 * hash2(gc + 2.0)) * cs + (kr ? vec2(0.0) : vec2(sin(t * 0.6 + gh * 30.0), cos(t * 0.45 + gh * 11.0)) * 3.0);
      vec2 q = p - gc * cs - o; float dd = length(q), tw = max(0.0, sin(t * (0.8 + gh * 1.7) + gh * 70.0));
      if (kr) { vec3 a1 = artC(gc * cs + o); float on2 = smoothstep(0.36, 0.6, max(a1.r, max(a1.g, a1.b))); vec2 aq = abs(q);
        c += mix(uSp, vec3(1.0), 0.7) * 0.9 * tw * on2 * uArtMix * (smoothstep(1.5, 0.0, dd) + 0.5 * smoothstep(0.7, 0.0, min(aq.x, aq.y)) * smoothstep(5.0, 0.0, max(aq.x, aq.y))); }
      else c += mix(vec3(0.75, 1.0, 0.6), uSp, 0.3) * (0.35 + 0.65 * tw) * uArtMix * (0.5 * exp(-dd * dd / 7.0) + 0.3 * exp(-dd / 4.5) * (1.0 - smoothstep(5.0, 8.0, dd))) * smoothstep(0.08, 0.2, v) * (1.0 - smoothstep(0.86, 0.95, v));
    }
  }
  if (uScene > 1.5 && uScene < 2.5) c *= 1.0 - 0.48 * (1.0 - smoothstep(128.0, 215.0, p.y));   /* Runde 32 (Prüfer r38: Glut obere 50 pt der Bühne L 16,9, Referenz Thema 3 9,4): oberste 80 pt etwa halb so hell */
  /* Runde 31 (eigener Vergleich mit Referenz Thema 3 bis 7 nach Prüfer r36 „Bühnen ohne feine Details“): feine Lichtsäulen, dünne senkrechte Lichtstriche mit weichem Hof und unterschiedlicher Länge sinken langsam hinter den Noten (keine Regentropfen: an beiden Enden weich), einzelne in der Handfarbe, in Mondnacht und Kristall deutlich, in Glut und Teich leise */
  if (uFx > 0.5) {
    float rk = uScene < 0.5 ? 0.05 : (uScene < 1.5 ? 0.2 : (uScene < 2.5 ? 0.12 : (uScene < 3.5 ? 0.11 : 0.28)));   /* Runde 55 (Ruhe): feine Lichtsäulen in Mondnacht 0,2 statt 0,3 und Teich 0,11 statt 0,16 */
    vec3 rc0 = (uScene > 1.5 && uScene < 2.5) ? vec3(1.0, 0.42, 0.18) : mix(uSp, vec3(0.62, 0.45, 1.0), 0.65), rs = vec3(0.0);
    float cw = max(7.0, (uKw > 1.0 ? uKw : uRes.x / 26.0) * 0.5);
    for (int k = 0; k < 2; k++) {
      float fk = float(k), off = fk * cw * 0.5, ci = floor((p.x + off) / cw), h = hash(vec2(ci, 31.0 + fk * 7.0));
      if (h > 0.55) {
        float xc = (ci + 0.5 + (hash(vec2(ci, 5.0 + fk)) - 0.5) * 0.5) * cw - off, dx = abs(p.x - xc);
        float L = 70.0 + 170.0 * hash(vec2(ci, 9.0 + fk)), sp = 12.0 + 22.0 * hash(vec2(ci, 13.0 + fk)), per = uKeyTop + L + 80.0 + 260.0 * hash(vec2(ci, 17.0 + fk)), hc = hash(vec2(ci, 29.0 + fk));
        float dy = mod(t * sp + h * 997.0, per) - p.y;
        float a = smoothstep(0.0, L * 0.25, dy) * (1.0 - smoothstep(L * 0.45, L, dy)) * (0.55 + 0.45 * hash(vec2(ci, 23.0 + fk)));
        vec3 bc = hc > 0.72 ? mix(xc < uRes.x * 0.5 ? uL : uR, rc0, 0.35) : rc0;
        rs += bc * a * (exp(-dx * dx / 0.5) * 0.7 + 0.42 * exp(-dx * dx / 7.0));
      }
    }
    c += rs * rk * smoothstep(0.04, 0.22, v) * (1.0 - smoothstep(0.88, 1.0, v));
  }
  /* Runde 50 (Prüfer r55 und Runde 49: Mondnacht 120 bis 40 pt über der Linie satt-hell etwa 9 bis 18 % gegen Referenz Thema 7 30 %; in Thema 6 und 7 steigen über den Notengruppen weiche, gebogene Lichtschwaden in Notenfarbe auf, außen ins Violett): je klingender Taste Schwaden, die neben der Note ansetzen, nach außen schwingen und oben verwehen; an den Außenseiten einer Notengruppe zwei Stränge, zur Nachbarnote hin nur ein leiser; im Bühnenbild hinter den Noten, erst ab etwa 12 pt über der Linie, damit Anschlagstern und wartende Noten unberührt bleiben */
  if (uPort < 0.5 && uSw > 0.5 && uScene > 0.5 && uScene < 1.5) { float hh = uKeyTop - p.y;   /* Runde 50: Schwaden nur auf höchster Effektstufe (sinkt von selbst, wenn das Handy unter 50 Bildern pro Sekunde bleibt) */
    if (hh > 8.0 && hh < 175.0) { float W = 0.0, Hz = 0.0; vec3 C = vec3(0.0);
      for (int j = 0; j < 16; j++) { if (j >= uActN) break;
        if (abs(p.x - uAct[j].x) > 40.0 + hh * 0.8) continue;   /* Runde 50: weit entfernte Noten überspringen, spart Rechenzeit */
        float z = clamp(uAct[j].z * 1.45, 0.0, 1.0), kwj = uAct[j].y / 1.2, sd = fract(uAct[j].x * 0.0137);
        float env = smoothstep(10.0, 38.0, hh) * (1.0 - smoothstep(85.0, 170.0, hh));
        for (int k = 0; k < 2; k++) { float sg = k == 0 ? -1.0 : 1.0, nbF = k == 0 ? uNb[j].x : uNb[j].y;   /* Paket B 12.12. (Leistung): ob auf dieser Seite ein Nachbarton liegt, rechnet jetzt einmal je Bild die App (uNb), nicht mehr jeder Bildpunkt in einer Schleife über alle Töne; gleiche Regel wie hier vorher: */   /* Runde 51: Abstand 130 statt 80 pt, sonst kreuzten sich die Schwaden zweier Noten rund 100 pt auseinander zum Netz; zur Nachbarnote hin nur ein leiser Schwaden, sonst kreuzen sie sich zum Gitter */
          for (int m = 0; m < 2; m++) { float fm = float(m); if (m == 1 && nbF > 0.5) break; float ph = sd * 6.2832 + sg * 1.9 + fm * 2.4;
            float xc = uAct[j].x + sg * (kwj * 0.42 + fm * (5.0 + hh * 0.05) + hh * (0.16 + 0.08 * sin(ph)) + hh * hh * 0.0012) + 5.0 * sin(hh * 0.045 - t * 0.7 + ph) + 2.5 * sin(hh * 0.11 + t * 1.1 + ph * 2.0);
            float wd = 2.3 + hh * 0.03 - 0.6 * fm, tw = 0.5 + 0.5 * sin(hh * 0.06 - t * 1.2 + ph * 3.0), dq = (p.x - xc) / wd;
            float r = exp(-dq * dq) * (0.35 + 0.65 * tw) * env * z * (nbF > 0.5 ? 0.3 : 1.0 - 0.35 * fm), hz = exp(-dq * dq * 0.12) * env * z * (nbF > 0.5 ? 0.3 : 1.0);
            vec3 cc = mix(mix(uActCol[j], vec3(0.7, 0.56, 0.24), 0.7 * smoothstep(0.15, 0.45, uActCol[j].r - uActCol[j].b)), vec3(0.42, 0.5, 1.0), smoothstep(12.0, 42.0, hh) * (0.85 + 0.15 * fm));   /* Runde 51 (Prüfer 50: Mondnacht links 10/20 pt Zeilenmedian 123 bis 179 / 79 bis 164, Referenz Thema 6 und 7 101 bis 125 / 67 bis 97, lachsrosa Schleier über der linken Bühnenhälfte): Schwaden nur am Fuß in Notenfarbe, ab etwa 15 pt kühles Violettblau, dünner und durchscheinender */
            W += r; Hz += hz; C += cc * (r + 0.15 * hz); } } }
      if (W + Hz > 0.001) { vec3 sc = C / max(0.001, W + 0.15 * Hz); c = mix(c, min(sc * 1.05, vec3(1.0)), clamp(W * 0.55, 0.0, 0.48)) + vec3(0.5, 0.56, 1.0) * clamp(Hz, 0.0, 1.0) * 0.04; } } }   /* Runde 55 (Ruhe, eigene Sichtprüfung: in Mondnacht machen die Schwaden die meiste Unruhe): Schwaden gut ein Fünftel durchscheinender (0,55 und höchstens 0,48 statt 0,7 und 0,6), Farbe bleibt */
  /* Runde 51 (Prüfer 50: unteres Bühnendrittel Median L Mondnacht 34 bis 52 gegen Referenz Thema 6 und 7 59 bis 64, Kristall 24 bis 36 gegen Thema 5 41; satt-helle Pixel 120 bis 40 pt Mondnacht 12,2 gegen 22 bis 30 %, Kristall 12,8 gegen 19,2 %): ruhige, gebogene, durchscheinende Lichtbänder etwa 20 bis 100 pt über der Linie, über klingenden Tasten kräftiger; kein Gitter, nur drei weiche Bögen über die ganze Breite */
  if ((uScene > 0.5 && uScene < 1.5) || uScene > 3.5) { float hh = uKeyTop - p.y;
    if (hh > 1.5 && hh < 150.0) { bool mn = uScene < 1.5; float act = 0.0, wm = 0.0;
      for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dx = (p.x - uAct[j].x) / 75.0, zj = clamp(uAct[j].z * 1.45, 0.0, 1.0); act += exp(-dx * dx) * zj; wm += exp(-dx * dx * 2.25) * zj * smoothstep(0.15, 0.45, uActCol[j].r - uActCol[j].b); }
      act = clamp(act, 0.0, 1.0); wm = clamp(wm, 0.0, 1.0); float B = 0.0;
      if (mn) c += vec3(0.18, 0.32, 1.0) * (uLR > 0.5 ? 0.36 : 0.68) * smoothstep(1.5, 6.0, hh) * exp(-max(0.0, hh - 6.0) / 45.0) * (1.0 - smoothstep(42.0, 64.0, hh)) * (0.72 + 0.28 * sin(p.x * 0.017 + t * 0.25 + 1.3 * sin(p.x * 0.0061 - t * 0.11))) * (0.6 + 0.4 * act) * (1.0 - wm);   /* Runde 52 (Prüfer 51: Mondnacht satt-hell 3 bis 40 pt 26,8 gegen Referenz Thema 6 und 7 42,5 bis 43,5 %; eigene Messung nach Höhen: bei 10 bis 40 pt 6 bis 29 gegen 28 bis 52 %, vor allem in der Mitte und rechts): sattes, tiefes Blaulavendel dicht über der Linie bis etwa 40 pt, hell im Blaukanal, aber dunkel im Gesamtwert; über orangen Noten fast aus, dort bleibt der goldene Hof */
      for (int k = 0; k < 3; k++) { if (!mn) break; float fk = float(k);   /* Runde 57: die Wellenbänder gibt es nur noch in Mondnacht */
        float yc = 36.0 + fk * 24.0 + (8.0 + 3.0 * fk) * sin(p.x * (0.0105 + fk * 0.0035) + t * (0.16 + 0.05 * fk) + fk * 2.1) + 4.0 * sin(p.x * 0.026 - t * 0.23 + fk * 4.0);
        float dq = (hh - yc) / ((4.5 + 2.0 * fk) * (mn ? 0.9 : 0.8));
        B += exp(-dq * dq) * (0.5 + 0.5 * sin(p.x * (0.009 - fk * 0.002) + t * 0.27 + fk * 1.7)) * (1.0 - 0.22 * fk); }
      float env = smoothstep(4.0, 26.0, hh) * (1.0 - smoothstep(70.0, 140.0, hh));
      vec3 vc = mn ? vec3(0.4, 0.5, 1.0) : vec3(0.62, 0.3, 1.0);
      if (mn) c += vc * (B * (uLR > 0.5 ? 0.36 : 0.62) * (0.12 + 0.88 * act) + env * 0.02 * (0.5 + 0.5 * act));   /* Runde 55 (Koordinator, Prüfer r61 Ruhe: Bühne durch Wellenbänder unruhiger als das Video mit wenigen klaren Lichtern): Mondnacht-Bänder fern klingender Töne auf 12 % statt 30 %, über den Tönen wie bisher */
      else { float ak = 0.0; vec3 kc = vec3(0.0);   /* Runde 55 (Prüfer r61 A6: violette Wellenbänder 36 bis 100 pt über die ganze Breite, auch fern klingender Töne; Ref 5 hat Licht nur an Noten und Linie; Vorschlag Bogen nur über klingenden Tönen, dazwischen weich auslaufen; satt-hell 120 bis 40 pt soll nicht unter etwa 12 % fallen): die Bögen nur noch über klingenden Tönen (Glocke etwa 40 pt), zwischen nahen Tönen laufen sie als Bogen von Ton zu Ton weiter, fern davon aus; dazu über jedem klingenden Ton eine weiche senkrechte Lichtsäule in Notenfarbe mit Violett, 8 bis etwa 130 pt hoch */
        for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dxj = p.x - uAct[j].x, zj = clamp(uAct[j].z * 1.45, 0.0, 1.0), cw = 6.0 + hh * 0.035; ak += exp(-dxj * dxj / 2500.0) * zj; kc += mix(uActCol[j], vec3(0.62, 0.3, 1.0), 0.35) * exp(-dxj * dxj / (cw * cw)) * zj * (0.8 + 0.2 * sin(hh * 0.07 - t * 1.6 + uAct[j].x)); }
        ak = clamp(ak, 0.0, 1.0); float cv = smoothstep(8.0, 30.0, hh) * (1.0 - smoothstep(40.0, 125.0, hh));   /* Runde 58 (Koordinator nach Prüfer 57 A4: Kristall satt-hell 120 bis 40 pt 20,0 gegen Referenz Thema 5 12,4 %, 0 bis 40 pt 25,3 gegen 14,4 %; die Säulen dürfen bleiben, nur schmaler oder leiser zur Höhe hin): Säule schmaler (Breite 6 + 0,035 je pt Höhe statt 7 + 0,06) und ab etwa 40 pt über der Linie nach oben auslaufend, Stärke 1,0 auf 0,85 */
        c += kc * cv * 0.85 * uFx; } } }   /* Runde 57 (Koordinator nach Prüfer 56 A1: violette Querbänder laufen 35 bis 65 pt über der Linie quer durchs Bild, in kristall_5 von 40 bis 340 pt, gut 50 pt über die äußeren klingenden Töne hinaus; satt-hell 120 bis 40 pt 20,2 gegen Referenz Thema 5 12,4 %; Ziel kein waagrechtes Band außerhalb etwa 20 pt um klingende Töne, Licht nur als senkrechte weiche Säulen): die Wellenbänder und ihr satter Kern sind in Kristall ganz weg, es bleibt nur die weiche Lichtsäule über jedem klingenden Ton, dafür etwas kräftiger (0,75 auf 1,0), damit 120 bis 40 pt satt-hell nahe der Referenz bleibt */   /* Runde 55: Säule etwa 14 bis 30 pt breit, damit sie neben der gehaltenen Note als Lichthof sichtbar ist, Bogenglocke 50 pt */   /* Runde 54 (Prüfer r60 A6: Kristall 120 bis 40 pt satt-hell 7,8 gegen Referenz Thema 5 12,3 %, Vorschlag violette Bänder satter): der satte Bogenkern auch zwischen den Tönen (ein Drittel), über klingenden Tönen wie bisher; die Bögen liegen 36 bis etwa 100 pt über der Linie, die obere Bühne bleibt unverändert */   /* Runde 53 (Prüfer r59: Kristall-Mitte flach, 120 bis 40 pt satt-hell 7,5 gegen Referenz Thema 5 12,3 %; Ebenenprüfung: die violetten Bögen erreichen nie Helligkeit 200): über klingenden Tönen werden die Bögen im Kern satt hell violett, zwischen den Tönen bleibt es wie bisher; Kosten: eine Multiplikation je Bildpunkt, ab Effektstufe 2 */
  /* Runde 52 (Prüfer r58 Video: es fehlt warme Tiefe statt dunkler Fläche; Video Bühnenmittel L 68 bis 96, Referenzbilder im selben Ausschnitt nur 26 bis 74, also nur so weit, wie die Referenz trägt): im unteren Bühnendrittel über der Linie unscharfe Lichtflecken wie fernes Licht hinter den Noten, links in der Farbe der linken Hand, rechts der rechten, einzelne in der Sonderfarbe; eine Ebene großer, weicher Flecken (keine Kleinteile), treibt langsam, über klingenden Tasten etwas heller.
     Kosten: ab Effektstufe 2, nur im Streifen über der Linie (unteres gutes Drittel der Bühne), je Bildpunkt eine Zellen-Abfrage und eine Schleife über die klingenden Töne; der weiche Dunst (fbm, vier Rauschstufen) nur auf Stufe 3 */
  if (uFx > 0.5) { float hh = uKeyTop - p.y, zt = uKeyTop * 0.36;
    if (hh > 3.0 && hh < zt) {
      float env = smoothstep(3.0, 16.0, hh) * (1.0 - smoothstep(zt * 0.5, zt, hh)), act = 0.0, xs = smoothstep(0.32, 0.68, x);
      for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dx = (p.x - uAct[j].x) / 60.0; act += exp(-dx * dx) * clamp(uAct[j].z, 0.0, 1.0); }
      act = clamp(act, 0.0, 1.0);
      bool glB = uScene > 1.5 && uScene < 2.5, mnB = uScene > 0.5 && uScene < 1.5, thB = uScene > 2.5 && uScene < 3.5;
      vec3 hand = mix(uL, uR, xs), bk = vec3(0.0);
      for (int k = 0; k < 1; k++) { float fk = float(k), cs = 46.0, rmax = 15.0;   /* Runde 52 (Prüfer r58: Unruhe durch viele Kleinteile): nur eine große, weiche Ebene, keine kleinen Punkte */
        vec2 q0 = vec2(p.x + t * (k == 0 ? 1.6 : 3.0) + fk * 13.0, hh + fk * 9.0 - t * (k == 0 ? 0.8 : 1.5)), ci = floor(q0 / cs); float h = hash(ci + 71.0 + fk * 19.0);
        if (h > (k == 0 ? 0.42 : 0.55)) { float r = rmax * (0.55 + 0.45 * hash(ci + 5.0 + fk)); vec2 o = vec2(r + 1.0) + hash2(ci + 3.0 + fk) * (cs - 2.0 * r - 2.0); float dd = length(q0 - ci * cs - o);
          float disc = thB ? smoothstep(r * 1.15, r * 0.15, dd) * 0.95 : smoothstep(r, r - (k == 0 ? 5.5 : 2.6), dd) * (0.72 + 0.28 * smoothstep(r * 0.4, r * 0.92, dd));   /* Rand etwas heller, wie unscharfes Licht */   /* Runde 55 (Ruhe): im Teich ganz weiche Lichtflecken ohne Rand, etwa gleich viel Licht, aber keine scharf umrissenen Scheiben */
          float hc = hash(ci + 13.0 + fk), tw = 0.72 + 0.28 * sin(t * (0.5 + hc) + h * 40.0);
          vec3 bc = hc < 0.72 ? hand : uSp; if (glB) bc = mix(bc, vec3(1.0, 0.55, 0.2), 0.45);   /* Glut: warmes Orange statt Rosa */
          bk += bc * disc * tw * (k == 0 ? 0.17 : 0.27);
          } }
      float gB = glB ? 0.55 : (mnB ? 0.0 : (thB ? 2.0 : 0.3));   /* Stärke je Thema nach Referenz im selben Ausschnitt (unteres Drittel Median Thema 3/4/5/6-7: 22/34/41/60-64); Mondnacht ohne, dort lag der Median schon über der Referenz (71 bis 79 gegen 60 bis 64) und Bänder und Schwaden tragen die Tiefe; Kristall leise, sonst nahm das Mischlicht den satten violetten Bändern 40 bis 120 pt über der Linie die Sättigung (satt-hell 9,4 auf 6 bis 7 %) */
      float lm0 = max(c.r, max(c.g, c.b)), dkB = glB ? 0.35 : 0.0;   /* Glut: der flache dunkle Grund im unteren Drittel war heller als die Referenz (Median 28 gegen Thema 3 22), dort wird er etwas tiefer, damit die Lichtflecken Tiefe geben, ohne das Bühnenmittel zu heben */
      c *= 1.0 - dkB * env * (1.0 - smoothstep(0.12, 0.35, lm0));   /* nach dem hellsten Kanal, damit satte violette Bänder (hell im Blau, dunkel im Mittel) nicht mit abgedunkelt werden */
      c += bk * gB * env * (0.6 + 0.6 * act);
      if (uSw > 0.5) { float hz = fbm(vec2(p.x * 0.011 - t * 0.035, hh * 0.03 + t * 0.012)), e2 = smoothstep(2.0, 14.0, hh) * (1.0 - smoothstep(zt * 0.35, zt * 0.9, hh));
        vec3 hzc = glB ? vec3(0.62, 0.2, 0.08) : mix(hand, uSp, 0.3) * 0.55;
        c += hzc * smoothstep(0.38, 0.78, hz) * e2 * 0.09 * (0.5 + 0.7 * act) * (thB ? 0.8 : gB); } } }   /* Teich: der Dunst hob den Median im unteren Drittel über die Referenz (39 gegen Thema 4 34), dort tragen die Lichtflecken die Tiefe */
  if (uPort < 0.5 && uLR > 0.5 && uScene > 0.5 && uScene < 1.5 && uArtMix > 0.005) {   /* 14.12. Mondnacht mit Tiefe (Referenz Thema 7): Dunst über den fernen Bergen, mondhelle Uferlinie, das Licht klingender Noten spiegelt sich im See; dafür sind die blauen Bänder über der Linie gut halb so stark (oben), damit der See sichtbar bleibt */
    vec2 uvL = artUV(p); float dh = uvL.y - 0.675;
    float mtn = smoothstep(0.36, 0.5, uvL.y) * (1.0 - smoothstep(0.62, 0.69, uvL.y));
    c = mix(c, vec3(0.17, 0.21, 0.44), mtn * 0.2 * uArtMix);
    if (mtn > 0.01) { float l0 = dot(artC(p), vec3(0.3, 0.59, 0.11)), l1 = dot(artC(p - vec2(0.0, 2.5)), vec3(0.3, 0.59, 0.11));
      c += vec3(0.55, 0.65, 1.0) * clamp((l0 - l1) * 9.0, 0.0, 1.0) * mtn * 0.5 * uArtMix; }   /* mondhelle Kante auf den Bergkämmen (Referenz Thema 7) */
    if (abs(dh) < 0.015) c += vec3(0.5, 0.6, 1.0) * exp(-dh * dh / 0.00002) * 0.22 * (0.65 + 0.35 * noise(vec2(p.x * 0.08, t * 0.5))) * uArtMix;   /* Rauschen nur im schmalen Streifen um die Uferlinie (Leistung) */
    if (dh > 0.0 && uFx > 0.5) { vec3 rl = vec3(0.0);
      for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dx = (p.x - uAct[j].x) / (uAct[j].y * 0.5 + 3.0), z = clamp(uAct[j].z * 1.45, 0.0, 1.0);
        rl += uActCol[j] * exp(-dx * dx) * z * (0.5 + 0.5 * sin(p.y * 0.8 + t * 2.6 + uAct[j].x)); }
      c += rl * smoothstep(0.0, 0.025, dh) * 0.24 * uArtMix;
      float mx = (uvL.x - uMoon.x) / (0.035 + dh * 0.25);   /* Mondbahn auf dem See: nach vorn breiter, in waagerechten Glitzerstreifen */
      if (abs(mx) < 3.0) c += vec3(0.72, 0.8, 1.0) * exp(-mx * mx) * (0.45 + 0.55 * smoothstep(0.35, 0.8, noise(vec2(uvL.x * 60.0, uvL.y * 260.0 - t * 0.9)))) * smoothstep(0.0, 0.01, dh) * 0.3 * uArtMix; } }
  /* 14.12. Varianten zum Bühnenbild (Blindprüfer: roter Rauch in Glut, mehr Bergebenen in Mondnacht, leuchtende Kristalle in Kristall; Referenz Thema 3, 5, 7). Probe: Einstellungen bgvG, bgvM, bgvK (0 aus = Stand davor, 1 = Variante A, 2 = Variante B), Standard aus, bis Marvin wählt */
  if (uBgV.x > 0.5 && uScene > 1.5 && uScene < 2.5 && uFx > 0.5) { float vS = p.y / max(1.0, uKeyTop), xs = p.x / max(1.0, uRes.x), ed = smoothstep(0.1, 0.38, abs(xs - 0.5));
    if (ed > 0.001 && vS > 0.04 && vS < 0.97) { bool gB = uBgV.x > 1.5;
      vec2 q = vec2(p.x * 0.0085, p.y * 0.006 + t * 0.045); q += 0.75 * vec2(fbm(q * 1.2 + vec2(t * 0.03, 1.7)), fbm(q * 1.2 + vec2(4.1, -t * 0.04)));   /* verwirbelter Rauch: quellende Ballen statt Schleier */
      float d = fbm(q * 1.7), lt = smoothstep(0.5, 0.72, fbm(q * 3.3 + 2.0));
      float dn = smoothstep(gB ? 0.27 : 0.33, gB ? 0.52 : 0.58, d) * ed * smoothstep(0.04, 0.22, vS) * (1.0 - smoothstep(0.8, 0.97, vS));
      vec3 sc = gB ? mix(vec3(0.24, 0.02, 0.02), vec3(0.62, 0.08, 0.04), lt * (0.5 + 0.4 * vS)) * (0.75 + 0.5 * smoothstep(0.45, 0.7, d)) : mix(vec3(0.34, 0.035, 0.03), vec3(0.95, 0.2, 0.07), lt * (0.5 + 0.4 * vS)) * (0.75 + 0.5 * smoothstep(0.45, 0.7, d));   /* B (Prüfer 15.12.: Rauch doppelt zu stark und zu orange): dunkelrot */
      c = mix(c, max(c, sc), dn * (gB ? 0.5 * exp(-pow((vS - 0.5) / 0.26, 2.0)) : 0.55));   /* B: halb so stark, nur seitlich auf halber Höhe */
      if (gB) { float rd = 1.0 - abs(2.0 * fbm(q * 2.3 + vec2(1.3, t * 0.02)) - 1.0), fil = pow(rd, 16.0) * smoothstep(0.22, 0.5, d) * ed * smoothstep(0.04, 0.2, vS) * (1.0 - smoothstep(0.8, 0.95, vS));   /* scharfe, leuchtende Rauchfäden (Blindprüfer Runde 1: Rauch wie unscharfer Fleck) */
        c += vec3(0.7, 0.08, 0.03) * fil * (0.1 + 0.1 * lt) * exp(-pow((vS - 0.5) / 0.26, 2.0));   /* Runde 3 (Prüfer: Adern wie Marmor): Fäden leiser */
        c *= 1.0 - 0.45 * (1.0 - smoothstep(0.08, 0.28, abs(xs - 0.5))) * smoothstep(0.06, 0.2, vS) * (1.0 - smoothstep(0.82, 0.95, vS)); }   /* Mitte tiefschwarz wie im Vorbild */
      c += vec3(1.0, 0.3, 0.06) * dn * lt * smoothstep(0.45, 0.95, vS) * (gB ? 0.3 : 0.14); } }   /* unten von der Glut angestrahlt */
  if (uBgV.y > 0.5 && uScene > 0.5 && uScene < 1.5 && uArtMix > 0.005) { vec2 uvM = artUV(p); float sh = 0.675;
    if (uvM.y > 0.4 && uvM.y < 0.99) { bool mB = uBgV.y > 1.5; float my = uvM.y < sh ? uvM.y : sh - (uvM.y - sh) * 1.15 + (noise(vec2(p.x * 0.05, p.y * 0.4 - t * 1.2)) - 0.5) * 0.004;   /* im See gespiegelt, leicht gewellt */
      float sd = abs(uvM.x - 0.5) * 2.0;
      float yF = 0.595 - ridge(uvM.x + 3.0, 5.0, 0.1) - 0.04 * sd;   /* ferne Kette, im Dunst */
      float yN = sh - 0.012 - 0.19 * pow(sd, 2.6) - ridge(uvM.x, 13.0, 0.035) * (0.3 + sd);   /* nahe Hügel, an den Rändern hoch, in der Mitte nur Ufer */
      float mF = smoothstep(yF, yF + 0.003, my) * step(my, sh), mN = smoothstep(yN, yN + 0.002, my) * step(my, sh), rf = uvM.y > sh ? 0.55 * exp(-(uvM.y - sh) / 0.07) : 1.0;
      c = mix(c, mix(vec3(0.13, 0.15, 0.36), vec3(0.24, 0.27, 0.55), smoothstep(yF, sh, my)), mF * 0.62 * rf * uArtMix);
      c += vec3(0.55, 0.65, 1.0) * exp(-max(0.0, my - yF) / 0.004) * mF * 0.4 * rf * uArtMix;   /* Mondlicht auf dem Kamm */
      c = mix(c, vec3(0.045, 0.05, 0.12) * (0.7 + 0.8 * fbm(vec2(uvM.x * 40.0, my * 70.0))) + vec3(0.1, 0.12, 0.3) * smoothstep(yN + 0.05, yN, my), mN * 0.9 * rf * uArtMix);   /* Hügel mit Fels und Mondlicht oben, nicht flach schwarz */
      c += vec3(0.5, 0.6, 1.0) * exp(-max(0.0, my - yN) / 0.003) * mN * 0.5 * rf * smoothstep(0.1, 0.5, sd) * uArtMix;
      if (mB) { vec3 kg = vec3(0.0);
   /* leuchtende Kristallgruppen auf den nahen Ufern (Referenz Thema 7) */
        for (int k = 0; k < 10; k++) { float fk = float(k), g = floor(fk / 5.0), m = fk - g * 5.0, cx = (g < 0.5 ? 0.1 : 0.88) + (m - 2.0) * 0.016 + (hash(vec2(fk, 1.0)) - 0.5) * 0.01, hh = (0.05 + 0.07 * hash(vec2(fk, 3.0))) * (m == 2.0 ? 1.5 : 1.0), ww = hh * (0.2 + 0.08 * hash(vec2(fk, 7.0)));
          float by = sh - 0.012 - 0.19 * pow(abs(cx - 0.5) * 2.0, 2.6) + 0.015, tilt = (m - 2.0) * 0.22;
          float yy = (by - my) / hh, xx = (uvM.x - cx - tilt * (by - my)) / ww;
          kg += (k == 2 || k == 7 ? vec3(0.25, 0.85, 1.0) : vec3(0.62, 0.3, 1.0)) * 0.16 * exp(-xx * xx / 9.0) * exp(-abs(yy + 0.12) * 7.0) * step(my, sh);   /* Lichtfleck auf dem Fels, damit die Gruppe steht statt zu kleben */
          if (yy > -0.1 && yy < 1.6 && abs(xx) < 3.0) { float tp = yy > 0.72 ? (1.0 - yy) / 0.28 : 1.0, inn = min(tp - abs(xx), 1.0 - abs(xx)); vec3 cc = m == 1.0 || m == 3.0 ? vec3(0.25, 0.85, 1.0) : vec3(0.62, 0.3, 1.0);   /* cyan und violett (Prüfer 15.12.: blassrosa) */
            float fa = xx > 0.0 ? 0.45 : 1.0, ed = smoothstep(0.18, 0.0, inn), vn = exp(-xx * xx * 40.0) * step(0.0, inn) * (0.6 + 0.4 * sin(yy * 9.0 - t * 2.0));
            kg += cc * (smoothstep(0.0, 0.04, inn) * (0.3 + 0.45 * fa * (0.5 + 0.5 * yy) + 0.9 * ed + 0.6 * vn) + 0.22 * exp(-max(0.0, -inn) * 2.2) * step(yy, 1.1)); } }
        c += kg * rf * (0.85 + 0.15 * sin(t * 1.3)) * uArtMix; } } }
  if (uBgV.y > 1.5 && uScene > 0.5 && uScene < 1.5 && uArtMix > 0.005) { vec2 uvH = artUV(p), dm = (uvH - uMoon.xy) * vec2(10.0, 9.0) / (1.25 * uMoon.z); float md = length(dm);   /* Mond mit Strahlenhof und Wolkenschleiern (Blindprüfer Runde 2: Mond ohne Hof, keine Wolken) */
    if (md < 7.0) { float me = max(md - 0.62, 0.0); c += vec3(0.55, 0.65, 1.0) * (0.3 * exp(-me * 1.6) + 0.07 * exp(-me * 0.45)) * uArtMix;
      float cl = fbm(vec2(uvH.x * 7.0 - t * 0.012, uvH.y * 22.0)) * smoothstep(7.0, 2.0, md) * smoothstep(0.2, 0.5, abs(dm.y) + 0.1);
      c += vec3(0.42, 0.48, 0.8) * smoothstep(0.5, 0.72, cl) * 0.35 * exp(-me * 0.35) * uArtMix; } }
  if (uBgV.z > 0.5 && uScene > 3.5 && uArtMix > 0.005) { bool kB = uBgV.z > 1.5; vec2 uvK = artUV(p);
    vec3 a0 = texture2D(uArt, uvK, 0.0).rgb, ab = texture2D(uArt, uvK, 4.0).rgb;
    float k0 = smoothstep(0.08, 0.3, max(a0.r, a0.b) - a0.g) * smoothstep(0.18, 0.5, max(a0.r, a0.b)), kb = smoothstep(0.06, 0.25, max(ab.r, ab.b) - ab.g) * smoothstep(0.1, 0.35, max(ab.r, ab.b));
    float pu = 0.8 + 0.2 * sin(t * 1.1 + uvK.y * 9.0);
    c *= mix(kB ? 0.58 : 0.7, 1.0, max(k0, kb * 0.6));   /* Grund tiefer, nur die Kristalle bleiben hell (Blindprüfer Runde 1: lila Nebel) */
    c += a0 * k0 * (kB ? 0.95 : 0.7) * pu + ab * kb * 0.1 * pu;
    if (kB) { float vS = p.y / max(1.0, uKeyTop), bx = p.x / max(1.0, uRes.x), bm = 0.0;   /* senkrechte Lichtbahnen in Blau und Violett wie im Vorbild, statt mehr Lichtpunkte */
      for (int k = 0; k < 5; k++) { float fk = float(k), xc = 0.12 + fk * 0.19 + 0.03 * sin(t * 0.07 + fk * 2.0), w = 0.012 + 0.01 * hash(vec2(fk, 4.0)); bm += exp(-pow((bx - xc) / w, 2.0)) * (0.6 + 0.4 * sin(t * 0.4 + fk * 1.7)); }
      c += mix(vec3(0.3, 0.42, 1.0), vec3(0.62, 0.36, 1.0), 0.5 + 0.5 * sin(bx * 9.0)) * bm * 0.07 * smoothstep(0.0, 0.5, vS); }   /* die Kristalle im Bild glühen von innen, nur ein knapper Hof */ }
  return mix(c, gMoonC, gMoon);
}
void main(){
  vec2 p = vP; vec3 c;
  if (p.y < uKeyTop) {
    c = scene(p);
  } else if (p.y < uKeyBot) {
    c = uBed1;
  } else {
    /* glänzender Boden unter der Klaviatur: die gespielten Farben spiegeln sich weich und zeitversetzt */
    float d = p.y - uKeyBot, v = d / max(1.0, uRes.y - uKeyBot);
    /* 6.5.0 nach Referenz: warme, glänzende Spiegelzone (#633C32 über #352626 nach #1E1517), die Tasten spiegeln sich darin */
    float kd = d / max(1.0, uKeyBot - uKeyTop);
    /* Prüfer Runde 1: dunkler und weicher, #5B3B2F (3 pt) > #3E2B25 (15 pt) > #2A1E1A (30 pt) > #1E1517 (50 pt) > #190E13 */
    c = mix(vec3(0.357, 0.231, 0.184), vec3(0.243, 0.169, 0.145), smoothstep(0.045, 0.23, kd));
    c = mix(c, vec3(0.165, 0.118, 0.102), smoothstep(0.23, 0.45, kd));
    c = mix(c, vec3(0.118, 0.082, 0.09), smoothstep(0.45, 0.76, kd));
    c = mix(c, vec3(0.098, 0.055, 0.075), smoothstep(0.76, 1.1, kd));
    c *= (uScene > 1.5 && uScene < 2.5) ? vec3(0.3, 0.13, 0.12) : (uScene > 3.5 ? vec3(0.3) : (uScene > 0.5 && uScene < 1.5 ? vec3(0.08) : vec3(0.1)));   /* Runde 38: Grund dunkler, dafür spiegelt jede Taste als Streifen (Referenz Thema 3, 5 und 7) */   /* Runde 37 (Prüfer r43, 4 bis 26 pt unter Bodenbeginn: App L 20 bis 22; Referenz Thema 3 29,5 #3B1312, Thema 4 29,7, Thema 5 42,6, Thema 7 18,2): Boden je Thema heller, Mondnacht bleibt dunkel */   /* Runde 36 (Prüfer r42: unter der Stirnfläche Referenz L 17 bis 28, App 37 bis 39) */   /* Runde 35 (Prüfer r41, Bilder ohne Hände, 2 bis 18 pt unter der Tastenunterkante: Glut L 55 #493028 braun, übrige 45 bis 47; Referenz Thema 3 L 30 #3B110F, Thema 4 bis 7 24 bis 36): Glut dunkelrot, übrige ein Drittel dunkler */   /* Runde 34 (Prüfer r40: Spiegelzone milchig, Referenz Thema 3 die ersten 16 pt L 30 #381313): Boden etwa halb so hell */
    c = mix(c, vec3(0.6, 0.41, 0.35), exp(-d / 2.0) * 0.6);   /* warmer Schatten direkt an der Vorderkante */
    if (uScene < 1.5 || uScene > 2.5) { float lm = dot(c, vec3(0.3, 0.5, 0.2)); vec3 tn = normalize(uBgBot + vec3(0.03)) * 1.73; c = mix(c, lm * tn, 0.7); }   /* andere Themen: Farbton aus dem Bühnengrund */
    /* Runde 6 (Prüfer und Video): nasser Boden spiegelt den unteren Teil des Bühnenbilds, gestaucht und wellig */
    if (uArtMix > 0.01 && uFx > 0.5) {
      float wob = (noise(vec2(p.y * 0.09, uTime * 0.7)) - 0.5) * (2.0 + d * 0.1);
      vec3 ref = artC(vec2(p.x + wob, uKeyTop - 3.0 - d * 2.0));
      ref = 0.5 * ref + 0.25 * artC(vec2(p.x + wob - 5.0, uKeyTop - 3.0 - d * 2.0 - 6.0)) + 0.25 * artC(vec2(p.x + wob + 5.0, uKeyTop - 3.0 - d * 2.0 - 6.0));   /* weich gezeichnet */
      c = mix(c, c * 0.45 + ref * ((uScene > 1.5 && uScene < 2.5) ? 0.1 : 0.15), exp(-d / 40.0) * 0.6 * uArtMix);   /* Runde 34 (Prüfer r40: die ersten 16 pt unter den Tasten milchig, Glut L 113 #A2604C, übrige 77 bis 91; Referenz Thema 3 L 30 #381313, Thema 4/6/7 10 bis 40; eigene Ebenen-Prüfung: ohne den Bühnengrund L 30): das gespiegelte Bühnenbild leiser, hell bleiben nur die Spiegelungen klingender Tasten und Noten */
    }
    /* Runde 11 (Prüfer r16, Referenzbilder 1 bis 7: der Boden spiegelt die Klaviatur): weiße Tasten als weiche helle Streifen mit Fugen,
       die schwarzen liegen hinten und erscheinen erst tiefer im Spiegelbild; läuft nach unten aus */
    if (uKw > 1.0 && uFx > 0.5) {
      float md = d / max(1.0, uKeyBot - uKeyTop);
      if (md < 1.2) {
        float wob2 = (noise(vec2(p.y * 0.08, uTime * 0.6)) - 0.5) * md * 3.0;
        float wr = (p.x + wob2 - uC4) / uKw, f = fract(wr), m = mod(floor(wr), 7.0);
        float seam = 1.0 - smoothstep(0.02, 0.13, min(f, 1.0 - f));   /* Runde 38: Fugen im Spiegel breiter, jede Taste ein eigener Streifen */
        float rb = (m < 1.5 || (m > 2.5 && m < 5.5)) ? smoothstep(0.68, 0.74, f) : 0.0;   /* C D F G A: schwarze Taste rechts */
        float lb = ((m > 0.5 && m < 2.5) || m > 3.5) ? 1.0 - smoothstep(0.26, 0.32, f) : 0.0;   /* D E G A H: schwarze Taste links */
        float bk = max(rb, lb) * smoothstep(0.36, 0.44, md);
        float fade = exp(-md * 2.6) * smoothstep(0.0, 0.04, md);
        c += ((uScene > 1.5 && uScene < 2.5) ? vec3(1.0, 0.6, 0.5) : vec3(0.95, 0.88, 0.82)) * ((uScene > 1.5 && uScene < 2.5) ? 0.3 : (uScene > 3.5 ? 0.42 : (uScene > 0.5 && uScene < 1.5 ? 0.46 : (uScene > 2.5 ? 0.15 : 0.3)))) * (1.0 - seam * 0.92) * (0.15 + 0.7 * exp(-pow((f - 0.5) / 0.22, 2.0)))   /* Runde 46 (Prüfer r52: Boden ohne Glanz, P99 47 bis 92 gegen 100 bis 148, Spaltenstreuung Mondnacht 7 gegen 17): Tastenstreifen schmaler und heller bei gleichem Mittel, der Boden wirkt lackiert */   /* Runde 38 (Prüfer r44: Spaltenstreuung im Boden 2,6 bis 4,2, Referenz Thema 3, 5 und 7 12,5 bis 13,5, dort spiegelt jede Taste als Streifen): Tastenstreifen kräftig, Grund dafür dunkler */ * (1.0 - bk) * fade;   /* Runde 35 (Ebenen-Prüfung: die Bühnengrund-Ebene macht die Spiegelzone L 47, ohne sie 18; Referenz Thema 3 L 30 #3B110F): Tastenstreifen im Spiegel leiser, in Glut am leisesten */   /* Runde 13 (Prüfer r18: Spiegelzone zeigt nur Tastenstreifen): halb so stark, die gespiegelten Noten und Lichter führen */
        c *= 1.0 - 0.45 * bk * fade;
      }
    }
    /* Runde 37 (Referenz Thema 3 und 5: der Boden hat Struktur, die Tastenfugen laufen im Spiegel als dunkle Linien weiter,
       Glut und Kristall liegen auf Fliesen mit hellen Fugen, Teich und Mondnacht auf Wasser mit feinen Lichtwellen, in Glut glimmen Funken) */
    vec3 amb = mix(uL, uR, smoothstep(0.3, 0.7, p.x / max(1.0, uRes.x)));
    if (uKw > 1.0 && uFx > 0.5) {
      bool wet = uScene > 0.5 && uScene < 1.5 || uScene > 2.5 && uScene < 3.5;
      float wob3 = wet ? (noise(vec2(p.y * 0.12, uTime * 0.5)) - 0.5) * min(d, 20.0) * 0.12 : 0.0;
      float f3 = fract((p.x + wob3 - uC4) / uKw);
      float gap = 1.0 - smoothstep(0.0, 0.06, min(f3, 1.0 - f3));
      c *= 1.0 - (wet ? 0.3 : 0.5) * gap * smoothstep(0.0, 2.5, d) * exp(-d / 60.0);
      if (!wet) {
        float tl = 0.0, td = 0.0;
        for (int t = 0; t < 3; t++) { float ty = t == 0 ? 8.0 : (t == 1 ? 18.0 : 31.0); float e = d - ty; tl += exp(-e * e * 1.8); td += exp(-(e - 1.4) * (e - 1.4) * 1.8); }
        c = c * (1.0 - 0.3 * td) + mix(vec3(0.55), amb, 0.55) * 0.055 * tl;
      } else {
        float rp = sin(d * 0.9 + (noise(vec2(p.x * 0.03, d * 0.15 + uTime * 0.2)) - 0.5) * 5.0 - uTime * 0.8);
        float br = smoothstep(0.55, 0.85, noise(vec2(p.x * 0.05, d * 0.3)));
        c += mix(vec3(0.5), amb, 0.6) * 0.06 * smoothstep(0.86, 0.99, rp) * br * smoothstep(2.0, 6.0, d);
      }
      if (uScene > 1.5 && uScene < 2.5) {
        vec2 ce = floor(vec2(p.x / 7.0, p.y / 5.0)); float hh = hash(ce);
        if (uPort < 0.5 && hh > 0.93) { vec2 q = p - (ce + vec2(0.5)) * vec2(7.0, 5.0); float fl = 0.5 + 0.5 * sin(uTime * (2.0 + hh * 6.0) + hh * 40.0); c += vec3(1.0, 0.45, 0.12) * exp(-dot(q, q) * 0.9) * (0.35 + 0.65 * fl) * 0.9 * smoothstep(3.0, 8.0, d); }
      }
      /* Runde 50 (Prüfer r56: Muster im Spiegelboden künstlich, die Mondnacht-Querstriche wirken wie eine Bildstörung, Kristall-Sternpunkte überall; Vorschlag Glitzer nur unter klingenden Tasten): die über den ganzen Boden gestreuten Funkelsterne und Glitzerstriche sind entfernt, das Glitzern sitzt jetzt in den Lichtstreifen unter den klingenden Tasten (weiter unten) */
      /* Runde 48 (Prüfer r54: Spiegelboden wie ein Lattenzaun, Spaltenstreuung Kristall 23,0 gegen Referenz Thema 5 14,9, Mondnacht 18,1 gegen Thema 7 12,1, Glut 11,4 gegen Thema 3 6,1; die Mediane passen, die hellen Stellen der Referenz liegen verstreut): Tastenstreifen breiter und weicher bei gleichem Mittel, dafür verstreute funkelnde Glanzpunkte im Kristall- und Mondnacht-Boden */   /* Runde 49 (eigene Messung: Boden-P99 nach Runde 48 Kristall 104 gegen Referenz Thema 5 158, Mondnacht 77 gegen Thema 7 102; runde Punkte wirkten wie Tupfen): Glanzpunkte heller, in Kristall als kleine Vierstrahl-Funken, in Mondnacht als kurze waagerechte Glitzerstriche wie Mondlicht auf Wasser */
    }
    /* leuchtende Lippe direkt unter der Klaviatur in den Farben der Trefferlinie */
    vec3 lip = mix(uL, uR, smoothstep(0.35, 0.65, p.x / max(1.0, uRes.x)));
    c += lip * (0.2 * exp(-d / 3.0) + 0.03 * exp(-d / 22.0)) * uFx;
    vec3 glo = vec3(0.0);   /* Runde 50: Lichtstreifen klingender Tasten, nach den Thementönungen addiert (sonst färbt die Glut-Tönung das Weiß rot und dunkel) */
    bool wetS = uScene > 0.5 && uScene < 1.5 || uScene > 2.5 && uScene < 3.5;
    float nearA = 0.0;   /* Runde 51: Nähe zu klingenden Tasten für das Spiegelbild der Linie */
    for (int j = 0; j < 16; j++) {
      if (j >= uActN) break;
      float dx = (p.x - uAct[j].x) / max(1.0, uAct[j].y * 0.8);
      nearA += exp(-dx * dx * 0.12) * clamp(uAct[j].z, 0.0, 1.0);
      float sh = 0.75 + 0.25 * sin(p.y * 0.35 - uTime * 3.0 + float(j));
      c += uActCol[j] * ((0.30 * exp(-d / 40.0) + 0.16 * exp(-d / 110.0)) * exp(-dx * dx) + 0.16 * exp(-d / 28.0) * exp(-dx * dx * 12.0)) * sh * uRefl * clamp(uAct[j].z, 0.0, 1.0) * (uScene > 3.5 ? 1.4 : 1.0);   /* Runde 59 (Prüfer 58 A8, Vorschlag Kristall-Boden heller mit Spiegel klingender Tasten): in Kristall spiegeln klingende Tasten 40 % heller */   /* Runde 50: der weiche Fleck unter der Taste halb so stark, der scharfe Lichtstreifen unten trägt */
      /* Runde 50 (Prüfer r56: Spiegelboden ohne Glanzspitzen, P99 im Band 4 bis 26 pt Glut 68 gegen Thema 3 106, Teich 54 gegen Thema 4 102, Mondnacht 97 gegen 138 bis 148, Kristall 128 gegen 151; Vorschlag farbige Lichtstreifen unter klingenden Tasten, 20 bis 30 pt lang, Glitzer nur dort):
         unter jeder klingenden Taste ein scharfer Lichtstreifen wie auf nassem Lack, oben fast weiß, darunter in Notenfarbe, nach etwa 25 pt aus; darin wenige funkelnde Glanzpunkte. Nur auf höchster Stufe (uRefl). */
      if (uRefl > 0.5 && abs(p.x - uAct[j].x) < 9.0 && d < 32.0) {
        float sx = p.x - uAct[j].x + (noise(vec2(p.y * 0.22, uTime * 0.9 + float(j) * 3.1)) - 0.5) * (wetS ? 1.6 : 0.5) * smoothstep(2.0, 14.0, d);
        float st = clamp(uAct[j].z, 0.0, 1.4), fr = exp(-uAct[j].w / 0.2);
        float env = smoothstep(0.3, 2.2, d) * exp(-d / 12.0) * (1.0 - smoothstep(18.0, 30.0, d)) * (0.75 + 0.25 * noise(vec2(p.x * 0.4, p.y * 0.15 - uTime * 0.6)));
        vec3 lc = uActCol[j];
        glo += (mix(lc, vec3(1.0), 0.55 + 0.3 * exp(-d / 6.0)) * exp(-sx * sx / 0.8) * 0.95 + mix(lc, vec3(1.0), 0.15) * exp(-sx * sx / 6.0) * 0.32) * env * st * (0.75 + 0.45 * fr);
        if (abs(sx) < 4.5) { vec2 gp = vec2(p.x - uAct[j].x + 4.5, p.y), ce = floor(gp / vec2(3.0, 2.8)); float hg = hash(ce + vec2(float(j) * 7.3, floor(uAct[j].x * 0.37)));
          if (hg > 0.7) { vec2 q = gp - (ce + vec2(0.5)) * vec2(3.0, 2.8); float tw = 0.5 + 0.5 * sin(uTime * (4.0 + 7.0 * hg) + hg * 60.0); glo += mix(lc, vec3(1.0), 0.75) * exp(-dot(q, q) * 2.6) * tw * tw * env * st * 1.4; } }
      }
      { float gx = dx * 0.8 + (noise(vec2(p.y * 0.21, uTime * 0.8 + float(j))) - 0.5) * ((uScene > 2.5 && uScene < 3.5) ? 0.18 : 0.5), gb = 0.55 + 0.45 * smoothstep(0.25, 0.75, noise(vec2(p.x * 0.35, p.y * 0.09 - uTime * 0.5)));
        c += mix(uActCol[j], vec3(1.0), 0.35) * (uScene > 3.5 ? 0.66 : (uScene > 0.5 && uScene < 1.5 ? 0.58 : 0.42)) * 0.6 * exp(-d / 30.0) * smoothstep(1.5, 4.0, d) * exp(-gx * gx * 30.0) * gb * uRefl * clamp(uAct[j].z, 0.0, 1.0) * uFx; }   /* Runde 46 (Prüfer r52: Spiegelboden ohne Glanz, P99 im Band 4 bis 26 pt 47 bis 92, Referenz 100 bis 148; Vorschlag schmale helle Streifen bis L 130): unter jeder klingenden Taste ein schmaler, leicht gebrochener Glanzstreifen wie auf nassem Lack */   /* Runde 50: dieser breitere Glanz auf 60 %, der neue scharfe Streifen führt */   /* Runde 37 (Referenz Thema 5: unter der klingenden Taste ein schmaler heller Lichtstreifen im Boden) */   /* Runde 6: die Spiegelung reicht weiter in den Boden */   /* Runde 47 (Prüfer r53, Band 4 bis 26 pt: Kristall Median 32,5 / P99 118 gegen Referenz Thema 5 38,3 / 158, Mondnacht P99 80 gegen Thema 7 102): Glanzstreifen in Kristall und Mondnacht kräftiger, Kristall-Tastenstreifen etwas heller */
    }
    /* Runde 51 (Prüfer r57: Spiegelboden ohne Glanz außerhalb klingender Tasten, ohne Hände 4 bis 26 pt unter Bodenbeginn P99 Glut 69 gegen Thema 3 106, Teich 54 gegen Thema 4 102, Mondnacht 59 gegen Thema 6/7 138/148, Kristall 97 gegen Thema 5 151; Vorschlag ruhige, farbige Spiegelung der Szene über die ganze Breite statt verstreuter Punkte, Bodenmediane halten):
       die Trefferlinie spiegelt sich als schmales Lichtband in ihren Farben etwa 8 bis 9 pt unter der Tastenkante, auf Wasser (Teich, Mondnacht) leicht gewellt und in Stücke gebrochen, auf Fliesen (Glut, Kristall) gerade und an den Tastenfugen unterbrochen; neben klingenden Tasten heller. Billig (zwei Rauschabfragen), darum ab Stufe 2. */
    vec3 rfl = vec3(0.0);
    if (uFx > 0.5 && uKw > 1.0) {
      vec3 lc0 = mix(uL, uR, smoothstep(0.3, 0.7, p.x / max(1.0, uRes.x)));
      float wb = wetS ? (noise(vec2(p.x * 0.045, uTime * 0.3)) - 0.5) * 1.0 + (noise(vec2(p.x * 0.17, uTime * 0.7 + 4.0)) - 0.5) * 0.5 : 0.0;   /* Runde 51 (eigene Sichtprüfung: gewellt wirkte die Linie wie ein Draht): ruhigere Wellen */
      float dy = d - ((uScene > 2.5 && uScene < 3.5) ? 8.0 : (wetS ? 8.5 : 9.0)) - wb;
      float fr4 = fract((p.x - uC4) / uKw), brk = wetS ? 0.45 + 0.55 * smoothstep(0.3, 0.62, noise(vec2(p.x * 0.06 + uTime * 0.04, 3.7))) : 1.0 - 0.85 * (1.0 - smoothstep(0.0, 0.07, min(fr4, 1.0 - fr4)));
      float ri = uScene > 3.5 ? 0.3 : (uScene > 0.5 && uScene < 1.5 ? 0.36 : (uScene > 2.5 ? 0.26 : 0.13));   /* Runde 52 (Prüfer r58: Boden ohne Hände, Spalten 300 bis 470, 4 bis 26 pt, Mittel Glut L 36,7 gegen Thema 3 24,6, Kristall 49,4 gegen Thema 5 40,0, Mondnacht 39,9 gegen Thema 6/7 35,9/30,8; Ursache vor allem das Linienspiegelband mit Spitze L 79 bis 134 bei 8 bis 10 pt): Band in Glut auf 40 %, Kristall auf 60 %, Mondnacht 60 %, Teich 84 %; in Glut und Kristall ist dafür der Grund dunkler (unten), damit etwas Glanz bleibt */   /* Stärke je Thema so, dass P99 im Band 4 bis 26 pt etwa die Referenz trifft (Thema 3 106, 4 102, 5 151, 6/7 138/148) */
      rfl = mix(lc0, vec3(1.0), 0.3) * (0.85 * exp(-dy * dy / 1.8) + (wetS ? 0.26 : 0.14) * exp(-dy * dy / 14.0)) * brk * ri * (1.0 + 0.4 * min(nearA, 1.5));   /* Runde 51 (eigene Sichtprüfung: die scharfe Linie von etwa 1,4 pt sah aus wie ein gespannter Draht): weicherer Kern, breiterer Schein, ein spiegelndes Lichtband statt einer Linie */
      /* Runde 53 (Koordinator: Bodenmittel passen, aber P99 zu niedrig, Glut 56 gegen Thema 3 106, Kristall 97 gegen 151, Mondnacht 92 gegen 138 bis 148; Vorschlag eigene kleine Glanzpunkte statt eines helleren Bandes),
         Nachbesserung Runde 53 (Koordinator nach Vergleich mit Referenz Thema 3 und 5: der polierte Fliesenboden spiegelt das Licht als senkrechte weiche Lichtstreifen unter den Lichtquellen, teils an den Fliesenfugen gebrochen; die waagerechten Glanzstriche wirkten wie verstreute Balken und unruhig):
         senkrechte weiche Glanzstreifen, etwa 2,5 bis 3,5 pt breit und 6 bis 16 pt hoch, oben am hellsten und nach unten auslaufend; in Glut und Kristall an den Fliesenfugen (8 und 18 pt) leicht unterbrochen, auf Wasser (Teich, Mondnacht) leicht gewellt.
         Ort: unter klingenden Tasten (je zwei Streifen an den Tastenrändern) und unter einer kleinen Auswahl der feinen Lichtsäulen der Bühne (dieselben Orte wie die Säulen oben), dort ruhig. Keine waagerechte Reihe. Das Linienspiegelband ist dafür leiser, damit Mittel und Median bleiben */
      float gk = uScene > 3.5 ? 1.12 : (uScene > 0.5 && uScene < 1.5 ? 1.15 : (uScene > 2.5 ? 0.45 : 0.78));   /* Stärke je Thema auf P99 der Referenz abgestimmt (Thema 3 106, 4 102, 5 151, 6/7 138/148) */
      rfl *= (uScene > 2.5 && uScene < 3.5) ? 0.75 : (uScene > 1.5 && uScene < 2.5 ? 0.4 : (uScene > 0.5 && uScene < 1.5 ? 0.35 : 0.55));   /* Runde 53c: Mondnacht 0,35 (siehe Mondnacht-Grund unten) */
      float tj = wetS ? 1.0 : 1.0 - 0.3 * exp(-(d - 8.5) * (d - 8.5) * 1.2) - 0.4 * exp(-(d - 18.0) * (d - 18.0) * 1.2);   /* Fliesenfugen brechen den Streifen */
      float wq = wetS ? 1.5 * smoothstep(4.0, 12.0, d) : 0.0, vsum = 0.0, cw2 = max(7.0, uKw * 0.5);
      for (int k = 0; k < 2; k++) {   /* Säulenorte wie im Bühnenbild (gleiche Zellen und Zufallswerte), nur knapp jede zweite Säule spiegelt */
        float fk = float(k), off = fk * cw2 * 0.5, cc = floor((p.x + off) / cw2);
        for (int m2 = -1; m2 <= 1; m2++) {
          float ci = cc + float(m2), h = hash(vec2(ci, 31.0 + fk * 7.0)), hs = hash(vec2(ci, 41.0 + fk * 5.0));
          if (h > 0.55 && hs > 0.5) {
            float xc = (ci + 0.5 + (hash(vec2(ci, 5.0 + fk)) - 0.5) * 0.5) * cw2 - off;
            float sx = p.x - xc + (noise(vec2(p.y * 0.3, uTime * 0.7 + ci * 1.7)) - 0.5) * wq, ln = 5.0 + 6.0 * hash(vec2(ci, 47.0 + fk));
            float vy = smoothstep(1.5, 5.5, d) * exp(-max(d - 5.5, 0.0) / ln) * (1.0 - smoothstep(ln + 6.0, ln + 12.0, d));
            vsum += (exp(-sx * sx / 2.5) + 0.15 * exp(-sx * sx / 10.0)) * vy * (0.4 + 0.6 * smoothstep(0.5, 0.95, hs)) * (wetS ? 0.8 + 0.2 * sin(uTime * 0.9 + ci * 2.3) : 0.9 + 0.1 * sin(uTime * 0.6 + ci * 2.3));
          }
        }
      }
      for (int j = 0; j < 16; j++) {   /* unter klingenden Tasten: zwei Streifen an den Tastenrändern, länger */
        if (j >= uActN) break;
        float ax = p.x - uAct[j].x, hw = uAct[j].y * 0.3;
        if (abs(ax) > hw + 6.0) continue;
        float wj = (noise(vec2(p.y * 0.3, uTime * 0.7 + float(j) * 2.9)) - 0.5) * wq, s1 = ax - hw + wj, s2 = ax + hw + wj;
        float vy = smoothstep(1.5, 5.5, d) * exp(-max(d - 5.5, 0.0) / 9.0) * (1.0 - smoothstep(16.0, 24.0, d));
        vsum += (exp(-s1 * s1 / 2.5) + exp(-s2 * s2 / 2.5)) * vy * 0.8 * clamp(uAct[j].z, 0.0, 1.0);
      }
      rfl += mix(lc0, vec3(1.0), 0.5) * gk * vsum * tj;
      c *= 1.0 - 0.3 * exp(-dy * dy / 12.0) * brk;   /* das Lichtband liegt in einer dunkleren Spiegelfuge; hält den Bodenmedian (Prüfer: Mediane halten) */
    }
    if (uScene > 0.5 && uScene < 1.5) c = c * vec3(0.49, 0.55, 0.92) * 0.6 + vec3(0.0, 0.004, 0.03);
    if (uScene > 0.5 && uScene < 1.5) { c *= 0.75; rfl *= 0.55; }   /* Runde 59 (Prüfer 58 A8: Mondnacht-Boden 29,7 gegen Referenz Thema 7 18,3, Vorschlag Mitte 10 L dunkler; der helle Buckel 8 bis 12 pt unter der Tastenkante ist das Linienspiegelband): Grund ein Viertel und Linienspiegelband fast halb dunkler, Lichtstreifen klingender Tasten bleiben */   /* Runde 53c (Koordinator nach Prüfer r59 A5: Mondnacht-Boden ohne Hände L 34 bis 36 gegen Referenz Thema 7 27,9 und Thema 6 18,5; Ziel Mittel 26 bis 28): Grund um zwei Fünftel dunkler, das Linienspiegelband in Mondnacht auf 35 % statt 55 %; Glanzstreifen, Linienspiegel und Lichtstreifen klingender Tasten kommen erst danach dazu und bleiben gleich hell (P99 bleibt) */   /* Runde 42 (Prüfer r48: Referenz Thema 7 in handfreien Spalten L 18,5 #0E0F29, App 29,2 #1A192E): Mondnacht-Boden ein Drittel dunkler */ if (uScene > 2.5 && uScene < 3.5) c = c * vec3(0.95, 0.93, 1.02) + vec3(0.012, 0.012, 0.037);   /* Runde 47 (eigene Messung nach dem ruhigeren Teich-Boden: Median 23,6 gegen Referenz Thema 4 26,9): Grund etwas heller */   /* Runde 41 (Prüfer r47 und eigene Messung mit denselben Spalten: Mondnacht-Boden grau #1F1B24 L 31,7, Referenz Thema 7 tiefblau #181834 L 27,7; Teich #1F1D23 L 33, Referenz Thema 4 #1E1B2D L 30): Böden dunkler und blauer. Der Teich-Aufheller aus Runde 40 ist wieder raus, die Referenz Thema 4 liegt bei L 30, nicht 44 (die Prüferwerte widersprachen sich) */
    if (uScene > 3.5) c = c * 0.86 + vec3(0.17, 0.125, 0.28) * smoothstep(0.3, 0.75, v);   /* Runde 59 (Prüfer 58 A8: Kristall-Boden ohne Hände 4 bis 26 pt, Spalten 350 bis 420, L 20,8 gegen Referenz Thema 5 34,8, Vorschlag 12 L heller): der untere Teil der Spiegelzone bekommt einen satten violetten Grundschimmer wie die Fliesen in Thema 5, die Zone selbst bleibt gleich groß */
    if (uScene > 2.5 && uScene < 3.5) c += vec3(0.06, 0.078, 0.1) * smoothstep(0.3, 0.75, v);   /* Runde 59 (Prüfer 58 A8: Teich-Boden 19,8 gegen Referenz Thema 4 26,5): unten etwas heller, kühles Wassergrau */   /* Runde 52 (Prüfer r58: Kristall 49,4 gegen Thema 5 40,0): Kristall-Grund ein Siebtel dunkler */
    if (uScene > 1.5 && uScene < 2.5) c *= vec3(1.5, 0.58, 0.34) * 0.68;   /* Runde 52 (Prüfer r58, gleiche Messung): auch ohne Band lag der Glut-Boden etwa 8 L über Thema 3, Grund knapp ein Drittel dunkler */   /* Runde 47 (Prüfer r53, gleiche Regel für App und Referenz: Band 4 bis 26 pt unter Bodenbeginn, Spalten 300 bis 470; App #2D1014 Median 25,2, Referenz Thema 3 #3F1313 32,3; der Vorprüfer hatte die Referenz ohne die Fuge unter der Tastenstirn gemessen): Boden etwa ein Viertel heller und ohne Blau */    /* Runde 46 (Prüfer r52: Glut-Boden L 30 #301418, Referenz Thema 3 L 24 #2F0E0D): tiefer ins Rot */   /* Runde 35 (Prüfer r41: Glut-Spiegelzone braun #493028, Referenz Thema 3 dunkelrot #3B110F): Boden ins Rot ziehen */
    c += glo * uFx + rfl;   /* Runde 50: Lichtstreifen klingender Tasten nach den Tönungen */   /* Runde 51: Spiegelbild der Trefferlinie ebenso */
    if (d < 1.5 && uFloor < 0.5) c = mix(c, mix(uUi, vec3(1.0), 0.35), 0.9);
  }
  c += (hash(p) - 0.5) * 0.03 * 0.4;
  gl_FragColor = vec4(c, 1.0);
}`;

/* ---------- Raster ---------- */
const VERT_GRID = addv(VERT_RECT, 'attribute float aA; varying float vA;', 'vA = aA;');
const FRAG_GRID = `varying float vA; void main(){ gl_FragColor = vec4(vec3(0.965, 0.937, 0.89) * vA, vA); }`;

/* ---------- Noten wie Glas: Lichtkern, farbiges Glas, Kante, bewegte Innenstruktur je Thema, Schein ---------- */
const VERT_NOTE = addv(VERT_RECT, 'attribute vec3 aCol; attribute vec4 aInfo; varying vec3 vCol; varying vec4 vInfo;', 'vCol = aCol; vInfo = aInfo;');
const FRAG_NOTE = `
uniform float uTime, uFx, uBloom, uStyle, uFogY, uSoft, uNG, uLR, uNT, uNS, uLS, uSB, uFS, uV2, uKG, uCl; uniform sampler2D uNSt;
varying vec2 vP; varying vec2 vS; varying vec2 vScr; varying vec3 vCol; varying vec4 vInfo;   /* vInfo: schwarz, klingt, nah, Länge in s */
${NOISE}
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
/* Facetten: Abstand zur nächsten Zellkante und Helligkeit der Zelle */
vec2 facet(vec2 p){
  vec2 i = floor(p), f = fract(p); float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)), o = hash2(i + g); float d = length(g + o - f);
    if (d < d1) { d2 = d1; d1 = d; id = hash(i + g + 5.0); } else if (d < d2) d2 = d;
  }
  return vec2(d2 - d1, id);
}
/* Runde 16: wie facet, dazu z = Lage im Feld entlang einer zufälligen Lichtrichtung (jede Facette ist schräg angeschliffen) */
vec3 facet3(vec2 p){
  vec2 i = floor(p), f = fract(p), rel = vec2(0.0); float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)), o = hash2(i + g), r = g + o - f; float d = length(r);
    if (d < d1) { d2 = d1; d1 = d; id = hash(i + g + 5.0); rel = r; } else if (d < d2) d2 = d;
  }
  float an = id * 6.2832 + 0.7;
  return vec3(d2 - d1, id, dot(rel, vec2(cos(an), sin(an))));
}
void main(){
  vec2 hs = vS * 0.5, c = vP - hs;
  float tq = vS.y > 10.0 ? 1.0 : 0.0; hs.y -= tq; c.y -= tq;   /* Runde 17 (Prüfer r23: Legato-Treppen, das Glühen benachbarter Noten floss an den Enden ineinander): oben 2 pt Luft, die Unterkante bleibt auf dem Takt */
  float r = vS.x * 0.2;                         /* Eckenradius 20 % der Breite */
  float d = sdRound(c, hs, r);
  if (uStyle > 3.5) { vec2 qa = abs(c) - hs; float bx = length(max(qa, 0.0)) + min(max(qa.x, qa.y), 0.0); d = max(bx, (abs(c.x) + abs(c.y) - (hs.x + hs.y - min(3.2, hs.x * 0.45))) * 0.7071); }   /* Runde 18 (Prüfer r24, Referenz Thema 5): Kristall mit abgeschrägten Ecken statt runder */
  /* Runde 18 (Prüfer r24, Referenzbilder 4 bis 7: Noten oben fast durchsichtig, unten hell; Teich-Note L 47 oben, 252 an der Unterkante): Lichtverlauf zur Unterkante */
  float ybv = vS.y - vP.y, ftL = max(34.0, min(vS.y * 0.5, 95.0));
  float ft = (uStyle > 3.5 ? mix(0.5, 1.0, 1.0 - smoothstep(80.0, 135.0, ybv)) * (0.84 + 0.16 * exp(-ybv / 30.0)) : mix(0.2, 1.0, exp(-max(0.0, ybv - 8.0) / ftL)));   /* Runde 19 (eigene Messung Referenz Thema 5: Kristall-Noten gleichmäßig Bernstein #9D5340 über rund 95 pt ab der Unterkante, erst darüber dunkel): Kristall mit hellem Plateau statt stetigem Abfall */ /* Prüfer r25: oben #3E2622 zu dunkel, Boden 50 % */   /* Runde 27 (eigene Messung Referenz Thema 3 in festen Abständen über der Unterkante: L 124 bei 8 pt, 98 bei 15, 80 bei 25, 62 bei 35, 40 bei 50; App bisher überall etwa 185): Glut bekommt den Verlauf wie die anderen Themen, die Annahme „Glut leuchtet gleichmäßig“ war falsch */
  ft = max(ft, (uStyle > 3.5 ? 0.62 : ((uStyle > 2.5 && uStyle < 3.5) ? 0.66 : ((uStyle > 1.5 && uStyle < 2.5) ? 0.5 : 0.62))) * ((uStyle > 2.5 && uStyle < 3.5) ? smoothstep(22.0, 48.0, ybv) : smoothstep(30.0, 65.0, ybv)));   /* Runde 52 (Prüfer r58 A1/A2 und Video: Noten tragen ihr Licht nicht bis oben; Teich-Noten 50 pt über der Unterkante hohl L 45 bis 60 gegen Thema 4 94 bis 104, lange Glut-Noten oben fast Hintergrund, obere Bühne in Mondnacht und Kristall zu leer): lange Noten halten ab etwa 30 pt (Teich ab 25 pt) einen Mindestwert im Lichtverlauf, Glut erst über 50 pt; die Werte bis 25 pt (Glut bis 50 pt) bleiben */
  float pat = floor(vInfo.x / 2.0), blk = vInfo.x - pat * 2.0, on = vInfo.y, near = vInfo.z;
  vec3 col = vCol;
#ifdef GLOW
  if (uCl > 0.5) {   /* 21.12. nt21: ruhiger, schmaler Schein */
    if (d <= 0.0 || uBloom > 0.5) discard;
    float ac = ((0.16 + 0.1 * near) * exp(-d / 3.2) + on * (0.42 * exp(-d / 3.0) + 0.3 * exp(-d / 9.0))) * uFx * smoothstep(${GLOW}.0, ${GLOW}.0 * 0.5, d);
    gl_FragColor = vec4(col * ac, 0.0); return; }
  if (d <= 0.0) discard;
  /* kräftiger Schein um jede Note, nah an der Linie und beim Klingen stärker */
  /* Runde 6: der Schein ist erst jetzt wirklich sichtbar (vorher unsichtbar gemischt), darum knapp und scharf wie eine Neonkante im Video */
  float a = ((uStyle > 2.5 && uStyle < 3.5) ? (0.18 + 0.05 * near) * (1.0 - 0.45 * on) : 0.22 + 0.1 * near + 0.25 * on) * (exp(-d / 2.5) * 0.9 + exp(-d / 7.0) * 0.28) * uFx * smoothstep(${GLOW}.0, ${GLOW}.0 * 0.55, d);   /* Runde 44 (Prüfer r49: Teich-Hof rechts zu breit; Ebenen abgeschaltet: ohne Noten am meisten weniger): im Teich glüht die klingende Note kaum über ihren Rand */
  float endS = mix(smoothstep(0.0, 3.0, abs(c.y) - hs.y), smoothstep(-7.0, 9.0, abs(c.y) - hs.y), uSoft);   /* Effekte 13.12. (Prüfer vorher: hinter langen Noten ein Glühkasten mit harter waagerechter Oberkante): der seitliche Schein läuft an den Notenenden weich und rund aus, die dunkle Fuge zwischen Legato-Noten bleibt */
  a *= 1.0 - 0.65 * endS;
  if (uStyle < 2.5 || uStyle > 3.5) a += on * (uStyle > 1.5 ? 0.34 : (uStyle > 0.5 ? 0.17 : 0.44)) * exp(-d / (uStyle > 0.5 && uStyle < 1.5 ? 6.0 : 8.0)) * uFx * smoothstep(${GLOW}.0, ${GLOW}.0 * 0.55, d) * (1.0 - 0.65 * endS);   /* Runde 47 (Prüfer r53: weicher Hof um klingende Noten fehlt, Vorschlag 10 bis 15 pt; satt-helle Pixel 0 bis 40 pt über der Linie Referenz Thema 5 bis 7 21 bis 42 %, App 8 bis 14 %): klingende Noten strahlen einen satten Hof von etwa 8 pt Abfall aus, Teich bleibt knapp */
  a *= mix(0.3, 1.0, ft);   /* Runde 18: oben kaum Schein, unten voll */
  if (uNG > 0.0) a = a * (1.0 + 0.3 * uNG) + uNG * (0.06 + 0.04 * near + 0.1 * on) * exp(-d / 11.0) * uFx * smoothstep(${GLOW}.0, ${GLOW}.0 * 0.4, d) * (1.0 - 0.6 * endS) * mix(0.45, 1.0, ft);   /* 13.12. Folgepaket (Blindprüfer: Noten sollen Lichtsäulen mit breitem Schein sein): Schein heller und ein breiter weicher Hof von etwa 11 pt Abfall, Farbe bleibt die Notenfarbe */   /* Runde 17: über und unter den Enden kaum Schein, dort bleibt eine dunkle Fuge */
  if (uLR > 0.5 && ((uStyle > 0.5 && uStyle < 1.5) || uStyle > 3.5)) a *= mix(1.0, 0.45, on);   /* 14.12. (Blindprüfer: breiter oranger U-Schein klingender Noten über der Linie überdeckt den Stern; mit der großen Klaviatur ist er doppelt so breit): in Kristall und Mondnacht klingend gut halb so stark */
  if (uNT > 0.5) a += (0.3 + 0.12 * near + 0.15 * on) * (exp(-d / 5.0) * 0.6 + exp(-d / 14.0) * 0.7) * uFx * smoothstep(${GLOW}.0, ${GLOW}.0 * 0.3, d) * (1.0 - 0.55 * endS) * mix(0.55, 1.0, ft) * (uStyle > 1.5 && uStyle < 2.5 ? 1.15 : 1.0) * (1.0 - 0.75 * on);   /* klingend kaum Hof, sonst fließt er an der Linie u-förmig ineinander (Blindprüfer 15.12.) */   /* 15.12. Noten wie im Vorbild (nt15, Blindprüfer: Leuchten sitzt nur am Rand, Vorbild hat breiten weichen Lichthof): breiter Hof bis etwa 25 pt, berechnet aus dem Abstand zur Note im ohnehin gezeichneten Rand, kein Weichzeichner */
  if (uBloom > 0.5) discard;   /* der Bloom legt sein eigenes Leuchten drauf */
  vec3 gcol = mix(col, vec3(1.0), 0.08);
  if (uStyle > 0.5 && uStyle < 1.5) gcol = mix(gcol, vec3(0.9, 0.3, 0.13), 0.75 * smoothstep(0.15, 0.45, col.r - col.b) * smoothstep(4.0, 14.0, vS.y - vP.y));   /* Runde 53 (Prüfer r59: Mondnacht-Hof 8 bis 22 pt neben orangen Noten Median #E5906F bis #F8A283, L 171 bis 185, Sättigung im hellsten Viertel 0,37, Referenz Thema 6 #793B3C L 78, 0,57; lachsfarbener Nebel in den Fugen): Schein klingender oranger Noten tief rotorange statt goldgelb, der weiche Hof klingender Noten in Mondnacht 0,28 auf 0,17 */   /* dicht an der Linie bleibt der Schein in Notenfarbe, sonst wird der Anschlagstern breiter weiß */   /* Runde 52 (Prüfer 51: Mondnacht-Hof zwischen orangen Noten 5 pt über der Linie lachsrot #FF8467 Farbton 11, Referenz Thema 7 #FCC172 Farbton 35, Thema 6 #FBAC6D 27; links 10/20 pt 104 bis 164 / 87 bis 154 gegen 100 bis 124 / 68 bis 99, bei Dreiklängen zu hoch): Schein klingender oranger Noten goldorange und ein Viertel leiser */
  if (uLS > 0.5) a *= smoothstep(0.0, min(vS.x * 1.8, vS.y * 0.45), vP.y);
  if (uFS > 0.5 && uStyle > 0.5 && uStyle < 1.5) a *= 1.0 - 0.6 * on;   /* fs15 Mondnacht: kein U-förmiger Hof um die klingende Hülle (Glut und Kristall: Blindprüfer wollten die Note beim Anschlag sichtbar) */
  if (uSB > 0.5) a *= 1.0 - 0.5 * on * (1.0 - smoothstep(vS.x * 0.3, vS.x * 1.4, vS.y - vP.y));   /* 15.12. ls15: kein Lichthof um die Oberkante, die Säule läuft offen weiter */
  gl_FragColor = vec4(gcol * a, 0.0);
  return;
#else
  if (d > 0.0) discard;
#endif
  if (uCl > 0.5) {   /* 21.12. nt21 (Video Perfect Pair): flacher, satter Balken mit klarer Kante; schwarze Tasten dunkler, klingende Noten heller */
    float dc = sdRound(c, hs, min(4.0, vS.x * 0.24)), aa = smoothstep(0.0, -1.0, dc); if (aa <= 0.0) discard;
    float lu = dot(col, vec3(0.3, 0.59, 0.11)); vec3 b = clamp(mix(vec3(lu), col, 1.12), 0.0, 1.0) * (blk > 0.5 ? 0.66 : 0.9);
    b *= 1.06 - 0.12 * smoothstep(-hs.x, hs.x, c.x);                    /* ganz leichte Wölbung */
    b = mix(b, min(mix(col, vec3(1.0), 0.2) * 1.08, vec3(1.0)), 0.8 * on);
    b = mix(b, mix(col, vec3(1.0), 0.42), 0.75 * smoothstep(-2.4, -1.2, dc));   /* helle Innenkante */
    if (uBloom > 0.5) b *= 0.35 * on;
    gl_FragColor = vec4(b * aa, uBloom > 0.5 ? 1.0 : aa); return; }
  float u = vP.x / max(1.0, vS.x), nx = (u - 0.5) * 2.0;
  float yb = vS.y - vP.y;                         /* Abstand zur Unterkante */
  float cyl = sqrt(max(0.0, 1.0 - nx * nx));
  float yw = vP.y / max(1.0, vS.x);               /* Höhe in Notenbreiten */
  float dk = blk > 0.5 ? 0.85 : 1.0;
  vec3 hot = mix(col, vec3(1.0), 0.38);           /* heißes Licht in der Notenfarbe (6.5.0 Runde 3: weniger weiß, Kern satt wie Referenz #F39B3E) */
  /* farbiges Glas: kräftig gesättigt, zur Mitte heller, durchscheinend */
  vec3 g = mix(col * 0.74, col * 0.9, pow(cyl, 1.3)) * dk;   /* Runde 5: satt wie im Video; unter 1 bleiben, der Bloom legt das Leuchten drauf, sonst bleicht er die Farbe aus */   /* Runde 5: leuchtet wie eine Neonröhre, Mitte hell, Rand satt */
  /* Innenstruktur je Thema: helle Lichtfäden, die sich umeinander drehen */
  float s = 0.0, vein = 0.0, kseam = 0.0, mthr = 0.0, ksh = 0.5;
  if (uStyle > 3.5) {
    vec3 fc = facet3((uLR > 0.5 ? vec2(vP.x / 18.0 + vP.y * 0.012, vP.y / 27.0) : vec2(u * 0.68 + yw * 0.05, yw * 0.42)) + vec2(vInfo.w * 3.1, 0.0));   /* 14.12. (Masterprompt „erkennbare Facetten“, Referenz Thema 5: 2 bis 3 Flächen je Notenbreite): mit der großen Klaviatur sind die Noten gut doppelt so breit, die Flächen bekommen darum feste Größe in Punkten (etwa 15 x 22 pt) statt Notenbreiten */   /* Runde 22 (Prüfer r28: Flächen etwa 8 pt auf 14 pt Notenbreite, wirken wie rissige Lava; Referenz Thema 5: 20 bis 30 pt): Flächen etwa notenbreit und anderthalbmal so hoch */   /* Runde 19 (eigener Vergleich mit Referenz Thema 5: Flächen dort fast quadratisch, etwa 0,6 bis 0,8 Notenbreiten; Runde 18 hatte lange Streifen): Flächen etwa 0,6 Notenbreiten, kaum höher als breit (die Zellgröße im Bild ist etwa halb so groß wie der Rasterwert, daher 0,85) */   /* Runde 16 (Prüfer r21, Referenz Thema 5: kristallin gebrochene Noten): geschliffene Facetten, jede schräg angeleuchtet, helle Kanten */
    s = 0.3 * fc.y;
    float sh = clamp(0.35 + 0.75 * (fc.y - 0.5) + 0.6 * fc.z, 0.0, 1.0), lo = smoothstep(0.0, vS.x * 2.5, yb);   /* lo: zur Unterkante hin heller wie im Bild */
    ksh = sh; float eg = exp(-fc.x * 7.0);   /* Licht fängt sich an den Schnittkanten jeder Fläche */
    vec3 face = col * mix(0.34, 0.88, pow(sh, 1.5)) * mix(1.12, 0.86, lo);   /* Runde 48 (Prüfer r54: Kristall-Noten fleckig, Sprung zwischen 5-pt-Abschnitten im Mittel 14 bis 16, höchstens 65 bis 96, Referenz Thema 5 6 bis 12 / 20 bis 32; dunkle Flächen L 44 bis 48 wie Löcher): dunkelste Flächen heller, im Orange zusätzlich flachere Staffel bei gleichem Mittel */   /* Runde 28 (Prüfer r34, eigene Messung bestätigt: Orange-Median L 138 bis 158 gegen Referenz Thema 5 L 116, Quartile 87 bis 146): Flächen dunkler und kontrastreicher, helle Einzelflächen und Nähte bleiben */
    face = mix(face, col * 1.08, smoothstep(0.72, 0.95, sh) * 0.7);   /* Runde 20 (Prüfer r26: Referenz-Flächen bis #F68A4A, App höchstens #AF6744): einzelne Flächen leuchten fast in voller Notenfarbe */   /* Runde 19: Flächen von dunklem bis hellem Bernstein, Median Referenz #9D5340 */
    face = mix(face, mix(col, vec3(1.0), 0.22), eg * 0.5);   /* Runde 21 (Prüfer r27: Nähte wirken wie dunkle Risse; Referenz Thema 5: jede Fläche hellt zu ihren Kanten hin auf) */
    face += col * 0.38 * pow(abs(nx), 5.0);   /* die Glaskanten links und rechts leuchten wie im Bild */
    g = mix(g, face * dk, 0.95);
    float sm = smoothstep(0.05, 0.0, fc.x), sg = smoothstep(0.25, 0.0, fc.x);
    kseam = (0.75 * sm + 0.3 * sg * sg) * smoothstep(0.0, 0.2, cyl);
    g = mix(g, mix(col, vec3(1.0), 0.3) * dk, kseam * 0.72);   /* Runde 33 (Prüfer r39: Kristall-Rand 2 pt hell von 8 bis 90 pt, wirkt wie Buntglasrahmen; Referenz Thema 5 Rand etwa 4 % der Breite): Rand etwa 1 pt, Nähte leiser */   /* Runde 19: Nähte golden statt weißlich */   /* Nähte als glühende Kanten mit weichem Hof statt harter Haarlinie */
  } else if (uStyle > 2.5) {
    float w1 = noise(vec2(u * 4.0, yw * 1.4 - uTime * 0.9)), w2 = noise(vec2(u * 6.0 + 3.0, yw * 2.1 - uTime * 1.3));
    s = 0.9 * smoothstep(0.07, 0.0, abs(w1 - w2)) + 0.45 * pow(cyl, 2.0) + 0.3 * smoothstep(0.55, 0.85, w1) * cyl;   /* Runde 8 (Prüfer r12: Teich-Noten flach): runder Wasserkörper mit hellen Flecken */
  } else if (uStyle > 1.5) {
    /* Runde 16 (Prüfer r21, Referenz Thema 3: helle Adern #FA8BC9 auf #FA4897): Glut bekommt ihr eigenes Marmormuster, der Zweig war vorher hinter Mondnacht unerreichbar */
    float fl = fbm(vec2(u * 2.2 + vInfo.w * 1.7, yw * 0.9 + uTime * 0.35));
    vein = 0.55 * smoothstep(0.045, 0.0, abs(fl - 0.5)) * (0.4 + 0.6 * cyl);
    s = 0.25 * pow(cyl, 2.0) + vein;
  } else if (uStyle > 0.5) {
    /* Runde 8 (Prüfer r12: Zopfmuster in Mondnacht): ruhiges Mondlicht, ein weiches Lichtband zieht langsam nach oben, feiner Glitzer */
    float band = exp(-pow((fract(yw * 0.3 + uTime * 0.22 + vInfo.w * 0.37) - 0.5) / 0.14, 2.0));
    s = 0.35 * pow(cyl, 2.5) + 0.3 * band * cyl;
    /* Runde 26 (Prüfer r32: blaue Mondnacht-Noten ohne Innenleben, L 95 gegen Referenz Thema 7 L 133 mit Lichtfäden): zwei feine helle Fäden winden sich langsam umeinander, der Körper bleibt tiefblau */
    float mp = yw * 0.62 - uTime * 0.55 + vInfo.w * 2.3, mq = yw * 0.41 - uTime * 0.38 + vInfo.w * 5.1 + 1.7;
    float m1 = 0.5 + 0.33 * sin(mp) + 0.07 * sin(mp * 2.3 + 1.1), m2 = 0.5 + 0.27 * sin(mq + 3.14159);
    float b1 = 0.25 + 0.75 * smoothstep(0.3, 0.75, noise(vec2(yw * 0.3 + vInfo.w * 7.0, uTime * 0.25))), b2 = 0.2 + 0.8 * smoothstep(0.35, 0.8, noise(vec2(yw * 0.24 + vInfo.w * 3.0 + 9.0, uTime * 0.2)));
    mthr = (1.6 * exp(-pow((u - m1) / 0.075, 2.0)) + 0.45 * exp(-pow((u - m1) / 0.22, 2.0))) * b1 + (1.2 * exp(-pow((u - m2) / 0.09, 2.0)) + 0.4 * exp(-pow((u - m2) / 0.24, 2.0))) * b2 * 0.85;
    mthr *= smoothstep(0.0, 0.3, cyl);   /* Runde 27 (Prüfer r33: Fäden wie eine Zuckerstange, Kreuzung alle 20 bis 25 pt; Referenz Thema 6: unregelmäßige glühende Bögen über 60 bis 90 pt): zwei ungleiche lange Bögen, die heller und dunkler werden, mit weichem Schein */
    s += 0.7 * step(0.985, hash(floor(vP / 2.5) + floor(uTime * 4.0))) * cyl;
  } else {
    float ph = yw * 2.2 - uTime * 1.4 + vInfo.w * 1.7;
    float x1 = 0.5 + 0.32 * sin(ph), x2 = 0.5 + 0.32 * sin(ph + 3.14159), x3 = 0.5 + 0.18 * sin(ph * 1.7 + 1.3);
    float k1 = exp(-pow((u - x1) / 0.06, 2.0)) * (0.6 + 0.4 * cos(ph)), k2 = exp(-pow((u - x2) / 0.06, 2.0)) * (0.6 - 0.4 * cos(ph));
    s = 1.0 * (k1 + k2) + 0.35 * exp(-pow((u - x3) / 0.04, 2.0));
    s += 0.8 * step(0.982, hash(floor(vP / 2.5) + floor(uTime * 5.0))) * cyl;   /* funkelnde Lichtpunkte im Glas */
  }
  if (uStyle > 1.5 && uStyle < 2.5) s *= 0.55;   /* Glut: Marmor dezenter (Referenz) */
  if (uStyle > 2.5 && uStyle < 3.5) s *= 0.3;   /* Runde 26 (eigener Zoom-Vergleich Referenz Thema 4: glatte Glasröhren mit Verlauf, kein Fleckenmuster): Teich-Wassermuster nur noch als Hauch */
  g = mix(g, mix(col, vec3(1.0), 0.42) * dk, vein * (uFx > 0.5 ? 1.0 : 0.5));   /* Glut: Adern heller und rosiger, nicht nur stärker gefärbt */
  s *= uFx > 0.5 ? 1.0 : 0.5;
  g += mix(col, vec3(1.0), 0.12) * s * 0.3 * dk;   /* Runde 5: Innenmuster nur noch als feines Schimmern in der Notenfarbe */
  g = mix(g, mix(col, vec3(0.86, 0.97, 1.0), 0.75), min(1.0, mthr * (uFx > 0.5 ? 1.0 : 0.6)));
  /* Lichtkern: heller Faden in der Mitte */
  g += col * (uStyle > 2.5 ? 0.03 : 0.1) * exp(-nx * nx * 9.0);   /* Runde 42 (Prüfer r48: Teich-Grün mit hellem Mittelstreifen, Referenz Thema 4 flach): im Teich kaum Lichtfaden */
  g = mix(g, mix(col, vec3(1.0), 0.42), (uStyle > 3.5 ? 0.12 : (uStyle > 2.5 ? 0.06 : (uStyle > 0.5 && uStyle < 1.5 ? 0.3 : 0.48))) * exp(-nx * nx * 16.0) * (0.85 + 0.15 * noise(vec2(u * 3.0, yw * 1.1 - uTime * 0.6))));   /* Runde 16 (Prüfer r21: Noten zu blass, #FEAA63 statt #F39B3E): Kern schmaler und weniger weiß */   /* Runde 9 (Prüfer r13, Referenzbilder): heller Kern 3 bis 4 pt, die Note leuchtet aus der Mitte; Runde 10 (Prüfer r15, Video): Kern heller und etwas breiter */
  /* Runde 14 (Prüfer r19, Spezifikation 7.4): lange Noten mit langsam ziehenden Schlieren, Abstand etwa 15 bis 20 pt, Helligkeit 15 bis 20 % */
  { float lg = smoothstep(vS.x * 1.3, vS.x * 2.6, vS.y), sw = sin(6.2832 * (vP.y / 17.0 + 0.2 * u) + 2.6 * noise(vec2(u * 1.6, vP.y / 26.0 + vInfo.w * 3.0)) - uTime * 1.1);
    g = mix(g, mix(col, vec3(1.0), 0.38), lg * 0.3 * smoothstep(0.7, 0.98, sw) * (0.5 + 0.5 * cyl) * (uStyle > 3.5 || (uStyle > 2.5 && uStyle < 3.5) ? 0.0 : 1.0)); }   /* Runde 16 (Prüfer r21: dunkle Schlieren wirken wie Kratzer): Schlieren hellen auf wie im Referenzbild */
  /* unten leuchtet die Note am stärksten (dort steht der Name) */
  float bot = exp(-yb / ((uStyle > 2.5 && uStyle < 3.5) ? 4.0 : max(6.0, vS.x * 1.2)));   /* Runde 34 (Prüfer r40: Teich-Unterkante bei 8 pt L 170 bis 220, bei 15 pt 132 bis 196; Referenz Thema 4 66 bis 107 und 80 bis 117): helle Zone im Teich nur 3 bis 4 pt */
  g = mix(g, mix(col, vec3(1.0), 0.32), bot * ((uStyle > 2.5 && uStyle < 3.5) ? 0.75 : 0.55));   /* Runde 49 (Prüfer r55: Teich-Grün 3 pt über der Unterkante L 132 bis 135 matt, Referenz Thema 4 eigene Messung 146 bis 191, Prüfer 182 bis 236; Ziel 170 bis 190, 25 pt bleibt): Fuß wieder etwas heller, in der Mitte zwischen den Prüfern */   /* Runde 39 (Prüfer r45: Teich-Grün frei fallend 3 pt über der Unterkante L 208 bis 222, Referenz Thema 4 118 bis 167, ab 8 pt passt es): Teich-Unterkante kaum heller als der Körper */
  /* Kante: helles Glas bricht das Licht */
  float edge = uStyle > 3.5 ? smoothstep(0.4, 0.8, -d) * (1.0 - smoothstep(1.0, 1.7, -d)) : smoothstep(0.6, 1.3, -d) * (1.0 - smoothstep(1.6, 2.8, -d)), rim = 1.0 - smoothstep(0.0, vS.x * 0.22, -d);
  g += col * rim * (uStyle > 3.5 ? 0.3 : (uStyle > 2.5 ? 0.38 : 0.6));   /* Runde 17: Kristall mit schmalerem hellem Rand, die Flächen sollen wirken */
  bool mnS = uStyle > 0.5 && uStyle < 1.5; vec3 seam = col.g >= col.b ? mix(col, vec3(1.0, 0.93, 0.62), 0.8) : mix(col, mnS ? vec3(0.45, 0.97, 1.0) : vec3(1.0), mnS ? 0.85 : 0.42);   /* Runde 29 (Prüfer r35: Mondnacht blauer Rand L 129 bis 152, Referenz Thema 7 L 219 bis 246): fast weißer, leicht kühler Glasrand */   /* Saum: gold bei Orange (#FDE09A), hellpink bei Pink (#FB89AF) */
  g = mix(g, seam, edge * (uStyle > 2.5 && uStyle < 3.5 ? 0.6 : 1.0));   /* Runde 26: Teich-Saum weicher, in der Referenz leuchtet die Röhre, sie ist nicht umrandet */
  /* Glanzstreifen */
  float sx = smoothstep(0.16, 0.2, u) * (1.0 - smoothstep(0.27, 0.31, u)) * smoothstep(0.0, 8.0, vP.y) * (1.0 - smoothstep(vS.y * 0.55, vS.y * 0.7, vP.y));
  g = mix(g, vec3(1.0), 0.14 * sx * step(14.0, vS.y));
  /* klingend: der gespielte Teil glüht fast weiß */
  float playZone = 1.0 - smoothstep(0.0, max(12.0, min(vS.y * 0.45, 70.0)), yb);
  if (uStyle > 3.5) { float kl = smoothstep(0.25, 0.75, dot(g, vec3(0.3, 0.59, 0.11)) / max(0.2, dot(col, vec3(0.3, 0.59, 0.11)))); g = min(g * (1.0 + on * (0.12 + 0.7 * kl) * (0.35 + 0.65 * playZone)), vec3(1.0)) + mix(col, vec3(1.0), 0.35) * kseam * on * 0.55; }   /* Runde 24 (Prüfer r30: klingende Flächen #AE653B bis #FF9B5F, Referenz Thema 5 #753B2C bis #E98049): nur helle Flächen und Nähte strahlen auf, dunkle Flächen bleiben dunkel */   /* Runde 23 (Prüfer r29: Kristall wird beim Klingen einheitlich #FFA370, Referenz Thema 5 behält die Facetten): Kristall hellt beim Klingen auf, statt weiß zu überblenden; Flächen und Nähte bleiben lesbar */
  else { g = mix(g, mix(col, vec3(1.0), (uStyle > 2.5 && uStyle < 3.5) ? 0.5 : 0.8), on * playZone * 0.9);   /* Runde 37 (Prüfer r43: Teich fast weiß 3 pt über der Linie bis 32,5 pt, Referenz Thema 4 5 bis 16): die klingende Teich-Note bleibt farbig statt weiß */
  g = mix(g, mix(col, vec3(1.0), 0.4), on * (1.0 - playZone) * 0.3); }   /* Runde 7 (Video): die ganze gespielte Note leuchtet auf */
  g += hot * on * (uStyle > 3.5 ? 0.04 : 0.25);   /* Runde 24: Kristall ohne flaches Aufhellen, sonst verschwinden die dunklen Flächen */
  /* Nebel weit oben */
  float fog = clamp((uFogY - vScr.y) / max(1.0, uFogY), 0.0, 1.0) * 0.4;
  g *= 1.0 - fog;
  if (pat > 0.5 && pat < 1.5) g = mix(g, g * 0.55, step(0.5, fract((vP.x + vP.y) / 7.0)) * 0.8);
  if (pat > 1.5) { vec2 dp = fract(vP / 7.0) - 0.5; g = mix(g, vec3(1.0), smoothstep(0.22, 0.16, length(dp)) * 0.55); }
  /* außen 1 px dunkle Trennkante wie auf dem Referenzbild (#2B0B0C), der helle Saum liegt direkt innen daneben */
  g = mix(g, vec3(0.17, 0.045, 0.05), (1.0 - smoothstep(0.6, 1.3, -d)) * 0.55 * (1.0 - uNT));   /* 15.12. nt15: keine dunkle Kontur (Blindprüfer: Vorbild hat leuchtenden Rand) */
  float aa = clamp(-d + 0.5, 0.0, 1.0);
  /* Glas: Mitte durchscheinend, Rand und unten fest */
  float alpha = mix(0.93, 1.0, max(max(edge, rim * 0.6), max(bot, max(on * playZone, s * 0.6))));
  if (uStyle > 0.5 && uStyle < 3.5) { bool th = uStyle > 2.5, gt = uStyle > 1.5 && uStyle < 2.5; float vg = th ? max(0.18 * (1.0 - smoothstep(40.0, 110.0, yb)), 0.6 * smoothstep(22.0, 48.0, yb)) : (gt ? 0.22 * exp(-max(0.0, yb - 4.0) / 22.0) : exp(-max(0.0, yb - 6.0) / 22.0)), eF = gt ? max(uLR * 0.8, 0.1 + 0.9 * exp(-max(0.0, yb - 18.0) / 28.0)) : 1.0, hold = max(max(max(edge * eF, rim * 0.8 * eF), mthr * 0.9), max(max(min(1.0, bot * (gt ? 0.3 : (th ? 2.0 : 1.0))), vg), on * playZone)); float gm = th ? 0.6 : (gt ? (0.34 + 0.3 * exp(-max(0.0, yb - 6.0) / 22.0)) : 0.72), gl1 = dot(g, vec3(0.3, 0.59, 0.11)); g = mix(max(vec3(0.0), gl1 + (g - gl1) * (th || gt ? 1.3 : 1.65)) * gm * (gt ? vec3(1.0, 0.66, 0.6) : vec3(1.0)), g, hold); alpha = mix(alpha * (th ? 1.0 : (gt ? 0.8 : 0.95)), alpha, hold); if (th) alpha = max(alpha, 0.97);   /* Runde 44 (Prüfer r50: Seerose schien im Standbild durch die grüne Note, Quartilabstand 57 statt 18): Teich-Noten fast deckend */   /* Runde 42 (Prüfer r48: Seerose schien durch die grüne Teich-Note, Note grau rosa): Teich-Noten deckender */ /* Runde 28 (Prüfer r34, eigene Messung bestätigt: Glut-Mitte bei 8/25/50 pt L 169/124/106 gegen Referenz Thema 3 116 bis 131/72 bis 87/33 bis 46; Mondnacht-Körper Sättigung 0,62 bis 0,66 gegen 0,82 bis 0,97): Glut nach oben auf etwa die Hälfte abgedunkelt, Mondnacht satter und weniger durchscheinend */ if (th) { float mc = max(max(g.r, g.g), g.b); g *= mix(0.74 / max(1.0, mc * 0.85), 1.0, on * playZone); } if (gt) { bool og = col.g >= col.b * 1.2; float ek = exp(-max(0.0, yb - 6.0) / 20.0); vec3 body = (og ? (uLR > 0.5 ? vec3(1.0, 0.27, 0.02) * (0.44 + 0.4 * exp(-max(0.0, yb - 4.0) / 34.0)) * (1.0 + 0.18 * exp(-nx * nx * 6.0)) : vec3(1.0, 0.3, 0.025) * (0.2 + 0.35 * ek)) : vec3(1.0, 0.05, 0.11) * (0.24 + 0.1 * ek)) * (0.86 + 0.28 * cyl); float keep = max(on * max(playZone, 0.6), max(edge, rim * 0.55) * eF); g = mix(body, g, keep); if (!og) g *= mix(0.97, 1.0, on * playZone);   /* Runde 47 (Prüfer r53: Glut-Orange bei 25 pt Mitte/Seiten L 63 bis 81/85 bis 103, Referenz Thema 3 47 bis 69/59 bis 80, Vorschlag 15 L dunkler): Orange-Körper fällt nach oben steiler ab (0,2 + 0,35 statt 0,31 + 0,24), unten bleibt er gleich */   /* Runde 46 (Prüfer r52: Pink 20 bis 30 pt L 31 bis 33 #4F0A14, Referenz Thema 3 L 29/41/69 #59020F bis #A5192A, Vorschlag L 40 bis 45 bei 25 pt): Pink-Körper fällt nach oben flacher ab (0,24 + 0,1 statt 0,13 + 0,2) */   /* Runde 45 (Prüfer r51: Pink-Körper 10 bis 30 pt V 75 bis 82 #4B0C17, Referenz Thema 3 V 95 bis 134 #5F0211 bis #860E1D bei L 32 bis 52): Körper ein Drittel heller, die Helligkeit L bleibt im Referenzband */   /* Runde 42 (Prüfer r48: Pink 8/15 pt L 72 bis 76/53 bis 56, Referenz Thema 3 41 bis 45/38 bis 40): Pink-Körper deutlich dunkler */ alpha = mix(max(alpha, 0.96), alpha, keep); } float mhe = max(edge * 0.9, 1.0 - smoothstep(2.5, 6.0, yb)); if (uStyle < 1.5 && col.g >= col.b * 1.2) { float gl3 = dot(g, vec3(0.3, 0.59, 0.11)); g = mix(max(vec3(0.0), gl3 + (g - gl3) * 1.3) * vec3(1.0, 1.04, 1.0) * mix(0.64, 1.0, on * playZone), g, mhe); }   /* Runde 43 (Prüfer r49: Mondnacht-Orange bei 25/35 pt L 141/116 pastell #FF7B4E, Referenz Thema 7 102 bis 107/85 bis 106 #D0632C bis #DB6537): Körper dunkler und satter */ if (uStyle < 1.5 && col.b > col.r * 2.0) { float gl5 = dot(g, vec3(0.3, 0.59, 0.11)); g = mix(max(vec3(0.0), gl5 + (g - gl5) * 1.45) * vec3(0.55, 0.92, 1.0) * mix(0.85, 1.0, on * playZone), g, mhe); }   /* Runde 41 (Prüfer r47: Mondnacht-Unterkante 3 pt blau L 116 bis 126, Referenz Thema 7 205 bis 245 #98FAFB; Rand #377DC5 gegen #3FF4FD): Rand und die untersten 4 pt werden nicht mehr abgedunkelt */ if (th && col.b > col.g * 1.2) g *= 1.38 * mix(mix(1.0, 0.4, smoothstep(8.0, 46.0, yb)), 1.0, on * playZone);   /* Runde 52 (Prüfer 51: nicht klingende violette Teich-Noten 25/50 pt über der Unterkante 123 bis 131 / 102 bis 107, Referenz Thema 4 76 bis 110 / 43 bis 67): ab etwa 15 pt steiler abdunkeln, die untersten 10 pt bleiben */ if (th && col.g > col.b * 1.2) g *= mix(0.7 * mix(1.3, 0.4, smoothstep(8.0, 50.0, yb)) * (1.0 + 0.1 * smoothstep(0.2, 0.75, abs(nx))), 1.0, on * playZone);   /* Runde 46 (Prüfer r52, selbst am Referenzbild Thema 4 geprüft: grüne Noten leuchten unten und laufen nach oben dunkel aus wie Leuchtröhren; Mitte 8/25/50 pt Referenz 142/86/29, App 108 bis 116/90 bis 102/88 bis 111): Fuß heller, oben dunkel, Seiten kaum heller als die Mitte (Referenz Seiten 154/95/32); ersetzt den helleren Körper aus Runde 44 */   /* Runde 45 (Prüfer r51: der helle Fuß ist weg, Mitte 8/15/25 pt L 100/96/92, Referenz Thema 4 137/107/84, Vorrunde 210/140/107): die zusätzliche Absenkung unten in der Mitte wieder heraus, die weiche Grenze bleibt */ if (th && col.g > col.b * 1.2) { float lgT = dot(g, vec3(0.3, 0.59, 0.11)); g *= mix(min(1.0, mix(0.86, 0.58, smoothstep(2.0, 7.0, yb)) / max(0.01, lgT)), 1.0, max(on * playZone, edge * 0.4)); }   /* Runde 48 (Prüfer r54: Teich-Grün 3 pt über der Unterkante L 132, Referenz Thema 4 173 bis 230): die untersten 2 bis 7 pt dürfen heller werden */   /* Runde 44 (eigene Messung Standbilder: Unterkante 8 pt L 181 bis 215, Grün läuft bei #ACFF90 in die Sättigung; Referenz Thema 4 141): weiche Helligkeitsgrenze für wartende grüne Teich-Noten */   /* Runde 44 (Prüfer r50: Mitte 8/15/25 pt 140 bis 182/100 bis 125/82 bis 98, Seiten 105 bis 142/79 bis 98/63 bis 79, Körper 30 bis 70 pt L 62 #304A2B; Referenz Thema 4 Mitte 141/110/86, Seiten 146/113/89, Akkordnoten 89 bis 104 #476743 bis #54784C): unterste Punkte etwas leiser, Körper ab 25 pt anderthalbmal so hell, Seiten so hell wie die Mitte, die Note wirkt gefüllt statt gerahmt */   /* Runde 43 (Prüfer r49, mittlere Notenhälfte 8/15/25 pt 176 bis 186/127 bis 132/100 bis 104, Referenz Thema 4 154/117/91): wieder etwas leiser, das Querprofil bleibt flach */   /* Runde 42 (Prüfer r48: Grün neben der Mitte 8/15/25 pt 95 bis 116/69 bis 95/56 bis 80, Referenz Thema 4 136/105 bis 112/84 bis 86): Seiten heller, Mitte flacher */   /* Runde 38 (Prüfer r44 und eigene Messung Referenz Thema 4, Grün bei 8/15/25 pt L 130 bis 135/106 bis 117/82 bis 89, App 174 bis 211/143 bis 147/117 bis 121): Teich-Grün im Körper dunkler */ }   /* Runde 36 (Prüfer r42: Mondnacht-Blau #4981FF L 107 bis 125, Referenz Thema 6 #0E60DE/#076CE7 L 69 bis 90): Rot fast weg, satter, etwas dunkler */   /* Runde 36 (Prüfer r42: Violett #634D95 L 80 bis 91, Referenz Thema 4 #7E5EB3 L 112): noch heller */   /* Runde 35 (Prüfer r41: Teich-Violett bei 8/15/25 pt L 128/95/73 #685099, Referenz Thema 4 185/137/125 #9674DC; Grün passt): Violett ein Drittel heller */   /* Runde 34 (Prüfer r40: Mondnacht-Orange bei 15 bis 25 pt L 157 bis 191 #FFA98B/#FF7E55, Referenz Thema 6 L 117 bis 143 #C95533/#E67144): Körper ein Viertel dunkler und satter, außer beim Klingen */   /* Runde 33 (Prüfer r39: Pink bei 8/15/25 pt L 75 bis 82/60 bis 65/42 bis 53, Rand 157, Referenz Thema 3 37 bis 55/35 bis 47/30 bis 35, Rand 84 bis 135; lange Noten Rand bei 92 pt 1,4 x Mitte): Pink insgesamt 30 % dunkler außer beim Klingen, Orange-Körper oben voller, Rand läuft weiter aus */   /* Runde 32 (Prüfer r38: lange Glut-Noten wie leere Rahmen, innen L 36 bei 100 pt, Rand bei 25 pt 200 gegen innen 78; Pink bei 15 pt L 60 bis 69 gegen Referenz Thema 3 30 bis 50): Körper hält nach oben etwa L 40 bis 45, Rand läuft stärker aus, Pink ein Viertel dunkler */   /* Runde 31 (Prüfer r37 und eigene Messung Referenz Thema 3 bei 15 pt: Orange #A03604/#691D05, Pink #8F0910/#700413/#53060C, Sättigung 0,94 bis 0,98; App Orange braun #C86A2E, oben hohl, Pink #F6477A zu hell): Glut-Körper als tiefes, sattes Glas mit eigenem Verlauf und fast deckend, Rand, Unterkante und klingender Teil bleiben hell */   /* Runde 30 (Prüfer r36: Glut-Orange bei 8/25/50 pt L 165 bis 173/89 bis 162/71 bis 85 gegen Referenz Thema 3 108 bis 119/57 bis 75/25 bis 47, Pink passte): nur der orange Körper leiser, Rand und klingender Teil bleiben hell; Mondnacht-Verlauf steiler (Prüfer: 166/163 ohne Verlauf gegen 149 bis 161/100 bis 125) */   /* Runde 27b (eigene Messung mit festen Abständen nach dem Umbau: Teich-Grün bei 8/15/25 pt L 210/200/165 gegen Referenz Thema 4 L 130/110/85 bis Prüferwert 114 bis 140 bei 25 pt): ganzer Teich-Körper ein Viertel leiser, überhelle Stellen an der Unterkante weich begrenzt (sonst blieb Grün bei 255 hängen), beim Klingen voll */   /* Runde 27 (Prüfer r33, eigene Messung in festen Abständen: Teich bei 25 pt L 153 bis 169 gegen Referenz 114 bis 140, Mondnacht-Orange über dem blauen Grund braun #925A42 gegen #E86437, Glut siehe oben): Teich unten gedämpft und Verlauf erst ab 40 pt, Glut als dunkles Orangeglas mit hellem Rand und heller Unterkante wie Thema 3, Mondnacht deckender */   /* Runde 25 (Prüfer r31: Glasnoten zu hell und deckend, Teich Violett #9577D3 gegen Referenz Thema 4 #694F98 bis #7558A8, Grün #6CBE86 gegen #40593F, Mondnacht Blau #4F8EEF gegen Thema 6 #134EBC): Körper dunkler und durchscheinend, Rand, Unterkante und klingender Teil bleiben hell */   /* Runde 26 (Prüfer r32: Körper 60 pt über der Unterkante zu dunkel, Teich L 101 gegen Referenz L 130; eigene Messung Referenz Thema 4: unten L 120 bis 140, nach 50 bis 70 pt L 40): Abdunklung mit Verlauf, unten hell wie vorher, nach oben auslaufend */
  float ftk = max(ft, on * 0.85);   /* klingend leuchtet die ganze Note */
  if (uStyle > 3.5) { float kq = smoothstep(0.42, 1.0, ftk); g *= mix(0.8, 1.0, kq); float kmc = max(max(g.r, g.g), g.b); g *= mix(0.8 / max(1.0, kmc * 0.85), 1.0, max(kseam * 0.6, on * playZone));   /* Runde 28: Kristall-Körper weich begrenzt und leiser, Nähte und Klingen bleiben hell (die dunkleren Flächen allein senkten den Median kaum, weil die Farbe über 1 lag) */ alpha *= mix(0.9, 1.0, kq); }   /* Runde 21 (Prüfer r27: oben #643928 bis #72412E, Referenz #8A4935 bis #A8573F): Kristall oben heller */ else { g *= mix(0.82, 1.0, ftk); alpha *= mix((uStyle > 2.5 && uStyle < 3.5) ? 0.62 : 0.3, 1.0, ftk);   /* Runde 44 (Prüfer r50: Seerose scheint durch die grüne Teich-Note): im Teich oben deckender */ float gl0 = dot(g, vec3(0.3, 0.59, 0.11)); g = max(vec3(0.0), gl0 + (g - gl0) * mix(1.3, 1.0, ftk)); }   /* Runde 20 (Prüfer r26: Kristall oben #351F1F, Regel nie unter 50 % verletzt, weil Farbe und Deckkraft doppelt abgesenkt wurden; Teich und Mondnacht oben grau, Sättigung 0,22): Kristall oben jetzt etwa halb so hell wie unten; die anderen Themen blenden oben über die Deckkraft aus und behalten ihre Farbe */   /* Runde 19: Kristall oben durchscheinend wie Referenz Thema 5; Prüfer r25: lange Mondnacht-Noten oben bräunlich #794D3C, wirken nicht wie Glas: oben mehr Durchsicht statt dunkler Farbe */
  if (uStyle > 3.5 && col.b > col.r) { float gl4 = dot(g, vec3(0.3, 0.59, 0.11)); g = max(vec3(0.0), gl4 + (g - gl4) * 1.3) * mix(0.84, 1.0, on * playZone); }   /* Runde 43 (Prüfer r49: Kristall-Blau stumpf L 61 bis 80 #283D7C bis #384FA0, Referenz Thema 5 83 bis 86 #384EBD): wieder heller */   /* Runde 39 (Prüfer r45: Körper L 73 bis 82, Referenz Thema 5 60 bis 67): noch ein Achtel dunkler */   /* Runde 38 (eigene Messung, satte Blaupixel der Bühne: Referenz Thema 5 Median L 73 #2B46A9, App 82 bis 86 #3B51A9; Prüfer r44 ebenso zu hell): ein Zehntel dunkler und satter */   /* Runde 36 (Prüfer r42: jetzt #2C438C L 66 bis 68 zu dunkel, Referenz Thema 5 #3A53C7 L 88 bis 95; Prüfer r41 hatte die Referenz bei 75 bis 83 gemessen): Mitte zwischen beiden Runden */   /* Runde 35 (Prüfer r41: Kristall-Blau bei 15/25 pt L 107 bis 115/86 bis 101 #4F6ABD, Sättigung 0,59; Referenz Thema 5 L 75 bis 83 #3048AB, 0,75; Orange passt): Blau satter und etwas dunkler, außer beim Klingen */
  if (uStyle > 3.5 && col.r > col.b * 1.5) g *= mix(0.98 * (0.66 + 0.78 * ksh), 1.0, max(on * playZone, 1.0 - smoothstep(1.5, 4.0, yb)));   /* Runde 44 (Prüfer r50: Facetten flach, Quartilabstand im Körper 18 bis 39 gegen 44 bis 72; Orange 22 bis 70 pt L 95 bis 123 #8F5130 bis #BA6739, Referenz Thema 5 117 bis 126 #B85D3D bis #C06841): Flächen stärker gestaffelt und im Mittel ein Zehntel heller */   /* Runde 43 (Prüfer r49: überkorrigiert, Körper L 80 bis 96 gegen Referenz Thema 5 93 bis 121, Facetten flach, Quartilabstand 32 gegen 56 bis 80): heller und die Flächen stärker gestaffelt */   /* Runde 42 (Prüfer r48: Kristall-Orange Körper L 126 #BB6B3D, bei 8 pt 134 bis 159, Referenz Thema 5 78 bis 103 #783E31 bis #9F523D und 89 bis 115): Orange-Körper ein Fünftel dunkler, Unterkante und Klingen bleiben */
  if (uStyle > 3.5 && col.b > col.r) g = mix(g, vec3(0.52, 0.78, 0.99), (1.0 - smoothstep(2.0, 5.0, yb)) * 0.72 * (1.0 - on));   /* Runde 42 (Prüfer r48: Kristall-Blau 3 pt über der Unterkante 114 bis 124 #5175DE, Referenz 169 bis 190 #6FB6FA bis #8ECBFC): helle blaue Unterkante etwa 4 pt */
  if (ft < 0.999) g = mix(g, mix(col, vec3(1.0), 0.55), exp(-yb / 3.5) * ((uStyle > 2.5 && uStyle < 3.5) ? 0.3 : 0.45) * (1.0 - on));   /* Runde 49 (eigene Messung Notenmitte 3/8/25 pt: 134/125/75, nach dem ersten Schritt 154/131/76): Teich-Fuß 0,12 auf 0,3, und die Abdunklung der Teich-Note lässt die untersten 3 pt fast ganz aus (Halt 0,45 auf 2,0 mal bot, höchstens 1; vorher fraß die Abdunklung den hellen Fuß wieder auf) */   /* heller Kern 6 bis 8 pt an der Unterkante, dort steht der Name im Bild */
  if (mnS && col.g >= col.b) g *= mix(0.68, 1.0, max(on, 1.0 - smoothstep(3.0, 8.0, yb)));   /* Runde 45 (Prüfer r51: Mondnacht-Orange mittlere Hälfte 15/25 pt L 157/130, Referenz Thema 7 108 bis 129 / 87 bis 125): Körper wartender Noten ein Drittel dunkler (sichtbar wird davon etwa ein Fünftel, der Rest kommt aus dem Bloom), die helle Unterkante und klingende Noten bleiben (sonst wurde der obere Teil klingender Noten braun #773E30) */
  if (mnS) { bool mb = col.b > col.r * 2.0; g = mix(g, mb ? vec3(0.22, 0.86, 1.0) : vec3(1.0, 0.86, 0.62), (0.8 * (1.0 - smoothstep(2.0, 5.5, yb)) + 0.12 * exp(-yb / 9.0)) * (1.0 - (mb ? 0.6 : 0.95) * on));   /* Runde 54 (Prüfer r60 A2, eigene Ebenenprüfung: ohne Notenebene Mondnacht-Kern 3 pt über der Linie 13 auf 6,5 pt): der helle Cremefuß oranger Noten verschwindet beim Klingen fast ganz, sonst wird er mit Linie und Funken zum weißen Fleck */
    g = mix(g, mb ? vec3(0.96, 1.0, 1.0) : vec3(1.0, 0.97, 0.9), (1.0 - smoothstep(0.8, 2.4, yb)) * 0.92 * (1.0 - 0.6 * on)); }   /* Runde 42 (Prüfer r48: hellste Zeile 179 #83BEFF, Referenz Thema 7 253; 3 pt darüber #62A6FF gegen #29DFFD): Unterkante 1 bis 2 pt weiß, darüber sattes Türkis */   /* Runde 41 (Referenz Thema 6 und 7: Mondnacht-Noten mit fast weißer, leicht türkiser bzw. hellorange Unterkante, 3 pt L 205 bis 247): helle Unterkante etwa 4 pt hoch */
  if (mnS && col.b > col.r * 2.0) { float sdk = smoothstep(0.42, 0.8, abs(nx)), fy = vP.y * 0.085 - uTime * 0.6 + vInfo.w * 4.0;
    float fd = exp(-pow((abs(nx) - 0.7 - 0.1 * sin(fy + sign(nx) * 1.7) - 0.04 * sin(fy * 2.7 + 1.3)) / 0.07, 2.0)) * (0.55 + 0.45 * noise(vec2(vP.y * 0.05 + vInfo.w * 9.0 + sign(nx) * 3.0, uTime * 0.3)));
    float sk = (sdk * 1.3 + fd * 0.55) * (1.0 - on * playZone) * smoothstep(3.0, 7.0, yb) * mix(0.5, 1.0, ft);
    g = mix(g, mix(vec3(0.42, 0.9, 1.0), vec3(0.85, 1.0, 1.0), fd * 0.6), clamp(sk, 0.0, 0.95)); alpha = mix(alpha, max(alpha, 0.95), clamp(sk, 0.0, 1.0) * 0.85); }   /* Runde 49 (Prüfer r55: Mondnacht-Blau ohne hellen Glasrand, Notenseiten 25 pt über der Unterkante L 98 bis 104, Referenz Thema 7 152 bis 158, die Mitte passt): türkiser Glasrand über die äußeren Viertel, darin je Seite ein feiner Lichtfaden, der langsam pendelt; die Mitte bleibt tiefblau */   /* Runde 50 (eigene Messung nach Runde 49: Seiten 137 gegen Referenz 152 bis 158): Rand etwas heller und kräftiger (Türkis 0,34/0,86 auf 0,42/0,9, Stärke 1,0 auf 1,3, Randzone ab 42 statt 45 % der halben Breite) */
  /* Runde 43 (Prüfer r49: Mondnacht-Orange-Körper zu hell und pastell): die Mitte der orangen Mondnacht-Note strahlt weniger in den Bloom; Runde 44 (eigene Messung: Teich-Grün 8 pt über der Unterkante L 160 bis 210 trotz Grenze in der Note, der Rest kommt aus dem Bloom): grüne Teich-Note mit leiserer Mitte und Unterkante im Bloom */
  if (mnS && col.g >= col.b) { float lS = dot(g, vec3(0.3, 0.59, 0.11)); float kS = (1.0 - edge) * smoothstep(4.0, 9.0, yb) * (1.0 - on * playZone); g = mix(g, max(vec3(0.0), lS + (g - lS) * 1.5) * vec3(1.0, 1.1, 0.8), kS); alpha = mix(alpha, max(alpha, 0.86), kS); }   /* Runde 47 (Prüfer r53: satt-helle Pixel Mondnacht 8,5 % gegen Thema 6/7 23 bis 28 %; eigene Messung Orange-Körper 30 bis 100 pt #8F5744 Sättigung 0,56, Referenz Thema 7 #D0632C bis #DB6537 Sättigung 0,8): Körper bei gleicher Helligkeit satter und oben weniger durchscheinend, sonst mischt sich der blaue Grund zu Grau */
  /* Runde 51 (Prüfer 50: Bühnenpixel über L 220 nur 0,17 bis 0,48 %, Referenz 0,5 bis 2 %): Spitzlicht, die Unterkante und der Glasrand unten kurz voll weiß, ein Glanzpunkt wandert langsam den Rand hinauf; nur dünne Linien, keine weißen Flächen (Glut und Klassik unverändert) */
  /* Runde 52 (Prüfer r58 A1: im Teich hält die Note ab 25 pt mehr eigenes Licht, Abfall flacher, Ziel bei 50 pt etwa L 95; steht oben in vg) */
  /* Runde 52 (Prüfer r58 A2 und Video: satt-hell 220 bis 120 pt über der Linie Mondnacht 2,8 bis 3,3 % gegen Thema 6/7 8,5 bis 11,4, Kristall 2,8 bis 4,0 gegen 5,2; im Video leuchten die Noten auf ganzer Länge): lange Noten bekommen ab etwa 30 pt über der Unterkante einen satten Lichtkern in Notenfarbe über die mittlere Breite, wie eine Leuchtröhre; bis 25 pt bleibt alles wie bisher */
  if (uStyle > 2.5 && uStyle < 3.5) { float mWT = min(g.r, min(g.g, g.b)), capT = mix(0.58, 1.0, exp(-nx * nx * 9.0)); g -= vec3(max(0.0, mWT - capT) * on * (1.0 - smoothstep(6.0, 16.0, yb))); }   /* Runde 55 (Prüfer r61 A1: Teich-Anschlag weiß, fast weiß 3 pt über der Linie bei Einzeltreffern 22 bis 31 pt, Akkord C, E, A in teich_6 ein Block von 55 pt, Referenz Thema 4 höchstens 15, meist unter 5; eigene Ebenenprüfung am angehaltenen Anschlag: ohne Notenebene, Stern, Linie und Funken 0 pt, ohne Stern, Linie und Funken noch 12,5 bis 13 pt, also ist der klingende Teich-Notenfuß selbst über die ganze Breite fast weiß): im Fuß der klingenden Teich-Note bleibt nur die Mitte (etwa ein Drittel der Breite) fast weiß, daneben wird nur der Weißanteil abgezogen, die Notenfarbe bleibt */
  if (uBloom < 0.5 && uStyle > 2.5 && uStyle < 3.5) { float lkT = smoothstep(22.0, 48.0, yb) * (0.15 + 0.2 * pow(cyl, 1.5)) * (1.0 - on * playZone); g = mix(g, col * 0.7, lkT); }   /* erste Fassung (0,3 bis 0,65) gab bei 50 pt Grün L 118, Ziel etwa 95 */   /* Runde 52 (Prüfer r58 A1: lange Teich-Noten wirken als leere Rahmen, Mitte 50 pt über der Unterkante L 45 bis 60 gegen Thema 4 94 bis 104): ab 25 pt füllt sich die Röhre mit eigenem Licht in Notenfarbe, zur Mitte etwas mehr; bis 25 pt bleibt alles */
  if (uBloom < 0.5 && (mnS || uStyle > 3.5)) { float lk = smoothstep(30.0, 65.0, yb) * pow(cyl, 2.0) * (1.0 - on * playZone) * (mnS ? 0.45 : 0.3); g = mix(g, mix(col, vec3(1.0), 0.18) * 1.05, lk); alpha = mix(alpha, max(alpha, 0.92), lk); }
  if (uBloom < 0.5 && uStyle > 0.5) { bool gS = uStyle > 1.5 && uStyle < 2.5; float rimS = smoothstep(0.9, 1.3, -d) * (1.0 - smoothstep(2.3, 2.9, -d)), gy = fract(uTime * 0.23 + vInfo.w * 0.37 + vCol.r * 0.5) * min(vS.y, 90.0);
    float sl = max(smoothstep(0.9, 1.3, yb) * (1.0 - smoothstep(2.2, 2.8, yb)), gS ? 0.0 : rimS * max(1.0 - smoothstep(28.0, 40.0, yb), exp(-pow((yb - gy) / 16.0, 2.0)) * smoothstep(0.5, 0.85, abs(nx)))) * (1.0 - on) * (gS ? 0.8 : 1.0);   /* innen direkt neben der dunklen Trennkante, sonst frisst die Kantenglättung das Weiß */
    g = mix(g, vec3(2.6), clamp(sl, 0.0, 1.0)); alpha = mix(alpha, 1.0, clamp(sl, 0.0, 1.0)); }   /* Runde 52 (Prüfer 51: L über 220 auf der Bühne Glut 0,25, Mondnacht 0,41, Teich 0,57, Kristall 0,38 % gegen Thema 3 0,48, Thema 6 und 7 1,55 / 2,24, Thema 4 1,77, Thema 5 1,42 %; eigene Prüfung: der Mischdurchgang teilt Weiß plus farbigen Bloom durch den hellsten Kanal, aus Weiß wurde Notenfarbe): das Spitzlicht ist überhell (2,6, die Puffer sind Halbfloat), dann bleibt es nach dem Mischen weiß; Glasrand der untersten 10 pt, Unterkante und wandernder Glanzpunkt; Glut nur die Unterkante, etwas leiser */
  if (uBloom > 0.5) g = col * (0.05 + 0.3 * s + 0.3 * edge + (uStyle > 1.5 && uStyle < 2.5 ? 0.06 : (uStyle > 2.5 && uStyle < 3.5 && col.g > col.b * 1.2 ? 0.05 : 0.15)) * bot + 0.4 * on * playZone + (uStyle > 3.5 ? 0.1 : (uStyle > 1.5 && uStyle < 2.5 ? 0.12 : (uStyle > 0.5 && uStyle < 1.5 && col.g >= col.b * 1.2 ? 0.16 : (uStyle > 2.5 && col.g > col.b * 1.2 ? 0.12 : 0.34)))) * exp(-nx * nx * 12.0)) * (1.0 - fog) * (0.35 + 0.65 * smoothstep(2.0, 7.0, vP.y)) * max(ft, on) * ((uStyle > 2.5 && uStyle < 3.5) ? mix(1.0, 0.4, on) : 1.0);   /* Runde 39: die klingende Teich-Note strahlt weniger in den Bloom (grüner Hof zu breit) */   /* Runde 18: Bloom folgt dem Lichtverlauf */   /* Runde 17: das obere Ende strahlt kaum in den Bloom, sonst füllt der Schein die Fuge zur Note darüber */   /* Runde 6: Noten strahlen nur noch wenig in den Bloom, sonst breite Lichtglocken statt knackiger Neonröhren wie im Video */
  if (uBloom > 0.5 && mnS) g = mix(g, vec3(0.92, 0.3, 0.12) * dot(g, vec3(0.3, 0.59, 0.11)) / 0.617 * 0.62, 0.8 * on * playZone * smoothstep(0.15, 0.45, col.r - col.b) * smoothstep(4.0, 14.0, yb));   /* Runde 53 (Prüfer r59: Mondnacht-Hof 8 bis 22 pt neben orangen Noten Median #E5906F bis #F8A283, L 171 bis 185, Sättigung im hellsten Viertel 0,37, Referenz Thema 6 #793B3C L 78, 0,57; lachsfarbener Nebel in den Fugen): der Bloom klingender oranger Noten tiefes Rotorange und gut ein Drittel dunkler, so färbt er die Fugen nicht mehr lachsfarben */   /* Runde 52 (Prüfer 51: Hof lachsrot statt goldorange): der Bloom klingender oranger Mondnacht-Noten ist goldorange, die Note selbst bleibt */   /* Runde 52 (Prüfer r58: Hof pastell #D7956A, Sättigung 0,51; Referenz Thema 6 #E26A40, 0,72): sattes Orange statt Gold */
  if (uBloom > 0.5 && uStyle > 2.5 && uStyle < 3.5 && col.b > col.g * 1.2) g *= mix(mix(1.0, 0.4, smoothstep(8.0, 46.0, yb)), 1.0, on * playZone);   /* Runde 52: der Bloom der violetten Teich-Note folgt dem steileren Verlauf */
  if (uLR > 0.5 && uBloom > 0.5 && ((uStyle > 0.5 && uStyle < 1.5) || uStyle > 3.5)) g *= mix(1.0, 0.55, on);   /* 14.12.: dasselbe im Leuchten-Durchgang */
  if (uNG > 0.0) { if (uBloom > 0.5) g *= 1.0 + uNG * (0.25 + 0.2 * on); else g += col * uNG * 0.22 * exp(-nx * nx * 16.0) * max(ft, on) * (1.0 - fog); }   /* 13.12. Folgepaket: heller Kern in der Notenfarbe und mehr Leuchten, die Farbe selbst bleibt */
  if (uLR > 0.5 && uBloom < 0.5 && uStyle > 3.5) {   /* 14.12. Kristall-Facetten sichtbar (Referenz Thema 5: Flächen von dunklem bis hellem Bernstein bzw. Tiefblau, helle Schnittkanten); vorher lief vor allem das Blau über 1 und wurde flach */
    float fz = (1.0 - on * playZone) * smoothstep(3.0, 8.0, yb), fm = col.b > col.r ? mix(0.42, 1.3, smoothstep(0.1, 0.9, ksh)) : mix(0.68, 1.1, smoothstep(0.1, 0.95, ksh));   /* Runde 2 (Blindprüfer: wirkt wie Risse, Blau fast ohne Facetten): Orange weicher gestaffelt, Blau kräftiger */
    g = min(g, vec3(1.1)); g *= mix(1.0, fm * (col.b > col.r ? 0.78 : 0.95), fz);
    g = mix(g, mix(col, vec3(1.0), 0.55), clamp(kseam, 0.0, 1.0) * 0.62 * fz);   /* Schnittkanten hell statt dunkel */
  }
  if (uLR > 0.5 && uBloom < 0.5 && uStyle > 0.5 && uStyle < 1.5) {   /* 14.12. Mondnacht-Glasröhren (Referenz Thema 7, Blindprüfer: undurchsichtige Balken): Körper durchscheinend, zwei gewundene helle Lichtfäden, heller Glasrand; Fuß mit Buchstabe bleibt fest */
    float inr = (1.0 - edge) * (1.0 - smoothstep(0.55, 0.9, abs(nx))) * smoothstep(7.0, 16.0, yb) * (1.0 - on * playZone);
    float ph = vP.y * 0.055 - uTime * 1.1 + vInfo.w * 3.7, t1 = 0.5 + 0.3 * sin(ph), t2 = 0.5 + 0.3 * sin(ph + 3.14159);
    float th = (exp(-pow((u - t1) / 0.045, 2.0)) * (0.6 + 0.4 * cos(ph)) + exp(-pow((u - t2) / 0.045, 2.0)) * (0.6 - 0.4 * cos(ph))) * smoothstep(4.0, 9.0, yb);
    g = mix(g, g * 0.72, inr * 0.5);
    g = mix(g, mix(col, vec3(1.0), col.b > col.r ? 0.72 : 0.55), clamp(th * 0.8, 0.0, 1.0));
    g = mix(g, mix(col, vec3(1.0), 0.6), smoothstep(0.62, 0.95, abs(nx)) * 0.45 * smoothstep(3.0, 8.0, yb) * (1.0 - on * playZone));
    alpha = mix(alpha, 0.52, inr * (1.0 - clamp(th, 0.0, 1.0))); }
  if (uLR > 0.5 && uBloom < 0.5 && uStyle > 1.5 && uStyle < 2.5) {   /* 14.12. Glut-Glasnoten (Masterprompt „klare Glasnoten“, Referenz Thema 3): schmaler Glanzstreif links über die ganze Länge, oben eine helle Glaskappe */
    float gx = smoothstep(0.13, 0.18, u) * (1.0 - smoothstep(0.24, 0.3, u)) * smoothstep(3.0, 9.0, vP.y) * smoothstep(3.0, 10.0, yb) * mix(0.55, 1.0, exp(-max(0.0, yb - 10.0) / 60.0));
    float cap = exp(-max(0.0, vP.y - 1.5) / 2.2) * smoothstep(0.0, 0.25, cyl) * step(10.0, vS.y);
    g = mix(g, mix(col, vec3(1.0), 0.75), clamp(gx * 0.3 + cap * 0.45, 0.0, 1.0) * (1.0 - on * playZone)); }
  if (uNT > 0.5 && uBloom < 0.5) {   /* 15.12. Noten wie im Vorbild (nt15, Blindprüfer: innen dunkel, Vorbild innen hell mit hellem Kern): heller Lichtkern über die mittlere Breite auf ganzer Länge, Rand bleibt satt */
    float wz = (1.0 - on * playZone) * smoothstep(2.5, 7.0, yb), kx = exp(-nx * nx * (uStyle > 3.5 ? 2.2 : 3.2)), ky = mix(0.62, 1.0, exp(-max(0.0, yb - 10.0) / max(60.0, vS.y * 0.7)));
    bool kr = uStyle > 3.5, mo = uStyle > 0.5 && uStyle < 1.5, glS = uStyle > 1.5 && uStyle < 2.5;
    vec3 hc = mix(col, vec3(1.0, 0.96, 0.88), glS ? 0.32 : (mo ? 0.26 : 0.18)) * (glS ? 1.18 : 1.08);
    if (kr) { float fl = mix(0.42, 1.4, smoothstep(0.05, 0.95, ksh)); hc = col * fl + vec3(0.9, 0.95, 1.0) * smoothstep(0.84, 0.97, ksh) * 0.45; }   /* Kristall: geschliffene Flächen, jede gleichmäßig in ihrer eigenen Helligkeit, einzelne blitzen auf */
    float kk = clamp(kx * ky * (kr ? 0.85 : (glS ? 0.78 : 0.7)), 0.0, 1.0) * wz;
    g = mix(g, hc, kk); alpha = mix(alpha, max(alpha, kr ? 0.96 : 0.9), kk); if (kr) g = mix(g, mix(col, vec3(1.0), 0.6), clamp(kseam, 0.0, 1.0) * 0.5 * wz); }   /* Blind 15.12.: große Flächen wirkten wie Plastik, die feinen Facetten bleiben, nur heller */
  if (uNT > 0.5 && uNS > 0.5 && uBloom < 0.5 && uStyle > 3.5 && col.r > col.b) { float fz = (1.0 - on * playZone) * smoothstep(3.0, 8.0, yb), ks2 = clamp(kseam, 0.0, 1.0), lg = dot(g, vec3(0.3, 0.59, 0.11)); g = mix(g, lg * vec3(1.45, 0.86, 0.42), 0.7 * fz); g *= mix(1.0, mix(0.5, 1.0, ks2) * mix(0.75, 1.25, smoothstep(0.1, 0.95, ksh)), fz); g = mix(g, vec3(1.0, 0.82, 0.5) * 1.2, ks2 * 0.7 * fz); }   /* 15.12. Kristall mit nsArt (Blindprüfer Runde 2: Vorbild Thema 5 dunkler, durchsichtiger Bernstein mit hellen Zelllinien, der gemalte Flammenstreifen las sich als Lava oder Milchglas): links statt Streifen die Facetten, Flächen etwas dunkler, Zelllinien hell */
  float covK = 1.0, emK = 1.0;
  if (uNT > 0.5) {   /* 15.12. ein Lichtkörper (Blindprüfer, Vorbild Thema 3, 5, 7): heiße helle Unterkante, leuchtender Rand statt dunkler Kontur, nach oben durchsichtig, die Lichtspur setzt nahtlos an */
    float wv = 1.0 - on * playZone, tl = clamp(min(vS.y * 0.5, vS.x * 2.6), 8.0, 160.0), fT = 1.0 - smoothstep(0.0, tl, vP.y);
    if (uBloom < 0.5) {
      float rB = (1.0 - smoothstep(0.4, 2.0, -d)) * (1.0 - 0.8 * fT), hB = exp(-max(0.0, yb - 1.0) / max(5.0, vS.x * 0.22));
      g = mix(g, mix(col, vec3(1.0), 0.5) * 1.3, clamp(rB * 0.85, 0.0, 1.0) * wv);
      g = mix(g, mix(col, vec3(1.0, 0.97, 0.9), 0.62) * 1.35, clamp(hB * 0.75, 0.0, 1.0) * wv);
    }
    covK = mix(1.0, 0.12, fT * wv) * mix(1.0, 0.8, smoothstep(10.0, 32.0, yb) * wv); emK = mix(1.0, 0.6, fT * wv);
  }
  if (uNT > 0.5 && uBloom > 0.5) g *= 1.0 + 0.45 * (1.0 - on * playZone) * exp(-nx * nx * 3.0);   /* breiteres eigenes Leuchten im vorhandenen Leuchten-Durchgang */
  if (uNS > 0.5 && !(uNT > 0.5 && uStyle > 3.5 && col.g >= col.b * 1.2)) {   /* Kristall links: Facetten statt Streifen (siehe oben) */   /* 15.12. gemalte Notenstreifen aus Marvins Bild-KI (Einstellung nsArt, aus): links die Farbe der linken Hand, rechts die der rechten; unten eine Notenbreite fest (heiße Kante), der Rest gestreckt, oben läuft das Bild aus; Schwarz wirkt als durchsichtig */
    float lh = col.g >= col.b * 1.2 ? 0.0 : 0.5, ybS = max(0.0, vS.y - vP.y), capS = min(vS.x, vS.y * 0.3), Ln = smoothstep(4.0, 8.0, vS.y / max(1.0, vS.x));
    float vb = mix(0.7, 0.833, Ln), vt = mix(0.2, 0.0, Ln), tv = ybS < capS ? 1.0 - (1.0 - vb) * ybS / capS : vb - (vb - vt) * (ybS - capS) / max(1.0, vS.y - capS);   /* Blind 15.12. (kurze Noten zeigten nur den feurigen unteren Teil): unten die heiße Kante, darüber der Mittelteil des Bildes mit Facetten oder Fäden, lange Noten zeigen das ganze Bild */
    vec3 tx = texture2D(uNSt, vec2(lh + clamp(vP.x / max(1.0, vS.x), 0.02, 0.98) * 0.5, clamp(tv, 0.003, 0.997))).rgb;
    tx *= mix(1.0, smoothstep(0.0, min(vS.x * 1.6, vS.y * 0.4), vP.y), 1.0 - smoothstep(4.5, 6.0, vS.y / max(1.0, vS.x)));
    if (uNT > 0.5 && lh < 0.25 && (uStyle > 3.5 || (uStyle > 0.5 && uStyle < 1.5))) {   /* 15.12. (Blindprüfer: linke Streifen in Kristall und Mondnacht wirken wie Lava oder Feuer): Kristall heller Bernstein wie klares Glas, Mondnacht helle Seidenbänder in Bernstein; Kanten und Lichter bleiben, das satte Rot geht weg */
      float lt = dot(tx, vec3(0.3, 0.59, 0.11)), kr2 = uStyle > 3.5 ? 1.0 : 0.0;
      vec3 amb = kr2 > 0.5 ? (pow(vec3(lt), vec3(1.6)) * vec3(1.0, 0.56, 0.36) * 1.05 + vec3(1.0, 0.86, 0.66) * smoothstep(0.62, 0.92, lt) * 0.9) : pow(vec3(lt), vec3(0.8)) * vec3(1.0, 0.74, 0.44) * 1.25;   /* Kristall (Blindprüfer 15.12. Runde 2: Vorbild dunkler, durchsichtiger Bernstein, Mittel etwa 139/78/56, mit hellen Zellkanten; milchig hell war flach): dunkler Grund, nur die hellen Linien des Streifens bleiben hell */
      float bk = 1.0 - 0.75 * kr2 * on * (1.0 - smoothstep(4.0, 34.0, yb));   /* Kristall: am klingenden Fuß bleibt das satte Glas, sonst wird er mit Stern und Schein zum weißen Fleck (Blindprüfer 15.12.) */
      tx = mix(tx, amb, mix(0.5, 0.85, kr2) * bk) + vec3(1.0, 0.92, 0.8) * smoothstep(0.55, 0.95, lt) * mix(0.25, 0.1, kr2) * bk;
    }   /* kurze Noten laufen oben weich aus statt hart abgeschnitten */
    float pz = on * playZone;
    if (uBloom > 0.5) g = tx * (0.3 + 0.5 * pz) * (1.0 - fog);
    else g = mix(tx * 1.04, min(vec3(1.6), mix(tx, vec3(1.0), 0.35) * 1.3), pz) * (1.0 - fog * 0.6);
    covK = clamp(max(max(tx.r, tx.g), tx.b) * 1.1, 0.0, 1.0) * (uStyle > 0.5 && uStyle < 1.5 ? 0.55 : (uStyle > 3.5 && uNT > 0.5 ? 0.75 : 1.0)); covK = max(covK, pz); emK = 1.0; alpha = 1.0;   /* Mondnacht: durchsichtige Röhre, das Licht bleibt */
  }
  if (uV2 > 0.5 && uStyle > 3.5 && uBloom < 0.5) {   /* Blindset 9 (17.12.): Kristall-Risse wirkten kaputt (dunkle Zellen mit hellen Rissen, Blau als Flammenfleck); Referenz Thema 5: durchscheinendes Glas, große Flächen (etwa 2 je Breite), feine helle Linien, leuchtender Rand, helle Unterkante */
    float pzK = on * playZone, wK = (1.0 - pzK) * smoothstep(2.0, 6.0, yb);
    vec3 fq = facet3(vec2(vP.x / max(12.0, vS.x * 0.72), vP.y / max(18.0, vS.x * 1.15)) + vec2(vInfo.w * 3.1, 1.7));
    float cL = mix(0.7, 1.1, fq.y) + 0.14 * clamp(fq.z, -1.0, 1.0) + 0.2 * smoothstep(0.35, 0.0, fq.x);
    vec3 bK = col * (0.52 + 0.36 * smoothstep(0.3, 1.0, abs(nx))) * cL;
    bK = mix(bK, mix(col, vec3(1.0), 0.4) * 1.1, 0.45 * exp(-max(0.0, yb - 2.0) / max(6.0, vS.x * 0.7)));
    bK = mix(bK, mix(col, vec3(1.0), 0.5) * 1.2, (1.0 - smoothstep(0.0, 0.06, fq.x)) * 0.6);
    bK = mix(bK, mix(col, vec3(1.0), 0.5) * 1.3, (1.0 - smoothstep(0.4, 2.2, -d)) * 0.85);
    g = mix(g, bK, wK); covK = mix(covK, 0.85, wK); emK = mix(emK, 1.0, wK); alpha = mix(alpha, 1.0, wK); }
  if (uKG > 0.5 && uStyle > 3.5 && uBloom < 0.5) {   /* Paket B Runde 6 (17.12., Schalter kgl): Prüfer nannten das Zellmuster der Kristall-Noten kaputt oder rissig; Referenz Thema 5: klares Glas, wenige große Facetten, heller Kern, weiche Kante, kein Wabenmuster */
    float wG = (1.0 - on * playZone) * smoothstep(2.0, 6.0, yb);
    vec3 fg = facet3((uLR > 0.5 ? vec2(vP.x / 18.0 + vP.y * 0.012, vP.y / 27.0) : vec2(u * 0.68 + yw * 0.05, yw * 0.42)) + vec2(vInfo.w * 3.1, 0.0));   /* Runde 6e (Blindrunde 4, 2 von 2 Prüfern: ohne die alten Facetten fehlt der Kristall; Fehler waren die dunklen Säume neben den Nähten): dieselben Zellen wie 6.6.17, nur anders schattiert */
    float fs = mix(0.7, 1.24, fg.y);   /* jede Fläche flach in ihrer eigenen Helligkeit, ohne Verlauf in der Zelle, daher kein dunkler Saum an der Naht */   /* Runde 6d (Blindrunde 3, beide Prüfer: jede Fläche eine eigene flache Helligkeit etwa ±18 %, Zellen 2 bis 3 mal größer, keine Verläufe in der Zelle) */   /* Runde 6c (Blindprüfer: dunkle Zellen wirken wie Flecken): Flächen nur heller, nie dunkler */   /* Runde 6b (2 Blindprüfer: helle Nahtlinien lesen sich als Waben oder Risse): Flächen nur über Helligkeitsstufen, keine Linien */
    float cx = exp(-nx * nx * 3.2), fb = exp(-max(0.0, yb - 2.0) / max(8.0, vS.x * 1.1)), fu = mix(1.0, 0.72, smoothstep(vS.x * 2.0, vS.x * 7.0, yb));
    vec3 cA = col.r > col.b ? mix(col, vec3(1.0, 0.58, 0.2) * max(col.r, 0.6), 0.45) : col;   /* warme Hand: Bernstein statt Lachs wie Referenz 5 */
    vec3 gG = pow(clamp(cA, 0.0, 1.0), vec3(1.6)) * 0.72 * fs * mix(1.0, 0.62, smoothstep(vS.x * 1.5, vS.x * 6.0, yb));   /* satter, durchsichtiger Bernstein innen (Referenz Mittel etwa 139/78/56), hell nur Kern, Nähte, Rand und Fuß */
    gG = mix(gG, mix(cA, vec3(1.0, 0.97, 0.92), 0.4) * 1.05, clamp(cx * 0.42 * fu * mix(1.0, 0.55, smoothstep(vS.x * 1.0, vS.x * 5.0, yb)), 0.0, 1.0));
    gG = mix(gG, mix(cA, vec3(1.0, 0.97, 0.9), 0.55) * 1.3, fb * 0.55);
    gG = mix(gG, mix(cA, vec3(1.0), 0.35) * 1.25, (1.0 - smoothstep(0.5, 4.5, -d)) * 0.7);
    float fk = (1.0 - fb) * mix(1.0, 0.35, smoothstep(vS.x * 3.0, vS.x * 9.0, yb));   /* Facetten im Schweif nach oben ausblenden */
    gG *= mix(1.0, fs, fk);
    gG = mix(gG, mix(cA, vec3(1.0), 0.45) * 1.1, (1.0 - smoothstep(0.0, 0.05, fg.x)) * 0.5 * fk + (1.0 - smoothstep(0.0, 0.22, fg.x)) * 0.1 * fk);   /* Naht hell und leuchtend mit weichem hellem Hof statt dunklem Saum */   /* Kante zwischen Flächen nur als Hauch (Prüfer: höchstens 10 bis 15 %) */
    gG *= mix(1.0, 0.55, smoothstep(vS.x * 1.2, vS.x * 5.0, yb));   /* unten hell, nach oben dunkel auslaufend wie Referenz 5 */   /* Flächen über allem außer dem hellen Fuß, damit Kern und Rand sie nicht zudecken */
    g = mix(g, gG, wG); covK = mix(covK, 0.82, wG); emK = mix(emK, 1.0, wG); alpha = mix(alpha, 1.0, wG); }
  if (uV2 > 0.5 && uStyle < 3.5) g = mix(g, mix(col, vec3(1.0), 0.5), exp(-nx * nx * 9.0) * 0.32 * smoothstep(3.0, 9.0, yb) * (1.0 - on * playZone));   /* Paket B 17.12. (Blindmessung PR 62: Ziel heller Kern; Kristall-Facetten: größere Splitter in Runde 3 wieder zurück auf die klareren Flächen von 6.6.16, Blindmessung Runde 3) */
  g += (hash(gl_FragCoord.xy) - 0.5) * 0.02;
  if (uFS > 0.5 && uStyle > 0.5 && uStyle < 1.5 && on > 0.5) { float shf = exp(-nx * nx * 10.0) * mix(0.35, 1.0, exp(-max(0.0, yb) / max(8.0, vS.x * 1.5))); covK *= 0.2; g = mix(g * 0.22, mix(col, vec3(1.0), 0.2) * 0.75, shf * 0.6); }   /* 15.12. Feinschliff (3 Prüfer: beim Anschlag bleibt die Notenhülle als dunkler Kasten stehen, im Vorbild löst sie sich in Stern und Lichtschaft auf): klingende Note fast durchsichtig, innen ein Lichtschaft */
  if (uSB > 0.5) { float sbz = on * playZone * (1.0 - smoothstep(vS.x * 0.3, vS.x * 1.4, yb)); emK *= 1.0 - 0.6 * sbz; }   /* 15.12. ls15 (Ebenenprüfung: ohne Notenebene ist der Strahlenstern klar, der helle klingende Notenfuß überstrahlt ihn): Fuß der klingenden Note dunkler */
  if (uLS > 0.5) { float tfL = smoothstep(0.0, min(vS.x * 1.8, vS.y * 0.45), vP.y); emK *= tfL; covK *= tfL * tfL; if (uStyle > 3.5) covK *= mix(0.6, 1.0, 1.0 - smoothstep(vS.x * 0.8, vS.x * 1.8, yb));
    float rimL = uFS * exp(-pow((-d - 0.9) / 0.5, 2.0)) * (1.0 - on) * smoothstep(2.0, 6.0, yb), hol = smoothstep(0.25, 0.85, abs(nx));   /* Feinschliff 15.12. (3 Prüfer: Röhre gefüllt statt hohles Glas mit heller Randlinie) */
    g = mix(g, mix(col, vec3(1.0), 0.4) * 1.15, clamp(rimL * 0.45, 0.0, 1.0)); covK *= mix(uFS > 0.5 ? (uStyle < 1.5 ? 0.5 : 0.72) : 1.0, 1.0, max(hol, 1.0 - smoothstep(vS.x * 0.6, vS.x * 1.4, yb))); }   /* 15.12. ls15: oben keine Kappe, die Note geht in ihre Lichtsäule über (Vorbild: lange Säulen ohne Oberkante) */
  if (uV2 > 0.5) { float ey = min(vP.y, vS.y - vP.y), dl = 1.0 - smoothstep(0.6, 1.6, ey); g *= 1.0 - 0.8 * dl; emK *= 1.0 - 0.7 * dl; covK = max(covK, 0.85 * dl); }   /* Prüfer 17.12.: dunkle Linie an Anfang und Ende jeder Note, damit aufeinanderfolgende Töne auf derselben Taste getrennt bleiben (die 2-px-Lücke schließt der Bloom) */
  gl_FragColor = vec4(g * aa * alpha * emK, aa * alpha * covK);
}`;

/* ---------- Runde 6 (Video-Messlatte): nasse Spiegelung der Noten im Boden unter der Klaviatur ---------- */
/* nutzt die Notenpuffer mit: jede Note wird an der Linie gespiegelt, gestaucht, wellig und unscharf */
const VERT_NREFL = `
attribute vec4 aRect; attribute vec3 aCol; attribute vec4 aInfo;
uniform float uKT, uKB, uSq, uPadR;
varying vec2 vP; varying vec2 vS; varying vec2 vScr; varying vec3 vCol; varying float vOn;
void main(){
  float dn = max(0.0, uKT - (aRect.y + aRect.w)), df = uKT - aRect.y;
  vec2 o = vec2(aRect.x, uKB + dn * uSq), s = vec2(aRect.z, max(0.0, df - dn) * uSq);
  vec2 p = o - uPadR + position.xy * (s + 2.0 * uPadR);
  vP = p - o; vS = s; vScr = p; vCol = aCol; vOn = aInfo.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}`;
const FRAG_NREFL = `
uniform float uKB, uTime, uOn, uFade, uWob, uCl;
varying vec2 vP; varying vec2 vS; varying vec2 vScr; varying vec3 vCol; varying float vOn;
${NOISE}
void main(){
  float d = vScr.y - uKB;
  if (vS.y < 0.5 || uOn < 0.5 || d < 0.5) discard;
  float t = clamp(d / uFade, 0.0, 3.0);
  float wob = ((noise(vec2(vScr.y * 0.11, uTime * 0.9)) - 0.5) * (1.5 + 5.0 * t) + (noise(vec2(vScr.y * 0.4, uTime * 2.0)) - 0.5) * 1.2) * uWob;   /* Runde 36: gewellt nur auf Wasser (Teich, Mondnacht), sonst gerade Lichtstreifen */   /* Wasserkräuseln */
  vec2 c = vP - vS * 0.5 + vec2(wob, 0.0), b = vS * 0.5;
  vec2 q = abs(c) - b; float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float blur = 1.0 + 4.0 * t;
  float m = 1.0 - smoothstep(-blur, blur, sd);
  float cx = c.x / max(1.0, b.x);
  float core = exp(-cx * cx * 3.3);
  float thin = exp(-cx * cx * 16.0) * smoothstep(-1.0, 1.0, -q.y);   /* Runde 37 (Referenz Thema 5: im Boden ein schmaler heller Lichtstreifen statt eines runden Flecks) */
  float streak = 0.6 + 0.4 * noise(vec2(vScr.x * 0.3, vScr.y * 0.12 - uTime * 0.4));   /* längs leicht gebrochen wie auf nassem Lack */
  float fade = exp(-t * 0.7) * smoothstep(0.0, 4.0, d);
  float a = (m * (0.25 + 0.25 * core) + 0.9 * thin) * fade * streak * (0.6 + 0.6 * vOn) * 1.4;
  a *= mix(0.5, 1.0, vOn) * smoothstep(-2.0, min(vS.y, 14.0), vP.y);   /* Runde 37 (Prüfer r43: Video spiegelt die Noten, App nur Tastenflecken): auch fallende Noten spiegeln deutlicher */
    /* Runde 35 (Prüfer r41: Spiegelreflexe wie eckige Klötzchen mit harter Oberkante, auch unter nicht klingenden Tasten; Referenz Thema 3 schmale, auslaufende Streifen): nur klingende Töne spiegeln kräftig, oben weich eingeblendet */   /* Runde 17 (Prüfer r23: Spiegelzone ohne erkennbare Noten, Video etwa 25 bis 35 % Deckkraft): kräftiger und schärfer */
  if (uCl > 0.5) a = (1.0 - smoothstep(-1.0 - 1.5 * t, 1.0 + 1.5 * t, sd)) * (1.9 + 0.7 * vOn) * exp(-t * 0.62) * smoothstep(0.0, 5.0, d) * smoothstep(0.0, min(vS.y * 0.6, 26.0), vS.y - vP.y);   /* nt21: matte, weiche Spiegelung der Balken wie im Video, kein Laserstrich */
  gl_FragColor = vec4(mix(vCol, vec3(1.0), 0.08 + 0.35 * vOn * thin * (1.0 - uCl)) * a, 0.0);
}`;

/* ---------- Notennamen mit dunkler Kontur aus dem Schrift-Sammelbild ---------- */
const VERT_LABEL = `
attribute vec4 aRect; attribute vec4 aUv; attribute vec4 aCol; attribute vec3 aOut;
varying vec2 vUv; varying vec4 vCol; varying vec3 vOut;
void main(){
  vec2 q = position.xy;
  vec2 p = aRect.xy + q * aRect.zw;
  vUv = aUv.xy + q * aUv.zw; vCol = aCol; vOut = aOut;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}`;
const FRAG_LABEL = `
uniform sampler2D uAtlas; varying vec2 vUv; varying vec4 vCol; varying vec3 vOut;
void main(){ vec4 t = texture2D(uAtlas, vUv); float a = t.a * vCol.a, f = clamp(t.g, 0.0, 1.0);
  gl_FragColor = vec4(mix(vOut, vCol.rgb, f) * a, a); }`;

/* ---------- Plakette hinter dem Notennamen: helle Glaspille mit Schein in der Notenfarbe ---------- */
const FRAG_BADGE = `
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  vec2 c = vP - vS * 0.5, b = vS * 0.5 - 3.0; float r = min(b.x, b.y);
  vec2 q = abs(c) - b + r; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float inside = 1.0 - smoothstep(-0.6, 0.6, d);
  float ring = (1.0 - inside) * (1.0 - smoothstep(0.55, 1.35, d));   /* Runde 15: Ring knapp 1 pt, damit zwischen Nachbarn 2 pt Luft bleiben */   /* Runde 10 (Prüfer r15): dunkler Ring, das helle Plättchen verschwand sonst im weißen Anschlagblitz */
  float glow = exp(-max(d - 1.0, 0.0) / 1.3) * (1.0 - inside) * (1.0 - ring) * (1.0 - smoothstep(1.8, 2.9, d));   /* Runde 6 (Prüfer): Schein läuft vor dem Rand aus, kein rechteckiger Hof */
  vec3 fill = mix(vec3(1.0, 0.99, 0.965), vCol.rgb, 0.04 + 0.08 * smoothstep(-b.y, b.y, c.y));   /* Runde 30 (Prüfer r36: Plättchen gräulich #EAE0E0, Referenz #FDFBF6): fast weiß, nur ein Hauch Tonfarbe */
  float aI = inside, aR = ring * 0.78, aG = glow * 0.5;
  vec3 rgb = fill * aI + mix(vCol.rgb, vec3(0.02, 0.01, 0.04), 0.84) * aR + vCol.rgb * aG;
  gl_FragColor = vec4(rgb * vCol.a, (aI + aR + aG) * vCol.a);
}`;
/* ---------- Akkordbögen zwischen gleichzeitigen Noten ---------- */
const VERT_ARC = addv(VERT_RECT, 'attribute vec4 aCol; varying vec4 vCol;', 'vCol = aCol;');
const FRAG_ARC = `
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  float u = vP.x / max(1.0, vS.x), y = vS.y * (1.0 - 4.0 * (u - 0.5) * (u - 0.5) * 0.0) ;
  float yy = vS.y - vS.y * (1.0 - pow(2.0 * u - 1.0, 2.0));   /* Bogen nach oben */
  float d = abs(vP.y - yy);
  float a = (exp(-d * d / 2.0) + 0.35 * exp(-d / 4.0)) * vCol.a * smoothstep(0.0, 0.08, u) * smoothstep(1.0, 0.92, u);
  gl_FragColor = vec4(mix(vCol.rgb, vec3(1.0), 0.35) * a, 0.0);
}`;

/* ---------- Tasten: Elfenbein und Klavierlack, gedrückt sinkt die Taste ein ---------- */
const VERT_KEY = addv(VERT_RECT, 'attribute vec4 aK; attribute vec3 aCol; varying vec4 vK; varying vec3 vCol;', 'vK = aK; vCol = aCol;');
const FRAG_KEY = `
uniform vec3 uW0, uW1, uW2, uW3, uB0, uB1, uB2; uniform float uTime, uBloom, uLum;
varying vec2 vP; varying vec2 vS; varying vec4 vK; varying vec3 vCol;   /* vK: schwarz, gedrückt, Blitz */
${NOISE}
float sdBot(vec2 p, vec2 s, float r){
  vec2 hs = s * 0.5, c = p - hs, q = abs(c) - hs + r;
  float rounded = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float box = max(abs(c.x) - hs.x, abs(c.y) - hs.y);
  return c.y < 0.0 ? box : rounded;
}
void main(){
  float blk = vK.x, pr = clamp(vK.w, 0.0, 1.0), fl = vK.z;   /* Runde 6: Farbe folgt dem Klingen (vK.w), die Tiefe dem Finger */
  float r = blk > 0.5 ? min(4.0, vS.x * 0.3) : min(6.0, vS.x * 0.2);
  float d = sdBot(vP, vS, r);
  float aa = clamp(-d + 0.5, 0.0, 1.0);
  if (aa <= 0.0) discard;
  /* Leuchten-Durchgang bei schräger Klaviatur: nur gedrückte Tasten strahlen */
  if (uBloom > 0.5) { float k = pr * (blk > 0.5 ? 0.45 : 0.36) * (0.8 + 0.7 * fl) * mix(1.0, 0.25, vP.y / max(1.0, vS.y)); vec3 bc = clamp(mix(vec3(dot(vCol, vec3(0.3, 0.55, 0.15))), vCol, 2.0), 0.0, 1.0); gl_FragColor = vec4(bc * k * aa, aa * k); return; }   /* Runde 23: das Leuchten der Taste in satter Farbe, sonst bleicht es sie aus */   /* Runde 6: die gedrückte Taste strahlt in Notenfarbe, oben am stärksten; stärker gab einen milchigen Schleier über der ganzen Linie */
  float v = vP.y / max(1.0, vS.y), u = vP.x / max(1.0, vS.x);
  vec3 c;
  if (blk < 0.5) {
    c = v < 0.6 ? mix(uW0, uW1, v / 0.6) : (v < 0.9 ? mix(uW1, uW2, (v - 0.6) / 0.3) : mix(uW2, uW3, (v - 0.9) / 0.1));
    /* Elfenbein: feine Maserung und weiche Seitenschatten */
    c *= 0.975 + 0.025 * noise(vec2(u * 3.0, v * 40.0));
    c *= 1.0 - 0.06 * pow(abs(u - 0.5) * 2.0, 4.0);
    /* Vorderkante: abgerundete Lippe */
    c = mix(c, c * 0.82, smoothstep(vS.y - 6.0, vS.y, vP.y));
    /* Runde 6 (Video-Messlatte): gedrückt leuchtet die ganze Taste satt in der Notenfarbe, oben fast weiß glühend */
    vec3 sc = clamp(mix(vec3(dot(vCol, vec3(0.3, 0.55, 0.15))), vCol, 2.3), 0.0, 1.0);   /* Runde 23 (Prüfer r29: oben Sättigung 0,66, Referenz 0,86 bis 0,92; unten dunkler statt heller) */   /* Runde 22 (Prüfer r28: gedrückte Taste #FFC082, Sättigung 50 %, Referenz Thema 3 #FE9B20 und #F92A5A, 87 %): satter, oben in voller Notenfarbe, nach unten heller wie im Bild */   /* Runde 12 (Prüfer r17, Video: gedrückte Taste satt in Notenfarbe, Sättigung 0,57 statt 0,4) */
    vec3 pc = mix(mix(sc * 0.96, vec3(1.0), 0.4 * fl), mix(sc, vec3(1.0, 0.95, 0.88), 0.34), smoothstep(0.3, 1.0, v));
    /* Effekte 13.12. (Referenz Thema 3, 5, 7: die gedrückte Taste leuchtet selbst, in der Mitte fast weiß, zu den Rändern satt in Notenfarbe, oben am hellsten, dazu feines Glitzern; vorher eine flache Farbfläche): Lichtkern quer über die Taste */
    float hx = exp(-pow((u - 0.5) / 0.3, 2.0)), hv = mix(1.0, 0.55, smoothstep(0.0, 1.0, v));
    vec3 lc = mix(sc * mix(1.05, 0.82, v), mix(sc, vec3(1.0, 0.97, 0.92), 0.82), hx * hv * 0.85);
    float gl = pow(noise(vec2(u * 7.0 + vS.x, v * 16.0 - uTime * 1.3)), 7.0) * 2.2 * (1.0 - v * 0.6);
    lc += mix(sc, vec3(1.0), 0.6) * gl * 0.5;
    pc = mix(pc, lc, uLum);
    c = mix(c, pc, pr * 0.98);
    /* Licht strömt von der Linie in die Taste */
    c += sc * pr * 0.14 * exp(-vP.y / max(8.0, vS.y * 0.3)) + vec3(1.0) * fl * 0.3 * exp(-vP.y / 10.0);
  } else {
    /* Klavierlack: tiefes Schwarz, scharfer Glanzstreifen, Spiegelung der Linie oben */
    c = v < 0.7 ? mix(uB0, uB1, v / 0.7) : mix(uB1, uB2, (v - 0.7) / 0.3);
    float st = smoothstep(0.12, 0.15, u) * (1.0 - smoothstep(0.24, 0.27, u)) * smoothstep(1.0, 3.0, vP.y) * (1.0 - smoothstep(0.7, 0.75, v));
    c += vec3(0.13) * st;
    c += vec3(0.06) * (1.0 - smoothstep(0.0, 5.0, vP.y));
    c = mix(c, c * 1.8 + vec3(0.04), smoothstep(vS.y - 5.0, vS.y - 1.0, vP.y) * 0.6);
    vec3 bp = mix(mix(vCol, vec3(1.0), 0.15), vCol * 0.62, v);
    bp = mix(bp, mix(mix(vCol, vec3(1.0), 0.15 + 0.5 * exp(-pow((u - 0.5) / 0.28, 2.0)) * (1.0 - 0.6 * v)), vCol * 0.75, v * 0.8), uLum);   /* Effekte 13.12.: auch die schwarze Taste glüht in der Mitte */
    c = mix(c, bp, pr * mix(0.97, 0.88, v));
    c += vCol * pr * 0.35 * exp(-vP.y / 12.0) + vec3(1.0) * fl * 0.25 * exp(-vP.y / 8.0);
  }
  gl_FragColor = vec4(c * aa, aa);
}`;

/* ---------- Schatten an der Oberkante der Tasten ---------- */
const FRAG_SHADE = `varying vec2 vP; varying vec2 vS; void main(){ float a = 0.24 * (1.0 - vP.y / max(1.0, vS.y)); gl_FragColor = vec4(0.0, 0.0, 0.0, a); }`;

/* ---------- Trefferlinie: flackert leicht, wird bei jedem Ton hell, eine Lichtwelle läuft nach beiden Seiten ---------- */
const FRAG_LINE = `
uniform float uNoFl; uniform float uTime, uFz, uGlowH, uFx, uSweep, uScene; uniform vec3 uUi, uMid, uLc, uRc;
uniform vec4 uAct[16]; uniform vec3 uActCol[16]; uniform int uActN;
varying vec2 vP; varying vec2 vS;
${NOISE}
float hash1(float x){ return fract(sin(x * 91.3) * 43758.5); }
void main(){
  float yb = vS.y - uFz;
  vec3 c = vec3(0.0); float a = 0.0;
  float u = vP.x / max(1.0, vS.x);
  float fl = 0.0;
  if (uFx > 0.5) {
    float k = vP.x * 0.11 + uTime * 3.0, i = floor(k), f = fract(k);
    fl = mix(hash1(i), hash1(i + 1.0), f * f * (3.0 - 2.0 * f));
    float k2 = vP.x * 0.27 - uTime * 4.7, i2 = floor(k2), f2 = fract(k2);
    fl = 0.6 * fl + 0.4 * mix(hash1(i2 + 17.0), hash1(i2 + 18.0), f2);
  }
  /* Runde 6 (Referenzbilder 2, 4, 5, 7): Flammen nur bei Glut und Klassik; Teich mit Wellenringen, Kristall und Mondnacht mit Funkeln */
  bool flames = (uScene < 0.5 && uNoFl < 0.5) || (uScene > 1.5 && uScene < 2.5);   /* 13.12.: Standard-Thema mit Sternenhimmel ohne Flammenband (beide Blindprüfer: Band über die ganze Breite wirkt verschmiert, Piano-Tutorial zeigt eine klare Linie mit Funkenstaub) */
  bool glut = uScene > 1.5 && uScene < 2.5;
  float boost = 0.0, bn = 0.0, bn2 = 0.0, wave = 0.0, rings = 0.0, blk = 0.0, bw = 0.0, bh = 0.0, rw = 0.0; vec3 bc = vec3(0.0), wc = vec3(0.0), rc = vec3(0.0), bwc = vec3(0.0), bhc = vec3(0.0), rwc = vec3(0.0);
  float ylc = vS.y - uFz * 0.5;
  float flA = 0.0, flK = 0.0, flWs = 0.0; vec3 flCs = vec3(0.0);   /* Runde 52 (Prüfer r58 Video: es fehlen Treffer, die kurz die Linie fluten): Sammelwerte für den Linienblitz */
  for (int j = 0; j < 16; j++) {
    if (j >= uActN) break;
    float dx = abs(vP.x - uAct[j].x), ayj = uAct[j].y, azj = uAct[j].z;
    if (glut || uScene > 3.5) { float afj = clamp(1.0 - uAct[j].w / 0.45, 0.0, 1.0); ayj = ayj * 1.2 / (1.2 + afj) * (1.0 + 0.15 * afj); azj = 0.7 + 0.15 * afj; } if (glut) ayj *= 0.75;   /* Runde 58 (Koordinator nach Prüfer 57 A3: Glut im Lauf an der Linie diesig, Band 0 bis 40 pt satt-hell 17,5 gegen Referenz Thema 3 11,5 %, L 83 gegen 53, Linie 1,5/3/5/10 pt 128/103/81/59 gegen 102/77/61/41; Ziel Schein eng an Tönen und Linie, dazwischen dunkel): Glut-Glocke je klingendem Ton ein Viertel schmaler, damit Flamme, Hof und Saum enger am Ton sitzen */   /* Runde 57 (Koordinator nach Prüfer 56 A7: Glut im laufenden Spiel Band 0 bis 40 pt satt-hell 20,6 gegen Referenz Thema 3 11,5 %, mittleres L 80 gegen 53, im Standbild 59; A1: Kristall-Linienzone 3/5/10 pt 168/167/125 gegen Referenz Thema 5 117/99/78; Ursache: nach jedem Anschlag wird die Glocke je Ton 0,45 s lang fast doppelt so breit (1,2 auf 2,2 Tastenbreiten) und fast doppelt so stark (0,7 auf 1,3), im laufenden Spiel ist fast immer ein Ton frisch, so lagen Flammen, Saum und Hof breit und hell auf der Linie): in Glut und Kristall wächst die Glocke je klingendem Ton beim Anschlag nur noch um etwa ein Sechstel in Breite und ein Fünftel in Stärke; der Anschlag selbst (Blitz, Kern, Stern, Funken) bleibt unverändert */
    float w = exp(-pow(dx / max(1.0, ayj), 2.0)) * azj;
    boost += w; bc += uActCol[j] * w;
    float ww2 = exp(-pow(dx / max(1.0, ayj * 2.2), 2.0)) * azj; bw += ww2; bwc += uActCol[j] * ww2;   /* Runde 48: breite Glocke für das Mondnacht-Leuchtband */
    float wh2 = (uScene > 3.5 ? exp(-pow(dx / max(1.0, ayj * 1.4), 2.0)) * azj : ww2) * smoothstep(ayj * 0.4, ayj * 0.85, dx);   /* Runde 57 (Prüfer 56 A1, eigene Sichtprüfung: in Kristall lag neben jedem klingenden Ton ein heller Hof 40 bis 60 pt weit waagrecht über der Linie): in Kristall folgt der Hof einer schmaleren Glocke (1,4 statt 2,2 Glockenbreiten), er endet etwa 20 pt neben dem Ton */ bh += wh2; bhc += uActCol[j] * wh2;   /* Runde 49: dieselbe Glocke ohne die Notenspalte, für den satten Hof neben klingenden Noten */
    bn += exp(-pow(dx / max(1.0, ayj * 0.5), 2.0)) * azj;
    bn2 += exp(-pow(dx / max(1.0, ayj * 0.25), 2.0)) * azj;   /* Runde 44: halb so breit, für die Helligkeitsgrenze im Teich */   /* Runde 15: schmale Glut nur über der eigenen Taste (die breite Glocke verschmolz benachbarte Töne zum Band) */
    if (uScene > 2.5 && uScene < 3.5) {   /* Teich: flache Ringe laufen auf der Linie nach außen */
      float kwj = uAct[j].y / 1.6; vec2 q = vec2(vP.x - uAct[j].x, (vP.y - ylc) * 4.0); float lq = length(q);   /* Runde 30 (Prüfer r36: Ringe 65 bis 70 x 27 pt, überlagern sich zum Gitter; Referenz Thema 4 flache Ellipsen etwa 55 x 13 pt): flacher und kleiner */
      for (int k = 0; k < 4; k++) { float ph = fract(uTime * 0.5 + float(k) / 4.0 + float(j) * 0.13), rr = kwj * (0.6 + 2.6 * ph);
        float rg = exp(-pow((lq - rr) / 2.1, 2.0)) * (1.0 - ph) * 1.8; rings += rg; rc += uActCol[j] * rg;
        float r2 = 7.0 + 20.0 * ph, ry2 = 1.2 + r2 * 0.22; vec2 q2 = vec2((vP.x - uAct[j].x) / r2, (vP.y - ylc) / ry2); float e2 = length(q2), an = atan(q2.y, q2.x), l2 = (e2 - 1.0) / max(0.001, length(vec2(q2.x / r2, q2.y / ry2)) / max(e2, 0.001));   /* l2: Abstand zur Ellipse in pt */   /* Runde 51 (Prüfer 50: neben dem Anschlag 10 bis 30 pt, 1,5 bis 8 pt über der Linie P95 137 bis 161, Referenz Thema 4 229 bis 239 und 14 bis 21 % über L 180): helle, flache Ellipsen bis etwa 54 x 6 pt mit kleinen Spritzern, nach der Helligkeitsgrenze */
        float rk = exp(-pow(l2 / 0.95, 2.0)) * (1.0 - ph) * smoothstep(0.0, 0.12, ph) * (0.7 + 0.3 * sin(an * 9.0 + float(j) * 2.3 + float(k) * 1.7));
        float sp = exp(-pow((l2 - 1.8 - 2.5 * ph) / 0.7, 2.0)) * smoothstep(0.8, 0.97, sin(an * 13.0 + float(j) * 5.1 + float(k) * 3.3)) * (1.0 - ph) * smoothstep(0.1, 0.3, ph);
        float rx2 = smoothstep(5.0, 10.0, abs(vP.x - uAct[j].x)); rk *= rx2; sp *= rx2;   /* dicht am Anschlag bleibt eine dunkle Fuge, sonst wird der helle Kern 3 pt über der Linie breiter */
        rw += rk + sp * 0.9; rwc += uActCol[j] * (rk + sp * 0.9); }   /* Runde 33 (Prüfer r39: Ringe kaum sichtbar, Referenz Thema 4 drei bis vier Ringe etwa 52 x 10 pt): vier Ringe, kräftiger und etwas breiter */
    }
    /* Lichtwelle: läuft in 0,5 s nach beiden Seiten und verblasst */
    float age = uAct[j].w;
    /* Runde 52 (Prüfer r58 Video: es fehlen Treffer, die kurz die Linie fluten; im Video läuft beim Anschlag ein heller Streif 35 bis 90 pt weit seitlich über die Linie): Linienblitz etwa 0,2 s, je Seite rund 30 pt in Handfarbe, in der Mitte weiß; über mehrere Töne zählt je Ort nur der stärkste (Maximum statt Summe), so verschmelzen Akkorde nicht zu einer weißen Wand */
    if (age < 0.3) { float fe = 1.0 - smoothstep(0.05, 0.3, age), hwf = clamp(uAct[j].y * 1.9, 22.0, 44.0) * ((glut || uScene > 3.5) ? 0.6 : 1.0); fe *= fe;   /* Runde 58 (Prüfer 57 A3 und A4, eigene Serie nach dem ersten Schritt: Kristall-Linie 3/5/10 pt blieb bei 137/129/98, obwohl Säule, Hof und Saum leiser wurden; was im Lauf dazukommt, ist vor allem der Linienblitz je Anschlag, 22 bis 44 pt je Seite breit): in Glut und Kristall ist der Linienblitz 40 % schmaler (etwa 13 bis 26 pt je Seite) */ float fw = exp(-pow(dx / hwf, 2.0)) * fe; flA = max(flA, fw); flWs += fw; flCs += uActCol[j] * fw; flK = max(flK, exp(-pow(dx / (hwf * 0.3), 2.0)) * fe); }
    /* Runde 8 (Prüfer r12, Video): beim Anschlag ein weißer Block in Notenbreite auf der Linie, etwa 0,25 s */
    if (age < 0.3) { float kwb = uAct[j].y / (1.2 + clamp(1.0 - age / 0.45, 0.0, 1.0)) * (glut ? 0.45 : (uScene > 3.5 ? 0.72 : (uScene > 2.5 ? 0.5 : 1.0)));   /* Runde 45 (Prüfer r51: Teich-Kern fast weiß 12,5 bis 17 pt, Referenz Thema 4 etwa 5): Teich-Block halb so breit */   /* Runde 42 (Prüfer r47: Kristall-Kern fast weiß 10,5 bis 18 pt, Referenz Thema 5 8,7 bis 13,7): Kristall-Block schmaler */   /* Runde 39 (Prüfer r45: frischer Glut-Kern fast weiß 13 bis 14,5 pt, Referenz Thema 3 bis 8,7): Block schmaler (vorher 0,62) */   /* Runde 33: Glut-Block schmaler (vorher 0,78) */   /* Runde 30 (Prüfer r36: der in Runde 29 verbreiterte Kern war 3 pt über der Linie 22,5 bis 34 pt breit, Referenz 6 bis 14 pt; vorher 12,5 bis 17,5): zurück auf die Breite von Runde 26; Prüfer r35 hatte 6 pt über der Linie gemessen, wo der Kern schon schmaler ist */   /* Runde 26 (Prüfer r32: Glut-Trefferkern zu breit und reinweiß, Referenz Thema 3 etwa 22 pt warmweiß 255/255/220) */ blk += (1.0 - smoothstep(kwb * 0.42, kwb * 0.56, dx)) * (1.0 - smoothstep(0.12, 0.3, age)); }
    if (age < 0.5) { float wp = age * vS.x * 0.35, ww = exp(-pow((dx - wp) / (6.0 + age * 30.0), 2.0)) * (1.0 - age / 0.5); wave += ww; wc += uActCol[j] * ww; }
  }
  /* Lichtwelle über die ganze Linie, wenn ein Teil geschafft ist */
  if (uSweep < 1.2) { float sx = uSweep * vS.x * 1.4 - vS.x * 0.2; float sw = exp(-pow((vP.x - sx) / (vS.x * 0.08), 2.0)) * (1.0 - uSweep / 1.2); wave += sw * 2.0; wc += mix(uUi, vec3(1.0), 0.5) * sw * 2.0; }
  if (vP.y < yb) {
    /* Feuersaum über die ganze Linie: links in der Farbe der linken Hand, rechts der rechten, mit flackernden Zungen */
    vec3 side = mix(uLc, (uScene > 2.5 && uScene < 3.5) ? uLc : uRc, smoothstep(0.32, 0.68, u));
    if (uScene > 0.5 && uScene < 1.5) side = mix(side, vec3(0.5, 0.58, 1.0), 0.75 * (1.0 - smoothstep(0.06, 0.2, abs(u - 0.5))));
    if (uScene > 0.5 && uScene < 1.5) side = mix(side, vec3(0.95, 0.5, 0.29), 0.85 * smoothstep(0.15, 0.45, side.r - side.b));   /* Runde 52: linker Saum goldorange statt lachsrot */   /* Runde 51 (Prüfer 50: Mondnacht-Band in der Mitte 40 bis 60 % Farbton 252 bis 353, oft rosa aus Orange und Blau gemischt; Referenz Thema 6 und 7 etwa 230 bis 233 blaulavendel): zwischen den Händen blaulavendel */   /* Runde 46 (Prüfer r52: Teich-Linie rechts graugrün #5A745F, Referenz Thema 4 über die ganze Breite lavendel #8D65BF): im Teich Grundfarbe Violett, Grün nur über grünen Anschlägen */
    float bnT = (uScene > 2.5 && uScene < 3.5) ? bn2 : bn;   /* Runde 44 (Prüfer r50: grüner Teich-Hof zu breit, Vorschlag halber Radius): im Teich folgen Saum und Hof der halb so breiten Glocke */
    float gh = flames ? uGlowH * (glut ? 0.8 : 1.0) * (1.0 + (glut ? 0.45 : 0.7) * boost) * (0.5 + 1.25 * fl * fl) : uGlowH * (0.2 + 0.2 * bnT) * (0.85 + 0.3 * fl);   /* ohne Flammen: schmaler Lichtsaum */
    float bk = glut ? 0.22 + 0.78 * clamp(bn, 0.0, 1.0) : 1.0; gh *= bk;   /* Runde 15 (Prüfer r20, Referenz Thema 3: zwischen den Noten 4 pt über der Linie R 90 bis 158, 8 pt R 60 bis 100; App R 255 über 20 pt): Glut brennt hoch nur an klingenden Tasten, dazwischen ein schmaler Saum */
    float h = (yb - vP.y) / max(1.0, gh);
    float g = clamp(1.0 - h, 0.0, 1.0); g = g * g;
    vec3 gc = mix(mix(uUi, side, 0.75), bc / max(0.001, boost), clamp(boost, 0.0, 1.0));
    a = 0.6 * g * (0.55 + 0.45 * g) * (1.0 + (glut ? 0.5 : 1.5) * clamp(boost, 0.0, 1.5)); c = gc * a;   /* Runde 57 (Koordinator nach Prüfer 56 A7: Glut im laufenden Spiel Band 0 bis 40 pt satt-hell 20,6 gegen Referenz Thema 3 11,5 %, mittleres L 80 gegen 53; eigene Ebenenprüfung im laufenden Spiel: ohne die Linienebene 40 bis 0 pt L 65 statt 75, Linienzone 38 statt 97 bis 152 bei 3 pt; Lichtstern, Lichtsäule, Staub und Akkordbogen ändern kaum etwas): Glut-Flamme über klingenden Tasten niedriger (0,7 auf 0,45 je Glocke) und leiser (0,85 auf 0,5), der Saum zwischen den Tönen bleibt */   /* Runde 33 (Prüfer r39: Glut-Anschlag 3 pt über der Linie 36 bis 37 pt weiß, Referenz Thema 3 16 bis 22 pt; ohne die Linienebene 17 bis 23 pt): Glut-Lichtsaum über dem Anschlag weniger überstrahlt */
    if (!flames) { float bq = clamp(bnT, 0.0, 1.0); a = 0.6 * g * (0.55 + 0.45 * g) * (0.5 + ((uScene > 2.5 && uScene < 3.5) ? 0.7 : (uScene > 3.5 ? 1.0 : 1.5)) * bq);   /* Runde 58 (Prüfer 57 A4): Kristall-Lichtsaum über klingenden Tasten 1,5 auf 1,0 */ c = mix(side, bc / max(0.001, boost), clamp(boost, 0.0, 1.0)) * a * 0.8; a *= 0.25; }   /* Runde 35 (Ebenen einzeln abgeschaltet: im Teich macht der Saum über der Taste etwa 15 pt der Kernbreite, das helle Grün zählt schnell als weiß): Teich-Saum über der Taste halb so stark */   /* Runde 17 (Prüfer r23: Glocken 23 bis 26 pt bei 13,5 pt Note): Saum nur über der eigenen Taste, dazwischen dunkel */   /* Runde 6: Licht dazugeben statt den Grund grau zu überdecken */
    /* 6.5.0 nach Referenz: Flammenzungen über die ganze Breite (etwa 15 bis 23 pt), mit hellem Fuß und Lichthof */
    if (uFx > 0.5 && !flames) {
      float d = yb - vP.y;
      float halo = (exp(-d / (uGlowH * 0.16)) * ((uScene > 2.5 && uScene < 3.5) ? 0.34 : (uScene > 3.5 ? 0.48 : 0.6)) + exp(-d / (uGlowH * 0.5)) * 0.14) * (0.35 + ((uScene > 2.5 && uScene < 3.5) ? 0.25 : (uScene > 3.5 ? 0.3 : 0.65)) * clamp(bnT, 0.0, 1.0));   /* Runde 57: in Kristall über klingenden Tönen nur wenig stärker als dazwischen (0,3 statt 0,65), Linienzone 3/5/10 pt war 168/167/125 gegen Referenz Thema 5 117/99/78 */   /* Runde 35: im Teich über der Taste kaum stärker als dazwischen */   /* Runde 17: zwischen den Noten nur ein Drittel */
      c += side * halo * ((uScene > 0.5 && uScene < 1.5) ? 0.6 + 0.4 * exp(-d / 4.0) : 1.0);   /* nur Licht, deckt nichts ab */   /* Runde 51: in Mondnacht über 5 pt etwas leiser (Hof links zu hoch und flach) */
      if (uScene > 3.5) c += mix(side, vec3(1.0, 0.9, 0.95), 0.3) * (1.0 - exp(-d / 2.0)) * 0.12 * exp(-d / 20.0);   /* Runde 58 (Prüfer 57 A4, eigene Ebenenprüfung im Lauf: ohne Linienebene Linie 3/5/10 pt 42/43/50 statt 134/124/94, satt-hell 0 bis 40 pt 8 statt 20 %; Funken, Säule, Staub und Schilder ändern die Linie wenig): der blasse, breite Schein über der ganzen Linie (reicht bis etwa 20 pt) fast halb so hell, er macht den Dunst zwischen den Tönen; der satte Violettsaum dicht an der Linie bleibt */
      if (uScene > 3.5) { float hq = clamp(bh * 1.2, 0.0, 1.0),   /* Runde 58 (Prüfer 57 A4, Vorschlag Säulen und orangen Hof um ein Drittel leiser): Hof neben klingenden Noten ein Drittel leiser (0,3/0,2 auf 0,2/0,14); dazu nach der zweiten eigenen Serie (Linie 3/5 pt noch 130/112, satt-hell 0 bis 40 pt 20 %) der satte Violettsaum zwischen den Tönen 0,34 auf 0,26 und der Lichtsaum dicht an der Linie 0,6 auf 0,48 */   /* Runde 57: Hof neben klingenden Noten leiser und niedriger (0,5 bei 11 pt Abfall auf 0,3 bei 8 pt, Fuß 0,24 auf 0,2), siehe Glocke oben */ hv = (0.2 * exp(-d / 8.0) + 0.14 * exp(-d / 4.0)) * smoothstep(0.5, 3.0, d), vb = 0.26 * exp(-d / 3.5) * smoothstep(0.6, 2.0, d);   /* Runde 50 (fairer Vergleich nach Runde 49: 0 bis 40 pt im Mittel 18,2 gegen Referenz Thema 5 21,1 %): Hof und Saum ein Fünftel kräftiger, der Hof reicht etwas höher */
        c += mix(vec3(0.4, 0.25, 1.0), bhc / max(0.001, bh), smoothstep(0.1, 0.45, hq)) * vb * (1.0 - 0.8 * clamp(bn, 0.0, 1.0)) + bhc / max(0.001, bh) * hv * hq * 0.9; a = max(a, max(vb * 0.8, hq * hv * 0.55)); }   /* Runde 49 (Prüfer r55: satt-helle Pixel 0 bis 40 pt Kristall 14,8 gegen Referenz Thema 5 21,1 %; eigene Zonenmessung: zwischen den Noten 2 bis 3 pt 10 gegen 53 bis 57 % sattes Violett, neben blauen Noten 5 bis 12 pt Referenz 90 %): schmaler satter Violettsaum über der Linie und ein knapper Hof in Notenfarbe neben klingenden Noten */
      if (uScene > 2.5 && uScene < 3.5) c += mix(side, vec3(0.86, 0.9, 1.0), 0.3) * 0.05 * exp(-d / 9.0) * smoothstep(0.2, 1.2, d) * (1.0 - clamp(boost, 0.0, 1.0));   /* Runde 51 (Prüfer 50: Teich-Linie Zeilenmedian 1,5/3/5/10 pt ab Linienmitte 151 bis 157 / 129 bis 135 / 95 bis 107 / 65 bis 70, Referenz Thema 4 139/112/87/54): Saum ab 3 pt leiser */
      if (uScene > 2.5 && uScene < 3.5) { float nb = 1.0 - clamp(boost, 0.0, 1.0), sv = 0.15 * exp(-d / 1.2) + 0.05 * exp(-d / 6.0); c += uLc * sv * (0.4 + 0.6 * nb);   /* Runde 50 (eigene Messung nach Runde 49: in manchen Bildern 2 bis 4 pt 10 bis 25 über Referenz Thema 4): Saum ein Viertel leiser */ a = max(a, 0.25 * exp(-d / 6.0) * nb); }   /* Runde 49 (Prüfer r55: Teich-Linie dicht über dem Kern zu hell und blass #C3AFEC, darüber zu dunkel, Referenz Thema 4 #A082C3; eigene Zeilenmessung ab Kernoberkante 1,5/2/2,5/3/4 pt App 107/109/106/98/87 bläulich #656794, Referenz 139/131/119/112/91 lila #9477B6): Saum direkt über dem Linienrand voller und lila, der kühle Grund dort leicht zurückgenommen; über klingenden Tasten bleibt es wie bisher */   /* Runde 44 (Prüfer r50: Teich-Saum zwischen den Noten 3/5/7 pt 93/66/50, Referenz Thema 4 113/87/73): Grundsaum über die ganze Breite etwas voller, nicht am Anschlag */   /* Runde 42 (Prüfer r47 und eigene Messung Serienbilder: Kristall-Saum zwischen den Noten 3/5/10 pt 80 bis 130/59 bis 99/44 bis 88, Referenz Thema 5 117/99/78): Saum ab 2 pt über der Linie etwas voller */
      if (uScene > 0.5 && uScene < 1.5) { float hq = clamp(bh * 1.3, 0.0, 1.0), hv = (0.035 * exp(-d / 8.0) + 0.6 * exp(-d / 4.0)) * smoothstep(0.5, 3.0, d);   /* Runde 52 (Prüfer 51: links 10/20 pt zu hoch, satt-hell 3 bis 40 pt 26,8 gegen 42,5 bis 43,5 %): Hof bei 10 bis 20 pt ein Viertel bis zwei Fünftel leiser, bis 8 pt voller */   /* Runde 51 (Prüfer 50: Hof links zu hoch und flach, 3/10/20 pt 170 bis 191 / 123 bis 179 / 79 bis 164, Referenz 182 bis 206 / 101 bis 125 / 67 bis 97): Hof ab 5 pt etwa halb, dicht an der Linie etwas voller */
        vec3 nwc = bwc / max(0.001, bw), nhc = bhc / max(0.001, bh); float pw = smoothstep(0.3, 0.6, max(nwc.r, max(nwc.g, nwc.b)) - min(nwc.r, min(nwc.g, nwc.b))), ph2 = smoothstep(0.3, 0.6, max(nhc.r, max(nhc.g, nhc.b)) - min(nhc.r, min(nhc.g, nhc.b)));   /* Runde 51: wo orange und blaue Noten zusammen leuchten, wird die Mischfarbe rosa; dort bleibt das Band blaulavendel */
        nhc = mix(vec3(0.5, 0.58, 1.0), nhc, ph2);
        float wz = smoothstep(0.05, 0.35, bw) * smoothstep(0.15, 0.45, nwc.r - nwc.b);
        nhc = mix(nhc, vec3(0.95, 0.5, 0.29), 0.92 * smoothstep(0.15, 0.45, nhc.r - nhc.b)); nwc = mix(nwc, vec3(0.95, 0.5, 0.29), 0.9 * smoothstep(0.15, 0.45, nwc.r - nwc.b));   /* Runde 53 (Prüfer r59: Mondnacht-Hof 8 bis 22 pt neben orangen Noten Median #E5906F bis #F8A283, L 171 bis 185, Sättigung im hellsten Viertel 0,37, Referenz Thema 6 #793B3C L 78, 0,57; lachsfarbener Nebel in den Fugen): Hof und Band über orangen Noten rotoranger, der breite Teil des Hofs (ab 8 pt) gut halb so stark */   /* Runde 52 (Prüfer 51: Hof lachsrot Farbton 11, Referenz Thema 6 und 7 goldorange 27 bis 35): Hof und Band über orangen Noten goldorange */   /* Runde 52 (Prüfer r58: Hof pastell, Sättigung 0,51 gegen 0,72): sattes Orange */
        c += mix(mix(vec3(0.42, 0.53, 1.0), vec3(0.88, 0.9, 1.0), 0.6 * exp(-d / 1.2)), nwc, max(smoothstep(0.08, 0.5, bw) * 0.85 * pw, wz * 0.97)) * (0.34 * exp(-d / 4.0) + 0.26 * exp(-d / 10.0) * (1.0 - 0.9 * wz)) * (0.88 + 0.24 * fl) * 1.65 * mix(1.0, 0.45, clamp(bn, 0.0, 1.0));
        c += vec3(0.62, 0.74, 1.0) * exp(-d / 2.2) * (0.2 + 0.26 * smoothstep(0.45, 0.7, u)) * (1.0 - 0.6 * clamp(bn, 0.0, 1.0));   /* Runde 55 (Prüfer r61 A8: Mondnacht 3 pt über der Linie Zeilenmedian 155, Referenz Thema 6 und 7 173 und 193, Vorschlag Band 2 bis 5 pt anheben): hellblauweißer Saum direkt an der Linie links kräftiger (0,08 auf 0,2), rechts fast wie bisher (0,42 auf 0,46); über klingenden Tasten bleibt er gedämpft, die Weißbegrenzung am Anschlag gilt weiter */   /* Runde 51: direkt an der Linie heller, über den blauen Noten rechts mehr (Referenz 3 pt 170 bis 178) */   /* Runde 51 (Prüfer 50: Bandfarbe 0,46/0,3/1,0 Farbton 254, Referenz 230 bis 233; rechts an der Linie 3 pt 123 bis 130, Referenz 170 bis 178): Band blaulavendel, direkt an der Linie heller, der breite Teil reicht weniger hoch */   /* über der eigenen Taste so stark wie bisher, sonst wird der Anschlagstern unten breiter (Profil 5/7 pt Mondnacht 7,5/4,5 auf 9,5/7 pt) */
        c += vec3(0.09, 0.15, 0.035) * (1.0 - smoothstep(1.5, 3.5, d)) * (1.0 - clamp(bn, 0.0, 1.0));   /* Runde 57 (Prüfer r62 A6: Mondnacht 1,5/3 pt Zeilenmedian 177/168 gegen Referenz Thema 6 205/181 und Thema 7 198/203; Farbe dort Lavendelweiß #E1CCF9 und #D8C1F9, bei uns Magenta #FEAFFF mit zu wenig Grün): Band 0 bis 3 pt vor allem im Grünkanal anheben, das macht Magenta zu Lavendel; ab 5 pt aus, die kalte Farbe bleibt Rand */
        c += nhc * hv * hq * 0.65; a = max(a, hq * hv * 0.7); }   /* Runde 54 (Prüfer r60 A4: Mondnacht-Hof 8 bis 22 pt neben orangen Noten weiter pastell #F99775 bis #D5775F, L 149 bis 184, hellstes Viertel fast weiß; Referenz Thema 7 #833F41 L 84, hellstes Viertel #F2814B Sättigung 0,69; satt-hell 0 bis 40 pt 37,2 gegen 29 bis 30 %): linker Saum, Hof und Band über orangen Noten in #F2814B statt Goldgelb, der Hof neben klingenden Noten etwa halb so stark (1,25 auf 0,65), der weite Lichthof des Mondnacht-Sterns schmaler (13,5 auf 30) */   /* Runde 49 (Prüfer r55: satt-helle Pixel 0 bis 40 pt über der Linie Mondnacht 17,3 gegen Referenz Thema 7 41 bis 42 %; eigene Zonenmessung: zwischen den Notengruppen 0 % gegen 70 bis 100 % sattes Violett bei 2 bis 12 pt, neben orangen Noten 16 bis 20 pt 30 gegen 66 bis 74 %, neben blauen 12 bis 20 pt 8 bis 34 gegen 90 %): Band zwischen den Noten sattes Violett statt Lavendelweiß bis etwa 12 pt, nur direkt an der Linie hell, der Übergang zur Notenfarbe kurz, damit kein breiter rosa Streifen entsteht; neben klingenden Noten ein satter Hof in Notenfarbe bis etwa 30 pt, der den blauen Grund dort zurücknimmt, damit Orange nicht rosa wird */   /* Runde 41 (Prüfer r47, Referenz Thema 6 und 7: über die ganze Breite ein violett-weißes Leuchtband, Zeilenmedian 1,5/3/5/10/15 pt etwa 205/180/145/110/90; App 140/81/65/54): Mondnacht-Linie breit und hell */   /* Runde 48 (eigene Messung r54: Mondnacht 0 bis 40 pt über der Linie satt-hell 17 gegen Referenz Thema 7 43 %, der Hof um orange Noten war rosa #EE9BA0, weil das violette Leuchtband darunter lag; in Thema 7 färbt sich das Band über klingenden Noten in deren Farbe): das Band nimmt über klingenden Tasten deren Farbe an */
      /* Funkeln über der Linie: Kristall scharfe kleine Sterne, Mondnacht feiner Glitzerstaub, der langsam steigt */
      vec2 gp = vec2(vP.x, d + (uScene < 1.5 ? uTime * 9.0 : 0.0)); vec2 gc = floor(gp / 11.0); float gh2 = hash(gc + 3.7);
      float tw = 0.5 + 0.5 * sin(uTime * (3.0 + 5.0 * gh2) + gh2 * 40.0);
      if (gh2 > (uScene > 3.5 ? 0.95 : 0.96)) {   /* Runde 53: Glitzer über der Linie auf etwa ein Viertel */
        vec2 o = hash2(gc) * 11.0, dq = gp - gc * 11.0 - o; float rr = length(dq);
        float st = uScene > 3.5 ? exp(-rr * rr * 0.9) + 0.6 * exp(-abs(dq.x) * 1.6) * exp(-abs(dq.y) * 0.35) * exp(-rr * 0.25) + 0.6 * exp(-abs(dq.y) * 1.6) * exp(-abs(dq.x) * 0.35) * exp(-rr * 0.25) : exp(-rr * rr * 0.7);
        float fa = st * tw * exp(-d / (uGlowH * 0.9)) * (0.55 + 0.45 * clamp(boost, 0.0, 1.0));
        c += mix(side, vec3(1.0), 0.6) * fa;
      }
      c += mix(rc, vec3(rings), 0.12) * 0.85 * ((uScene > 2.5 && uScene < 3.5) ? 0.45 + 0.55 * smoothstep(3.0, 9.0, d) : 1.0);   /* Runde 39 (Prüfer r45: grüner Teich-Hof L über 200 3 pt über der Linie 28 bis 42 pt, Referenz Thema 4 16 bis 19; Ebenen einzeln abgeschaltet: der Hof kommt aus der Linienebene): Ringe dicht an der Linie leiser */   /* Runde 35 (Prüfer r41: Teich-Anschlag 3 pt über der Linie 40 bis 44 pt weiß, Nachbartöne verschmelzen zu 110 pt, Referenz Thema 4 15 pt; eigene Zeilenmessung: die weißlichen Ringe machen die Breite): Ringe in satter Notenfarbe und dunkler als der Kern */   /* Ringe in Notenfarbe, aufgehellt */
    }
    if (uFx > 0.5 && flames) {
      float d = yb - vP.y, Hf = glut ? uGlowH * (0.2 + 0.6 * clamp(bn, 0.0, 1.2)) : uGlowH * 0.85 * (1.0 + 0.35 * clamp(boost, 0.0, 1.5));
      float n = fbm(vec2(vP.x * 0.075, d * 0.05 - uTime * 2.1)) * 0.75 + 0.25 * noise(vec2(vP.x * 0.21 + 7.0, d * 0.11 - uTime * 3.3));
      float tongue = n - d / Hf * 0.85;
      float fl2 = smoothstep(0.02, 0.2, tongue);
      vec3 fcol = mix(side * vec3(0.9, 0.55, 0.6), mix(side, vec3(1.0, 0.9, 0.75), 0.35), exp(-d / 5.0));
      /* Runde 58 (Prüfer 57 A3, Vorschlag Flammen klingender Töne um ein Viertel senken): Glut-Flammenzungen über klingenden Tasten ein Fünftel niedriger (0,75 auf 0,6 je Glocke) */
      float halo = exp(-d / (uGlowH * (glut ? 0.1 + 0.22 * clamp(bn, 0.0, 1.0) : 0.55))) * 0.52;   /* Runde 58 (Prüfer 57 A3, Glut diesig): Glut-Lichtsaum (Flammenebene) ein Fünftel niedriger, der Lichthof über klingenden Tasten reicht 10 statt 13,5 pt hoch */   /* Prüfer Runde 1: Lichthof 12 bis 20 pt über der Linie deutlich heller */
      if (glut) {   /* Runde 39 (Prüfer r45: zwischen den Noten Zeilenmedian 1,5/3/5/7 pt über der Linie L 167/170/112/43 lachsrosa #FF8677, harte Kante bei 5 bis 7 pt; Referenz Thema 3 106/82/65/54/43 tiefrot #CB423A): zwischen den Noten ein tiefroter Saum, der weich ausläuft; über klingenden Tasten bleiben die Zungen */
        float bq = clamp(bn, 0.0, 1.0);
        fl2 = mix((0.45 * exp(-d / 2.5) + 0.6 * exp(-d / 9.0)) * (0.7 + 0.6 * n) * 0.95, fl2, bq);
        fcol = mix(vec3(0.66, 0.3, 0.26), fcol, bq);
      }
      c = max(c, side * halo) + fcol * fl2 * (0.58 + 0.24 * fl);
      a = clamp(max(a, max(halo, fl2 * 0.95)), 0.0, 1.0);
      if (glut) c *= mix(vec3(0.68, 0.45, 0.41), vec3(1.0), clamp(bn, 0.0, 1.0));   /* Runde 40 (Prüfer r46: Helligkeit passt, Farbe #F2281F Sättigung 0,87 gegen Referenz Thema 3 #AA423A 0,66, wirkt neonrot): weniger satt */
    }
    c += wc * 0.5 * exp(-(yb - vP.y) / 5.0) * uFx * ((glut || uScene > 3.5) ? 0.3 : (uScene > 2.5 ? 0.5 : 1.0));   /* Runde 58 (Prüfer 57 A5: Teich-Linie im Lauf 1,5/3/5/10 pt 166/144/107/72 gegen Referenz Thema 4 151/112/87/55): auch im Teich läuft die Lichtwelle nach dem Anschlag halb so hell */   /* Runde 58: Lichtwelle in Glut und Kristall 0,5 auf 0,3, Linienblitz farbig 0,6 auf 0,45 */   /* Runde 57 (Prüfer 56 A1 und A7, Linienzone im laufenden Spiel zu hell; eigene Ebenenprüfung Kristall: ohne Linienebene 3 pt etwa 55 statt 130 bis 175): die seitlich laufende Lichtwelle nach jedem Anschlag in Glut und Kristall halb so hell */
    c += (glut ? vec3(1.0, 0.96, 0.82) : vec3(1.0)) * clamp(blk, 0.0, 1.0) * exp(-(yb - vP.y) / 2.5) * 0.75;   /* der weiße Block strahlt knapp über die Linie */
    /* 6.5.0: oben weich auslaufen, sonst sieht man die Kante des Lichtbands als Stufe */
    if (uScene > 2.5 && uScene < 3.5) { float dd = yb - vP.y, lm = dot(c, vec3(0.3, 0.59, 0.11)), cap = mix(mix(mix(0.55, 0.18, clamp(boost * 1.3, 0.0, 1.0)), 1.0, clamp(bn2, 0.0, 1.0)), 0.4, smoothstep(3.0, 7.0, dd)); c *= min(1.0, cap / max(0.001, lm)) * mix(0.7, 0.55, smoothstep(1.0, 7.0, dd));   /* Runde 59 (Prüfer 58 A7: Teich-Linie 3/5/10 pt 130/99/74 gegen Referenz Thema 4 112/87/55, Ziel 118/92/60, Vorschlag Grundschein bei 5 bis 10 pt um ein Fünftel senken): Grundschein dicht an der Linie 0,7 statt 0,85, nach oben bis 0,55 */   /* Runde 58 (Prüfer 57 A5: Teich-Linie 3/5/10 pt 144/107/72 gegen Referenz Thema 4 112/87/55, Ziel etwa 118/92/60; eingefrorene Anschläge: die Helligkeitsgrenze greift bei 3 pt nicht, dort trägt der Grundschein vor Ringen und Blitz den Großteil): Teich-Grundschein über der Linie 15 % leiser */
      float ndT = 999.0; for (int j = 0; j < 16; j++) { if (j >= uActN) break; ndT = min(ndT, abs(vP.x - uAct[j].x)); }
      float capW = mix(0.3, 1.0, exp(-pow(ndT / 2.0, 2.0))), mWT = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mWT - capW) * smoothstep(0.4, 1.4, dd) * exp(-pow(ndT / 26.0, 2.0))); }   /* Runde 55 (Prüfer r61 A1; eigene Ebenenprüfung nach dem ersten Schritt: der Stern trägt nichts mehr bei, fast weiß 3 pt über der Linie entsteht aus Linienschein und Ring-Funken zusammen, ohne Linie 4 bis 7,5 pt, mit 17,5 bis 27): das Teich-Linienlicht über der Linie darf nur dicht an der Anschlagmitte (etwa 2 pt) weiß sein, im Umkreis von etwa 26 pt wird nur sein Weißanteil abgezogen, die Farbe bleibt; vor den Ringen, die bleiben unverändert */   /* Runde 44 (Ebenen einzeln über die Farbe abgeschaltet: nur ohne Linienebene schrumpft der grüne Hof, Median etwa 18 statt 22 bis 25 pt; Prüfer r50: hell 25,5 bis 35 pt, Referenz Thema 4 17 bis 20): neben der klingenden Taste hält die Linienebene ihr Licht dicht an der Linie stark zurück, über der Taste und zwischen den Noten bleibt es */   /* Runde 39 (Prüfer r45: grüner Hof 28 bis 42 pt, Referenz Thema 4 16 bis 19; Ebenenprüfung: der Hof kommt aus der Linienebene): auch dicht an der Linie neben der eigenen Taste höchstens halb hell */   /* Runde 35 (Prüfer r41: Teich-Anschlag 3 pt über der Linie 40 bis 44 pt hell, eigene Ebenenprüfung: ohne die Linienebene 24 pt; das helle Grün des Saums zählt als weiß): im Teich ist der Saum ab 2 pt über der Linie höchstens halb hell */   /* Runde 44 (Prüfer r49: hell 3 pt über der Linie rechts 24,5 bis 55 pt, Referenz Thema 4 17 bis 19; die Grenze folgte der beim Anschlag verbreiterten Glocke): Grenze nur noch über der eigenen Taste offen */
    if (uScene > 2.5 && uScene < 3.5 && uFx > 0.5) { float dd = yb - vP.y, rq = clamp(rw, 0.0, 1.2) * smoothstep(0.3, 1.3, dd) * (1.0 - smoothstep(7.0, 10.0, dd)), mR0 = min(c.r, min(c.g, c.b)); c += mix(rwc / max(0.001, rw), vec3(0.94, 0.95, 1.0), 0.7) * rq * 1.3; a = max(a, clamp(rq, 0.0, 1.0) * 0.85);
      float ndR = 999.0; for (int j = 0; j < 16; j++) { if (j >= uActN) break; ndR = min(ndR, abs(vP.x - uAct[j].x)); }   /* Runde 58 (Prüfer 57 A5: teich_1 bei 24,50 s grüner Ton 3 pt über der Linie 29,5 pt mintweiß #CDFFC3, Referenz Thema 4 höchstens 15,1; eigene Prüfung angehalten bei 24,30 bis 25,05 s: ohne Linienebene 3,5 pt, ohne den Ringanteil der Linie 5 bis 13,5 statt 14,5 bis 23 pt, ohne Linienblitz kaum anders): der Ringanteil der Linie darf nahe klingender Töne (etwa 26 pt) den kleinsten Kanal nicht über den Stand davor und 0,3 heben, Weiß nur in 2 pt um die Tonmitte; Ringform und Farbe bleiben */
      float capR = max(mR0, mix(0.3, 1.0, exp(-pow(ndR / 2.0, 2.0)))), mR = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mR - capR) * smoothstep(0.4, 1.4, dd) * exp(-pow(ndR / 26.0, 2.0))); }   /* Runde 51: helle Ringe und Spritzer liegen über der Grenze */
    if (uFx > 0.5 && flA > 0.004) { float d = yb - vP.y; vec3 fcl = flCs / max(0.001, flWs); float mF0 = min(c.r, min(c.g, c.b));   /* Runde 52 (Prüfer r58 Video): Linienblitz strahlt nur knapp über die Linie, farbig statt weiß (der Anschlagstern bleibt schmal), nur Licht, deckt nichts ab */
      float kfl = min(1.0, 0.55 / max(0.05, dot(fcl, vec3(0.3, 0.59, 0.11)))) * (glut ? 0.9 : ((uScene > 2.5 && uScene < 3.5) ? 0.28 : 1.0)), hol =   /* Runde 58 (Prüfer 57 A5): Teich-Linienblitz über der Linie 0,28 statt 0,4 */ 1.0 - 0.85 * smoothstep(1.2, 3.5, d) * clamp(flK / max(flA, 0.001), 0.0, 1.0);   /* helle Handfarben (Teich-Grün) gedämpft; über der Anschlagmitte ab etwa 2 pt ausgespart, dort sitzt der schmale Stern, so wird der fast weiße Kern nicht breiter */
      /* Runde 57 (Prüfer 56 A7 und A1, Glut und Kristall im laufenden Spiel zu hell an der Linie): Linienblitz in Glut und Kristall farbig 40 % leiser, der kurze weiße Kern bleibt */
      c += mix(fcl, vec3(1.0), 0.12) * flA * (1.4 * exp(-d / 2.4) + 0.35 * exp(-d / 7.0)) * kfl * hol * ((glut || uScene > 3.5) ? 0.45 : 1.0) + vec3(1.0) * flK * ((uScene > 2.5 && uScene < 3.5) ? 0.0 : 0.3) * exp(-d / 1.0);
      if (uScene > 2.5 && uScene < 3.5) { float ndF = 999.0; for (int j = 0; j < 16; j++) { if (j >= uActN) break; ndF = min(ndF, abs(vP.x - uAct[j].x)); }   /* Runde 57 (Prüfer r62 A4: Teich-Akkord A, H, C 3 pt über der Linie auf 37,5 pt fast weiß, Referenz Thema 4 höchstens 15; eigene Ebenenprüfung: ohne Linienebene zerfällt der Block in Einzelkerne, Noten, Funken, Strahl und Stern ändern wenig): der Linienblitz darf zwischen den Tönen den kleinsten Kanal nicht über den Stand davor und nicht über 0,3 heben, nur in 2 pt um jede Tonmitte bleibt Weiß; Ringe unverändert */
        float capF = max(mF0, mix(0.3, 1.0, exp(-pow(ndF / 2.0, 2.0)))), mF = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mF - capF) * smoothstep(0.4, 1.4, d)); } }   /* Teich: kein weißer Anteil über der Linie (fast weiß 3 pt über der Linie sonst über Thema 4) */
    if (glut || (uScene > 0.5 && uScene < 1.5) || uScene > 3.5) { float nd = 999.0, nw = 16.0; vec3 ncol = vec3(1.0); for (int j = 0; j < 16; j++) { if (j >= uActN) break; float dj = abs(vP.x - uAct[j].x); if (dj < nd) { nd = dj; nw = uAct[j].y; ncol = uActCol[j]; } }
      if (uScene < 3.5) { float wN = exp(-pow(nd / max(4.0, nw * 0.6), 2.0)) * 0.85, mx = max(c.r, max(c.g, c.b)); c = mix(c, ncol / max(0.001, max(ncol.r, max(ncol.g, ncol.b))) * mx, wN); }   /* Runde 54 (eigene Ebenenprüfung Mondnacht: der Kern entsteht aus Linie, Note und Funken zusammen, blaues Band plus orange Note gibt Weiß): in Glut und Mondnacht nimmt das Linienlicht über dem Anschlag die Farbe des nächsten Tons an, bei gleicher Helligkeit */
      if (uScene > 3.5) c *= mix(mix(0.9, 0.62, smoothstep(1.0, 8.0, yb - vP.y)), 1.0, exp(-pow(nd / 3.0, 2.0)));   /* Runde 59 (Prüfer 58 A4: Kristall-Linie 3/5/10 pt 133/127/90 gegen Referenz Thema 5 117/99/78, Ziel 3/5 pt um 120/105; eigene Ebenenprüfung eingefroren: ohne Linienebene 44/40/43 statt 120/99/75, ohne Noten 113/94/69, ohne Funken 116/95/68): das ganze Linienlicht über der Linie dicht an der Linie 0,9, nach oben bis 0,62, an der Tonmitte (etwa 3 pt) unverändert, der Kern bleibt */
      float cap = mix(uScene > 3.5 ? 0.5 : 0.36, 1.0, exp(-pow(nd / (uScene > 3.5 ? 8.0 : 2.0), 2.0))), mW = min(c.r, min(c.g, c.b)); c -= vec3(max(0.0, mW - cap) * smoothstep(0.4, 1.4, yb - vP.y) * exp(-pow(nd / 26.0, 2.0))); }   /* Runde 55 (Prüfer r61 A8: Mondnacht 3 pt über der Linie Zeilenmedian Serienbilder 155 statt 175, Standbild 141 statt 169, Referenz Thema 6 und 7 173 und 193): die Weißbegrenzung aus Runde 54 wirkte über die ganze Breite und nahm dem hellblauweißen Linienschein zwischen den Noten das Licht; sie gilt jetzt nur noch im Umkreis von etwa 26 pt um klingende Töne, der Kern wird dadurch nicht breiter */   /* Runde 54 (Prüfer r60 A2: Anschlagkern zu breit, fast weiß 3 pt über der Linie Glut Median 9,0 pt (max 19,5), Mondnacht 14,0 (22,5); Referenz Thema 3 höchstens 2,3, Thema 6 1,6, Thema 7 10,2; Video: je Anschlag ein klarer Lichtpunkt statt weißer Kleckse mit Zacken; eigene Ebenenprüfung am angehaltenen Anschlag: Glut fast ganz aus dem Stern, Mondnacht vor allem aus der Linie, wo blaues Band und oranges Licht zusammen weiß werden) (Prüfer r60 A3: Kristall-Akkord, drei Treffer verschmelzen zu 50 pt Weiß, Schilder kaum lesbar): über der Linie darf das Linienlicht nur dicht an der Anschlagmitte weiß werden (Glut und Mondnacht etwa 2 pt, Kristall wie bisher etwa 8 pt je Ton), daneben wird nur der Weißanteil abgezogen, die Farbe bleibt; bei Akkorden zählt je Ort der nächste Ton, so addieren sich die Kerne nicht; Kosten: eine kurze Schleife über die klingenden Töne, nur im schmalen Linienstreifen */
    float topf = smoothstep(0.0, yb * 0.42, vP.y); c *= topf; a *= topf;
  } else {
    float y = (vP.y - yb) / max(1.0, uFz);
    vec3 band = mix(mix(uLc, (uScene > 2.5 && uScene < 3.5) ? uLc : uRc, smoothstep(0.3, 0.7, u)), uMid, 0.35 * (1.0 - abs(u - 0.5) * 2.0));
    if (glut) band *= mix(vec3(0.68, 0.43, 0.39), vec3(1.0), clamp(bn, 0.0, 1.0));   /* Runde 39: der Linienrand zwischen den Noten tiefrot wie der Saum darüber, der dünne helle Kern bleibt (Referenz Thema 3) */
    if (uScene > 2.5 && uScene < 3.5) band = mix(band * 0.8, vec3(0.6, 0.42, 0.8), 0.55);   /* Runde 51 (Prüfer 50: 1,5 pt ab Linienmitte 151 bis 157, Referenz Thema 4 139): Linienrand etwas leiser */   /* Runde 49 (Prüfer r55, Kern satter): Linienrand im Teich weniger türkis, satter lila */   /* Runde 47 (Prüfer r53: Teich-Linie 1,5 pt über der Mitte L 116 bis 128 #6C6F9B bis #816FB9, Referenz Thema 4 150 #A082C3): Linienrand heller und satter lavendel */ if (uScene > 0.5 && uScene < 1.5) band = mix(band, vec3(0.9, 0.86, 1.0), 0.35);   /* Runde 41 (Prüfer r47: Teich-Linie 1,5 pt über der Mitte Zeilenmedian 189, Referenz Thema 4 141): Linienrand leiser, der weiße Kern bleibt */
    band = mix(band, glut ? vec3(1.0, 0.88, 0.86) : vec3(1.0, 0.97, 1.0), 0.94 * (1.0 - smoothstep(0.16, 0.4, abs(y - 0.5))));   /* Runde 8 (Prüfer r12): Kern 2 bis 3 pt fast weiß statt 1 px */
    bool tch = uScene > 2.5 && uScene < 3.5;
    band += bc * 0.6 * (tch ? clamp(bn / max(boost, 0.001), 0.0, 1.0) : 1.0) + wc * 0.9 * uFx * (tch ? 0.5 : 1.0);   /* Runde 58 (Prüfer 57 A5, eingefrorener Anschlag ohne Lichtwelle 1,5 pt 154 statt 161): im Teich läuft die Lichtwelle auch in der Linie halb so hell */   /* Runde 39: im Teich färbt der Anschlag die Linie nur über der eigenen Taste */
    band += (glut ? vec3(1.0, 0.9, 0.77) : vec3(1.0)) * clamp((glut || tch) ? bn : boost, 0.0, 1.0) * 0.7 * (1.0 - smoothstep(0.0, 0.5, abs(y - 0.5)));   /* Runde 27 (Prüfer r33: Glut-Kern 24 bis 26 pt reinweiß, Ziel etwa 12 pt #FFE6C4): in Glut nur über der eigenen Taste und warm */   /* Runde 7 (Video): an der angeschlagenen Taste glüht die Linie weiß */
    if (uScene > 0.5 && uScene < 1.5) band += vec3(0.09, 0.15, 0.035) * smoothstep(0.5, 0.2, y) * (1.0 - clamp(bn, 0.0, 1.0));   /* Runde 57 (Prüfer r62 A6): die 1,5-pt-Zeile liegt noch im oberen Linienrand, dort derselbe grünlastige Lavendel-Hub */
    band = mix(band, glut ? vec3(1.0, 0.97, 0.86) : vec3(1.0), clamp(blk, 0.0, 1.0));
    if (flA > 0.004) { vec3 fcl = flCs / max(0.001, flWs); float flB = flA * (tch ? 0.6 : 1.0); band = max(band, mix(fcl * 1.15, vec3(1.0), clamp(0.3 + 0.7 * flK / max(flA, 0.001), 0.0, 1.0) * (0.55 + 0.45 * (1.0 - smoothstep(0.1, 0.5, abs(y - 0.5))))) * flB + band * (1.0 - flB)); }   /* Runde 58 (Prüfer 57 A5: Teich-Linie 1,5 pt im Lauf 166 gegen Referenz Thema 4 151; eingefrorener Anschlag: 1,5 pt 172 bis 176 statt 132 ohne Treffer): im Teich leuchtet die Linie beim Anschlag seitlich nur 60 % */   /* Runde 52 (Prüfer r58 Video): die Linie selbst leuchtet beim Anschlag seitlich auf, außen in Handfarbe, zur Mitte weiß (auch ohne Effektstufe, kostet nur ein paar Rechenschritte) */
    c = band; a = 1.0;
  }
  gl_FragColor = vec4(c, a);
}`;

/* ---------- Energieschleier: weiche Bänder steigen aus der gespielten Taste, verdrehen sich und lösen sich auf ---------- */
const VERT_VEIL = addv(VERT_RECT, 'attribute vec3 aCol; attribute vec4 aInfo; varying vec3 vCol; varying vec4 vInfo;', 'vCol = aCol; vInfo = aInfo;');
const FRAG_VEIL = `
uniform float uTime, uGain;
varying vec2 vP; varying vec2 vS; varying vec3 vCol; varying vec4 vInfo;   /* Alter, Zufall, Stärke, hält */
${NOISE}
void main(){
  float h = 1.0 - vP.y / max(1.0, vS.y);           /* 0 an der Linie, 1 oben */
  float age = vInfo.x, sd = vInfo.y, st = vInfo.z;
  float grow = clamp(age / 0.45, 0.0, 1.0);
  if (h > grow) discard;
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5);
  float acc = 0.0;
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    float sway = (noise(vec2(h * 2.2 - uTime * 0.7 + sd * 9.0 + fk * 3.1, fk)) - 0.5) * 1.3 * h;
    float wdt = 0.10 + 0.22 * h * (0.6 + 0.4 * noise(vec2(h * 3.0 + fk, uTime * 0.5 + sd)));
    float tw = 0.55 + 0.45 * sin(h * 9.0 - uTime * 3.0 + fk * 2.1 + sd * 5.0);   /* das Band dreht sich: mal breit, mal Kante */
    acc += exp(-pow((x - sway) / (wdt * (0.35 + 0.65 * tw)), 2.0)) * (0.5 + 0.5 * tw) * (1.0 - fk * 0.22);
  }
  float fade = (1.0 - smoothstep(0.35, 1.0, h / max(0.01, grow))) * smoothstep(0.0, 0.06, h + 0.02);
  float a = acc * fade * st * 0.34 * uGain * (1.0 - smoothstep(0.72, 1.0, abs(x)));   /* Runde 8: seitlich weich auslaufen, sonst harte Kante am Rand der Fläche */
  vec3 vc = mix(vCol, vec3(1.0), 0.18);
  if (uGain > 1.5) { vc = mix(vc, vec3(1.0, 0.8, 0.34), 0.8 * smoothstep(0.15, 0.45, vCol.r - vCol.b)); vc = mix(vc, vec3(0.45, 0.52, 1.0), smoothstep(0.05, 0.22, h) * 0.9); a *= mix(0.6, 1.0, smoothstep(0.2, 0.45, h)); }   /* Runde 52 (Prüfer 51: Hof lachsrot, links 10/20 pt bei Dreiklängen zu hoch): Fuß goldorange, Zungen ein Viertel leiser */   /* Runde 51 (Prüfer 50: Mondnacht links 20 pt Zeilenmedian bis 164, Referenz Thema 6 und 7 67 bis 97; eigene Probe ohne Schleier: 150 auf 113): in Mondnacht (nur dort ist die Verstärkung 1,8) die Zungen nur am Fuß in Notenfarbe, darüber kühles Violettblau und etwas durchscheinender */
  gl_FragColor = vec4(vc * a, 0.0);
}`;

/* ---------- Funken, Sterne, Ringe, Lichtpunkte ---------- */
/* ---------- Runde 46: Funkenstaub über jedem klingenden Ton ---------- */
/* Prüfer r51 und eigene Zählung r52: Flecken je Treffer (6 bis 60 pt über der Linie, ±40 pt) Glut 15, Mondnacht 17, Teich 15, Kristall 23; Referenz Thema 3 40 bis 62, Thema 7 65 bis 92, Thema 4 35 bis 47.
   Mehr Teilchen gehen nicht (Vorrat 300, Masterprompt 10.2), darum rechnet der Grafikchip den feinen Staub selbst: ein Raster aus winzigen Lichtpunkten, die langsam steigen, funkeln und nach oben und außen ausdünnen. */
/* ---------- 13.12. Sternenhimmel und schwebende Lichtteilchen (Marvin: Niveau der Videos; Piano-Tutorial: Sternenhimmel mit funkelnden Punkten,
   Vorbildvideo Perfect Pair und Referenz Thema 1: Lichtteilchen über der Linie). Nur Licht dazu (addiert), über dem Hintergrund und unter den Noten.
   Feine Sterne in 11-pt-Zellen, wenige helle Funkelsterne mit Kreuzstrahl in 58-pt-Zellen, zur Trefferlinie hin aus; dazu langsam steigende
   Lichtteilchen in der unteren Bühnenhälfte, links in der Farbe der linken Hand, rechts der rechten. Stärke je Thema (uK, uMote), Klassik mit zartem Nebelband. ---------- */
const FRAG_STARS = NOISE + `
uniform float uTime, uK, uMote, uNeb, uKT, uW; uniform vec3 uTint, uL, uR;
varying vec2 vP; varying vec2 vS; varying vec2 vScr;
void main(){
  vec2 p = vScr; float yN = p.y / max(1.0, uKT);
  vec3 c = vec3(0.0);
  if (uK > 0.0) {
    { vec2 g = p / 11.0, ci = floor(g), cf = fract(g); float h = hash(ci + 3.7);
      if (h < 0.42) { vec2 o = 0.2 + 0.6 * vec2(hash(ci + 1.3), hash(ci + 7.9)); float r = length((cf - o) * 11.0), b = pow(hash(ci + 5.1), 2.2);
        float tw = 0.62 + 0.38 * sin(uTime * (1.1 + 2.3 * hash(ci + 2.2)) + 30.0 * h);
        c += mix(uTint, vec3(1.0), 0.55) * exp(-r * r / 0.42) * (0.10 + 0.6 * b) * tw; } }
    { vec2 g = p / 58.0, ci = floor(g), cf = fract(g); float h = hash(ci + 11.3);
      if (h < 0.3) { vec2 o = 0.15 + 0.7 * vec2(hash(ci + 4.4), hash(ci + 9.1)); vec2 d = (cf - o) * 58.0; float r = length(d);
        float tw = pow(0.5 + 0.5 * sin(uTime * (0.7 + 1.6 * hash(ci + 6.6)) + 50.0 * h), 3.0), ln = 3.0 + 6.0 * tw;
        float core = exp(-r * r / 1.1), crs = 0.5 * (exp(-abs(d.y) * 1.7 - abs(d.x) / ln) + exp(-abs(d.x) * 1.7 - abs(d.y) / ln)), halo = 0.16 * exp(-r / 4.0);
        c += mix(uTint, vec3(1.0), 0.72) * (core * 0.95 + (crs * 0.6 + halo) * (0.3 + 0.7 * tw)) * (0.45 + 0.55 * hash(ci + 2.9)); } }
    if (uNeb > 0.0) { float n = fbm(vec2(p.x * 0.006 + p.y * 0.0025, p.y * 0.009) + uTime * 0.004), band = exp(-pow((p.y / max(1.0, uKT) - 0.18 - 0.35 * p.x / max(1.0, uW)) / 0.22, 2.0));
      c += mix(uTint, uR, 0.35) * smoothstep(0.42, 0.78, n) * band * 0.07 * uNeb; }
    c *= uK * smoothstep(0.98, 0.78, yN) * smoothstep(0.0, 0.05, yN);
  }
  if (uMote > 0.0) {
    float env = smoothstep(0.38, 0.8, yN) * smoothstep(1.0, 0.9, yN);
    vec3 hc = mix(uL, uR, smoothstep(0.36, 0.64, p.x / max(1.0, uW)));
    for (int L = 0; L < 2; L++) {
      float fL = float(L), cs = 24.0 + 10.0 * fL;
      vec2 g = vec2(p.x + 4.0 * sin(p.y * 0.035 + uTime * 0.7 + fL * 2.0), p.y + uTime * (13.0 + 7.0 * fL) + fL * 31.0), ci = floor(g / cs), cf = g - ci * cs;
      float h = hash(ci + vec2(fL * 5.3, 1.9));
      if (h < 0.2) { vec2 o = (0.25 + 0.5 * vec2(hash(ci + 3.3), hash(ci + 8.1))) * cs; float r = length(cf - o), r0 = mix(0.7, 1.5, hash(ci + 6.2));
        float tw = 0.55 + 0.45 * sin(uTime * (2.0 + 4.0 * hash(ci + 4.7)) + 20.0 * h);
        c += mix(hc, vec3(1.0), 0.35) * (exp(-r * r / (r0 * r0)) * 0.85 + exp(-r / (r0 * 2.6)) * 0.12) * tw * env * uMote; }
    }
  }
  gl_FragColor = vec4(c, 0.0);
}`;
const VERT_DUST = addv(VERT_RECT, 'attribute vec4 aCol; attribute vec4 aInfo; varying vec4 vCol; varying vec4 vInfo;', 'vCol = aCol; vInfo = aInfo;');
const FRAG_DUST = `
uniform float uTime, uStyle;
varying vec2 vP; varying vec2 vS; varying vec4 vCol; varying vec4 vInfo;
float dh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  float d = vS.y - vP.y, age = vInfo.x, seed = vInfo.z;
  bool mn = uStyle > 0.5 && uStyle < 1.5, th = uStyle > 2.5 && uStyle < 3.5, gl = uStyle > 1.5 && uStyle < 2.5;
  float cs = mn ? 3.6 : (th || gl ? 4.3 : 4.8), vy = mn ? 15.0 : (th ? 19.0 : 27.0), den = mn ? 0.88 : (th ? 0.75 : (gl ? 0.8 : 0.42));
  float x = vP.x - vS.x * 0.5 + 1.6 * sin(d * 0.13 + seed * 6.0 + uTime * 0.9);
  float wx = 9.0 + 0.62 * d, env = exp(-pow(x / wx, 2.0)) * exp(-d / ((mn || gl) ? 24.0 : 16.0)) * smoothstep(2.5, 7.0, d) * (0.5 + 0.5 * exp(-age / 0.6));
  float sum = 0.0, sw = 0.0;
  for (int L = 0; L < 2; L++) {
    float fL = float(L);
    vec2 g = vec2(x + fL * cs * 0.5, d - uTime * vy * (1.0 + 0.45 * fL) + seed * 41.0 + fL * 17.0), ci = floor(g / cs), cf = g - ci * cs;
    float h = dh(ci + vec2(seed * 13.0, fL * 7.1));
    if (h < den * env * (mn ? 1.0 : gl ? 0.3 : 0.2)) {   /* Runde 55: Glut-Staub (runde Punkte) 0,8 auf 0,3, die Funkenstriche übernehmen */   /* Runde 54 (Prüfer 54 A5: Glut 19 und Mondnacht 18 Lichtpunkte je Treffer gegen Referenz Thema 3 40 bis 55 und Thema 7 42): in Glut und Mondnacht wieder etwa so viele Körner wie vor Runde 53, aber kleiner, schärfer, öfter weiß blitzend und enger im Kegel über dem Treffer (Abklingen 24 statt 34 pt) */   /* Runde 53 (Prüfer 53: Video 62 %, „die App zerfasert in Kleinteile“; eigene Zählung kleiner heller Einzelflecken über der Linie): Funkenstaub auf etwa ein Viertel, die Körner größer und weicher, nur wenige blitzen */   /* Runde 50 (Prüfer r56: weniger matte Glimmpunkte): Staub um ein Drittel lichter, außer in Mondnacht (dort Glitzerstaub wie Thema 6 und 7) */
      vec2 o = (0.3 + 0.4 * vec2(dh(ci + 3.1), dh(ci + 8.7))) * cs; float r0 = (mn || gl) ? mix(0.45, 0.8, dh(ci + 5.5)) : mix(0.75, 1.2, dh(ci + 5.5)), rr = length(cf - o);
      float tw = 0.5 + 0.5 * sin(uTime * (5.0 + 9.0 * dh(ci + 1.7)) + 40.0 * h), gs = exp(-rr * rr / (r0 * r0));
      sum += gs * (0.55 + 0.45 * tw) * (0.6 + 0.4 * env);
      sw += gs * step(mn ? 0.45 : gl ? 0.6 : 0.85, dh(ci + 9.9)) * pow(tw, mn ? 4.0 : 6.0) * (0.55 + 0.45 * env);   /* Runde 50 (Prüfer r56: helle Funken fehlen, Mondnacht 13 gegen Thema 6/7 91/123): knapp die Hälfte der Staubkörner (Mondnacht sieben Zehntel) blitzt beim Funkeln kurz weiß auf */
    }
  }
  vec3 c = gl ? mix(vCol.rgb, vec3(1.0, 0.82, 0.5), 0.6) : mix(vCol.rgb, vec3(1.0), mn ? 0.6 : 0.5);
  float a = sum * vCol.a * 1.25;
  gl_FragColor = vec4(c * a + (gl ? vec3(1.0, 0.93, 0.78) : vec3(0.95, 0.97, 1.0)) * min(sw, 1.0) * vCol.a * 1.6, a);
}`;

const VERT_SPARK = `
attribute vec4 aP; attribute vec4 aV; attribute vec4 aCol;   /* Mitte, Größe, Art | Richtung, Streckung | Farbe, Deckkraft */
varying vec2 vQ; varying vec4 vCol; varying float vKind; varying float vStr; varying float vHeat; varying float vSz;
void main(){
  vec2 q = position.xy * 2.0 - 1.0; vHeat = aV.w;   /* Runde 50: Hitze des Funkenkopfs */
  float kind = aP.w, sz = aP.z, sk = step(9.5, aV.z), str = sk > 0.5 ? aV.z - 10.0 : max(1.0, aV.z);   /* Runde 55: Funkenstrich schmaler (0,7) */
  vec2 dir = length(aV.xy) > 0.001 ? normalize(aV.xy) : vec2(0.0, -1.0), nrm = vec2(-dir.y, dir.x);
  vec2 off = kind < 0.5 ? dir * q.y * sz * str + nrm * q.x * sz * (sk > 0.5 ? 0.7 : 1.0) : (kind > 2.5 && kind < 3.5 ? vec2(q.x, q.y * 0.42) * sz : (kind > 3.5 ? vec2(q.x, q.y * 0.4) * sz : q * sz));   /* Runde 51: Art 4 = flacher Wellenring im Teich */   /* Runde 52: Fläche höher (0,4 statt 0,3), passt zur höheren Ellipse */
  vSz = sz; vQ = q; vCol = aCol; vKind = kind + 0.3 * sk; vStr = str;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(aP.xy + off, 0.0, 1.0);
}`;
const FRAG_SPARK = `
uniform float uBl, uKS;
varying vec2 vQ; varying vec4 vCol; varying float vKind; varying float vStr; varying float vHeat; varying float vSz;
void main(){
  float r = length(vQ), a, wh = 0.0;
  if (vKind > 0.2 && vKind < 0.5) { float uh = 1.0 - 1.0 / vStr, hd = exp(-(vQ.x * vQ.x * 4.0 + pow((vQ.y - uh) * vStr, 2.0) * 4.0)), tl = exp(-vQ.x * vQ.x * 5.0) * pow(clamp((vQ.y + 1.0) / (uh + 1.0), 0.0, 1.0), 1.5) * step(vQ.y, uh);
    a = min(1.0, hd * (1.0 + 1.7 * vHeat) + 1.0 * tl); wh = vHeat * smoothstep(0.2, 0.7, hd) * 0.8; }   /* Runde 55 (Prüfer 55 A5, Referenz Thema 3): feiner leuchtender Strich, hinten dunkel, vorn heller Kopf */
  else if (vKind < 0.5 && uKS > 0.5) { vec2 qd = vec2(vQ.x * 1.6, vQ.y * 0.9); float dm = abs(qd.x) + abs(qd.y); a = smoothstep(0.75, 0.45, dm) * 1.2 + (exp(-vQ.x * vQ.x * 60.0) + exp(-vQ.y * vQ.y * 60.0)) * exp(-length(vQ) * 2.2) * 0.8; wh = 0.35 + 0.4 * vHeat; }   /* 15.12. Feinschliff Kristall (3 Prüfer: runde Kometen statt Kristallsplitter, Vorbild Thema 5): kantiger Splitter mit Kreuzglanz */
  else if (vKind < 0.5) { float dh = vQ.y * vStr - (vStr - 1.0), hd = exp(-(vQ.x * vQ.x + dh * dh) * 6.0); a = min(1.0, hd * (1.0 + 1.7 * vHeat)) + 0.4 * exp(-vQ.x * vQ.x * 10.0) * smoothstep(-2.0 * vStr + 1.0, 0.0, dh) * step(dh, 0.0) * (1.0 - 0.35 * vHeat);
    wh = vHeat * smoothstep(0.2, 0.7, hd) * 0.8; }   /* Runde 50 (Prüfer r56: Funken zu matt, Spitze L über 200 Glut 11 gegen Thema 3 44): heiße Funken mit weißglühendem, randlos hellem Kopf (deckt auch bei 1 pt Größe ein ganzes Pixel) und farbigem Schweif */   /* Runde 8 (Prüfer r12: Funken wie Kommas): runder heller Kopf, kurze feine Spur dahinter */
  else if (vKind < 1.5) { float an = atan(vQ.y, vQ.x), ray = pow(abs(cos(an * 4.0)), 40.0) * (0.6 + 0.4 * pow(abs(cos(an * 2.0)), 6.0));
    a = ray * exp(-r * 1.6) * 1.2 + exp(-r * r * 40.0) * 0.9; }   /* Stern mit 8 Strahlen */   /* Runde 51 (Prüfer r57: Anschlagkern als Fleck statt Stern; eigene Ebenenprüfung an frischen Anschlägen mit angehaltener Bildschleife: ohne Funken fast weiß 3 pt über der Linie Mondnacht 6,5 statt 13,5 pt, Teich 6,5 statt 19,5 pt): der Blitzstern beim Anschlag mit kleinem Kern (vorher etwa 10 pt fast weiß) und dünneren, längeren Strahlen */
  else if (vKind < 2.5) a = exp(-r * r * 7.0);                                                     /* Lichtpunkt */
  else if (vKind < 3.5) a = exp(-pow((r - 0.85) / 0.06, 2.0));                                      /* Ring auf der Linie */
  else { vec2 P = vec2(vQ.x, vQ.y * 0.4) * vSz; float A = 0.86 * vSz, B = A * 0.22, e = length(vec2(P.x / A, P.y / B)), g = length(vec2(P.x / (A * A), P.y / (B * B))) / max(e, 0.001), dd = (e - 1.0) / max(g, 0.001);
    float k1 = exp(-dd * dd / 0.22), k2 = exp(-dd * dd / 0.9);   /* Runde 55 (Prüfer r61 A7: Ringlinien 2 bis 2,5 pt dick gegen Ref 4 etwa 1 pt, Zeilenanteil L über 140 bei 6 pt 63 gegen 29 %): Linie etwa 0,9 pt, klar und hell, kaum Saum; die drei Ringe liegen weiter auseinander (siehe hit), damit sie auch oben und unten getrennt lesen */
    a = (min(1.1, k1 * 2.0) + 0.12 * k2) * (P.y < 0.0 ? 1.0 : 0.8) * mix(0.4, 1.0, smoothstep(2.0, 7.0, abs(P.x))) * (1.0 - 0.85 * uBl); wh = 0.38 * k1; }   /* Runde 55: heller Kern */   /* Runde 54 (eigene Sichtprüfung: mit der alten Abblendung blieben von den inneren Ringen nur seitliche Haken wie < >): über dem Notenfuß nur noch auf 40 % und nur in der Mitte (2 bis 7 pt), damit die Ellipsen ringsum geschlossen lesen */   /* Runde 54: Linienkern etwas leiser und weniger weiß (Ziel Band 0 bis 40 pt L über 220 unter 4 %; grüne Ringe lagen im Kern über 220) */   /* Runde 54: Ellipse flach (Höhe 0,205 der Breite statt 0,36, außen knapp 10 pt hoch), Farbsaum schmaler und leiser, damit die eng liegenden Scheitel nicht zu einem Band verschmelzen; der untere Bogen liegt jetzt über der Linie und ist fast so hell wie der obere; die Abblendung über dem Notenfuß an die kleineren Ringe angepasst (siehe unten) */   /* Runde 53c (Koordinator nach Prüfer r59 A1 und A8: Teich-Anschlag flau, satt-hell 40 bis 0 pt über der Linie 1,2 gegen Referenz Thema 4 4,0 %; Vorschlag Teich-Anschlag satt violett): Ringe in satter Notenfarbe statt fast weiß; nur der dünne Linienkern (etwa 1,3 pt) ist leicht aufgehellt und trägt L um 200, beidseits je etwa 1 pt satter Farbsaum (Sättigung über 0,4, hellster Kanal über 200), damit die Linien als farbige Wasserringe lesen und nicht als weißer Brei */   /* Runde 52 (Prüfer r58: Linien über L 200): Ellipse höher (0,36 statt 0,3 der Breite, Scheitel etwa 12 pt über der Linie), Strich etwas kräftiger und heller */   /* über dem Kern (Lichtsäule, Notenfuß) treten die Ringe zurück, sonst lagen ihre flachen Scheitel als weißer Balken 3 bis 6 pt über der Linie */   /* Runde 51 (Prüfer r57: Teich-Ringe nicht als Ringe lesbar, 4 pt über der Linie springt Thema 4 zwischen 185 bis 217 und 80 bis 110, die App fällt glatt ab; Vorschlag Ellipsenlinien 1 bis 1,5 pt stark, 40 bis 60 pt breit, Kern über L 200): scharfe Ellipsenlinie mit fester Strichstärke von etwa 1,5 pt in Punkten, unabhängig von der Größe, Linienkern auf etwa L 200 begrenzt (eigene Messung im Ringtest 197 bis 207), die untere Hälfte vor den Tasten etwas leiser; im Leuchten-Durchgang fast aus (uBl) */
  a *= vCol.a;
  vec3 cc = vKind > 3.5 ? clamp(mix(vec3(dot(vCol.rgb, vec3(0.3, 0.59, 0.11))), vCol.rgb, 1.6), 0.0, 1.0) : vCol.rgb;   /* Runde 53c: Wellenringe (Art 4) mit kräftiger gesättigter Notenfarbe und ohne den Grundanteil Weiß */
  gl_FragColor = vec4(mix(cc, vec3(1.0), max(wh, vKind > 0.5 && vKind < 1.5 ? 0.55 : (vKind > 3.5 ? 0.0 : (vKind > 0.2 && vKind < 0.5 ? 0.06 : 0.25)))) * a, 0.0);
}`;

/* ---------- Lichtsäulen über klingenden Tasten (wie auf den Bildern) ---------- */
const VERT_BEAM = addv(VERT_RECT, 'attribute vec4 aCol; varying vec4 vCol;', 'vCol = aCol;');
/* Runde 13 (Prüfer r18, Referenzbild Thema 3: über jeder fallenden Note eine Lichtspur, etwa 50 pt, läuft nach oben aus) */
const FRAG_TAIL = `
uniform float uNT, uLS;
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5), b = vP.y / max(1.0, vS.y);   /* b: 1 an der Note, 0 oben */
  float dp = (1.0 - b) * vS.y, tw = mix(0.62, 1.0, smoothstep(0.0, 12.0, dp)); if (uNT > 0.5) tw = mix(1.0, 0.8, 1.0 - b); x /= tw;   /* Runde 28 (Prüfer r34: Spur begann 1,6 Noten breit mit harter Kante über der Note, wirkte wie ein Balken): unten auf Notenbreite verjüngt und weich angesetzt */
  float a = (exp(-pow(abs(x) / 0.68, 4.0)) * 0.8 + exp(-x * x * 10.0) * 0.25) * pow(b, 1.4) * mix(0.45, 1.0, smoothstep(0.0, 5.0, dp)) * vCol.a;   /* Runde 14 (Prüfer r19: Spur nur 3,5 bis 4 pt breit): so breit wie die Note, seitlich weich */
  if (uNT > 0.5) a = (exp(-pow(abs(x) / 0.62, 4.0)) * 0.7 + exp(-x * x * 7.0) * 0.45) * pow(b, 1.25) * smoothstep(0.0, vS.x * 0.75, dp) * vCol.a;   /* 15.12. nt15: Spur so breit wie die Note, mit hellem Kern, setzt in der Note an (keine Lücke) */
  if (uLS > 0.5) { float ax = abs((vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5)), fd = pow(b, 0.75) * smoothstep(0.0, vS.x * 0.4, dp);
    float rim = exp(-pow((ax - 0.6) / 0.035, 2.0)), fill = 1.0 - smoothstep(0.55, 0.62, ax), core = exp(-ax * ax * 14.0);
    a = (rim * 0.95 + fill * (0.16 + 0.1 * b) + core * 0.32 + exp(-pow(max(0.0, ax - 0.6) / 0.12, 2.0)) * 0.12) * fd * vCol.a;
    gl_FragColor = vec4(mix(vCol.rgb, vec3(1.0), 0.3 * rim + 0.2 * core) * a, 0.0); return; }   /* 15.12. ls15 (Blindprüfer: kurze Kästen mit getrennter Farbsäule; Vorbild Thema 3, 5, 7: lange Glassäule, die nach oben ausläuft): die Spur wird die obere Säule der Note, so breit wie die Note, mit hellen Glaskanten, leiser Füllung und hellem Kern */
  gl_FragColor = vec4(vCol.rgb * a, 0.0);
}`;
const FRAG_BEAM = `
uniform float uTime;
varying vec2 vP; varying vec2 vS; varying vec4 vCol;   /* Farbe, Stärke */
void main(){
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5), h = 1.0 - vP.y / max(1.0, vS.y);
  float core = exp(-x * x * 40.0), soft = exp(-x * x * 5.0);
  float fl = 0.85 + 0.15 * sin(uTime * 23.0 + vS.x) * sin(uTime * 7.0 + h * 9.0);
  float cw = smoothstep(0.3, 0.85, vCol.a);   /* Runde 11 (Prüfer r16: Fäden zwischen den Noten): der helle Kern gehört nur zum frischen Anschlag, danach bleibt eine weiche Säule */
  core = exp(-x * x * 9.0);   /* Runde 22 (Prüfer r28: 3 pt breite Lichtnadel bis 100 pt hoch, wirkt wie ein Laserstrich; Referenz Thema 3: notenbreite weiche Säule): Kern breiter, kürzer und leiser */
  float a = (core * 0.42 * cw * pow(1.0 - h, 2.2) + soft * 0.22) * pow(1.0 - h, 1.8) * vCol.a * fl;
  gl_FragColor = vec4(mix(vCol.rgb, vec3(1.0), core * 0.25) * a, 0.0);
}`;
/* ---------- Effekte 13.12.: Tastenlicht. Die klingende Taste wirft weiches Licht auf die Nachbartasten (Masterprompt 10.1 „dezenter Lichthof auf benachbarten Tasten“)
   und als nasse, senkrecht verschmierte Lichtbahn in den Boden unter der Klaviatur (Referenz Thema 3, 5, 7; offener Punkt „nasse Spiegelung“) ---------- */
const FRAG_KGLOW = `
uniform float uKH, uGain, uTime, uTilt;
varying vec2 vP; varying vec2 vS; varying vec4 vCol;   /* Farbe, Stärke */
${NOISE}
void main(){
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5), y = vP.y;   /* x: -1..1 über 3,4 Tastenbreiten, y: Punkte ab Tastenoberkante */
  float kw = vS.x / 3.4, ax = abs(x) * 1.7;   /* ax in Tastenbreiten */
  float a = 0.0; vec3 col = vCol.rgb;
  if (y < uKH) {
    if (uTilt > 0.5) discard;   /* schräge Klaviatur: den Hof auf den Tasten zeichnet die Klaviatur selbst */
    float side = exp(-pow(max(0.0, ax - 0.42) / 0.75, 2.0)) * smoothstep(0.38, 0.62, ax);   /* nur neben der eigenen Taste */
    a = side * mix(0.42, 0.12, y / uKH) * uGain;
  } else {
    float d = y - uKH, cx = ax / 0.55;
    float st = 0.65 + 0.35 * noise(vec2(vP.x * 0.35 + vS.x, d * 0.09 - uTime * 0.25));
    a = (exp(-cx * cx * 2.2) * 0.55 + exp(-cx * cx * 12.0) * 0.5) * exp(-d / (kw * 3.2)) * smoothstep(0.0, 3.0, d) * st * uGain;
    col = mix(col, vec3(1.0), 0.25 * exp(-cx * cx * 12.0));
  }
  a *= vCol.a;
  gl_FragColor = vec4(col * a, 0.0);
}`;
/* ---------- 13.12. Folgepaket (Blindprüfer: beim Anschlag ein weißer Stern mit 4 bis 6 Strahlen, 50 bis 80 px): großer Lichtstern, der nach dem Anschlag in etwa 0,3 s verlischt ---------- */
const FRAG_HSTAR = `
varying vec2 vP; varying vec2 vS; varying vec4 vCol;   /* Farbe, Stärke */
void main(){
  vec2 q = (vP - vS * 0.5) / (vS * 0.5); float r = length(q);
  if (r > 1.0) discard;
  float R = vS.x * 0.5, rp = r * R;   /* Radius in Punkten */
  float vx = (exp(-q.x * q.x * R * R / 0.5) + 0.35 * exp(-q.x * q.x * R * R / 4.0)) * pow(1.0 - min(1.0, abs(q.y)), 1.2) * 1.7;   /* senkrechter Strahl, etwa 1 pt breit */
  float hz = (exp(-q.y * q.y * R * R / 0.45) + 0.3 * exp(-q.y * q.y * R * R / 3.5)) * pow(1.0 - min(1.0, abs(q.x)), 1.3) * 1.5;   /* waagerechter Strahl */
  vec2 d = vec2(q.x + q.y, q.x - q.y) * 0.7071;
  float dg = (exp(-d.x * d.x * R * R / 0.35) * pow(1.0 - min(1.0, abs(d.y) * 1.5), 2.2) + exp(-d.y * d.y * R * R / 0.35) * pow(1.0 - min(1.0, abs(d.x) * 1.5), 2.2)) * 0.8;   /* kurze Schrägstrahlen */
  float core = exp(-rp * rp / 5.0) * 0.9 + exp(-rp / 7.0) * 0.18;
  float a = (vx + hz + dg) * smoothstep(1.0, 3.0, rp) + core;
  vec3 c = mix(vCol.rgb, vec3(1.0), 0.55 + 0.35 * exp(-rp / 6.0));
  gl_FragColor = vec4(c * a * vCol.a, 0.0);
}`;
/* ---------- 14.12. Licht der Spielansicht (Masterprompt Referenzniveau, Abschnitt 2: „der kurze Stern sitzt genau am Kontakt“; Blindprüfer: Stern an der Kontaktstelle fehlt):
   Kontaktstern genau auf der Trefferlinie über der klingenden Taste. Beim Anschlag etwa 0,3 s ein heller Stern (weißglühender Kern, Hof in Notenfarbe,
   lange waagerechte Strahlen auf der Linie, kürzere senkrechte), solange der Ton klingt bleibt ein kleiner glühender Kontaktpunkt.
   Liegt in der Schriftszene über Klaviatur und Händen, aber unter den Notenbuchstaben, damit die nächste Note lesbar bleibt. ---------- */
const FRAG_CSTAR = `
uniform float uTime, uRay, uHF, uSB, uFS, uV2;
varying vec2 vP; varying vec2 vS; varying vec4 vCol; varying vec4 vInfo;   /* vInfo: x Frische 0..1, y Zufallswert */
void main(){
  vec2 d = vP - vS * 0.5; d.y = -d.y;   /* in Punkten, y nach oben */
  float R = vS.x * 0.5, fr = vInfo.x, rp = length(d);
  float cs = mix(1.7, 2.5, fr) * (1.0 + 0.6 * uHF) * (1.0 - 0.4 * uSB), core = exp(-rp * rp / (2.0 * cs * cs));
  float inner = exp(-rp / (mix(3.2, 4.6, fr) * (1.0 - 0.35 * uSB)));
  float hs = mix(7.5, 13.0, fr) * (1.0 + 0.45 * uHF), halo = exp(-rp * rp / (2.0 * hs * hs));
  float lh = mix(mix(9.0, 26.0, fr), mix(24.0, 42.0, fr), uHF) * uRay, lv = mix(mix(6.0, 17.0, fr), mix(14.0, 26.0, fr), uHF) * uRay;   /* 15.12. hf15 (aus; Blindprüfer: im Vorbild ist der Anschlag am hellsten, mit Lichtblitz in die Taste): größerer Stern, langer Strahl entlang der Linie, Strahl nach unten so stark wie nach oben */
  lh *= 1.0 + 0.55 * uSB; lv *= 1.0 + 0.8 * uSB;   /* 15.12. ls15 (Blindprüfer: Stern kleiner und weicher als im Vorbild, dort langer Strahl nach oben und entlang der Linie) */
  float rh = (exp(-d.y * d.y / 0.3) + 0.25 * exp(-d.y * d.y / 2.0)) * exp(-abs(d.x) / (lh * 0.36));
  float rv = (exp(-d.x * d.x / 0.28) + 0.25 * exp(-d.x * d.x / 1.8)) * exp(-abs(d.y) / (lv * 0.36)) * (d.y > 0.0 ? 1.0 : mix(0.4, 1.15, uHF));
  vec2 e = vec2(d.x + d.y, d.x - d.y) * 0.7071;
  float rd = (exp(-e.x * e.x / 0.3) * exp(-abs(e.y) / 2.6) + exp(-e.y * e.y / 0.3) * exp(-abs(e.x) / 2.6)) * (d.y > 0.0 ? 1.0 : 0.3) * 0.45 * fr;
  float tw = 0.86 + 0.14 * sin(uTime * 9.0 + vInfo.y * 40.0);
  float win = 1.0 - smoothstep(R * 0.75, R, max(abs(d.x), abs(d.y)));
  vec3 col = vCol.rgb;
  float kS = uHF * step(1.3, uRay), mS = uHF * step(1.18, uRay) * (1.0 - step(1.3, uRay));   /* Fehler bis 6.6.10: step(1.15) traf auch Glut und die anderen Themen (uRay 1,15), dort lag der blauweiße Mondnacht-Kranz */   /* 15.12. hf15 je Thema: Kristall weißer Stern, Mondnacht blauweiß mit Funkenkranz (Vorbild Thema 5 und 7) */
  col = mix(col, vec3(1.0), 0.35 * kS); col = mix(col, vec3(0.72, 0.87, 1.0), 0.65 * mS);
  vec3 c = vec3(1.0, 0.98, 0.94) * core * (0.9 + 0.8 * fr) + mix(col, vec3(1.0), 0.5) * inner * (0.4 + 0.45 * fr) + col * halo * (0.24 + 0.36 * fr) + mix(col, vec3(1.0), 0.6) * (rh + rv + rd) * (0.6 + 1.1 * fr) * tw;
  c *= 1.0 + uHF * (0.6 + 0.5 * fr);
  if (mS > 0.0) { float ang = atan(d.y, d.x), sg = fract(ang / 6.2832 * 13.0 + vInfo.y), rr = mix(20.0, 11.0, fr);
    c += vec3(0.78, 0.9, 1.0) * exp(-pow((sg - 0.5) * 6.0, 2.0)) * exp(-pow(rp - rr, 2.0) / 2.5) * (0.9 + 0.6 * fr) * mS * (d.y > -6.0 ? 1.0 : 0.3); }
  if (uFS > 0.5 && mS > 0.0) { float ex = exp(-abs(d.x) / 34.0) * smoothstep(1.0, 6.0, abs(d.x)) * (1.0 - smoothstep(R * 0.8, R, abs(d.x)));
    for (int bi = 0; bi < 2; bi++) { float fb = float(bi), yb2 = (3.0 + 4.0 * fb) * sin(d.x / (9.0 + 4.0 * fb) + uTime * (1.5 + fb) + vInfo.y * 6.0 + fb * 2.0) * smoothstep(0.0, 18.0, abs(d.x)) + 2.0 + 3.0 * fb;
      c += mix(vec3(0.75, 0.55, 1.0), mix(col, vec3(1.0), 0.3), fb) * (exp(-pow(d.y - yb2, 2.0) / 0.6) + 0.35 * exp(-pow(d.y - yb2, 2.0) / 6.0)) * ex * (1.1 + 0.9 * fr); } }   /* 15.12. Feinschliff Mondnacht (3 Prüfer: Vorbild Thema 7 hat geschwungene Seidenbänder entlang der Linie): zwei schwingende Lichtbänder violett und in Notenfarbe */
  if (kS > 0.0) { c += vec3(1.0) * (exp(-d.x * d.x / 0.18) * exp(-abs(d.y) / 16.0) + exp(-d.y * d.y / 0.18) * exp(-abs(d.x) / 20.0)) * 0.9 * kS * (0.6 + 0.4 * fr); }
  if (uSB > 0.5) { float an2 = atan(d.y, d.x) / 6.2832 * 16.0 + vInfo.y * 3.0, si = floor(an2), sf = fract(an2) - 0.5, hl = fract(sin(si * 12.9898 + vInfo.y * 78.233) * 43758.5453);
    float ad = abs(sf) / 16.0 * 6.2832 * max(rp, 0.5), nl = mix(5.0, 17.0, hl) * (0.6 + 0.6 * fr) * uRay;
    c += mix(col, vec3(1.0), 0.75) * exp(-ad * ad / 0.16) * exp(-rp / nl) * smoothstep(1.0, 3.0, rp) * (d.y > 0.0 ? 1.0 : 0.35) * step(0.12, hl) * (1.0 + 1.1 * fr) * tw; }   /* Runde 2 (3 Prüfer: Strahlen kürzer, zahlreicher, am Ansatz heller, Kern kleiner) */   /* 15.12. ls15 (3 Blindprüfer: im Vorbild ein harter Kern mit einem Kranz aus vielen feinen Nadelstrahlen, die App zeigte ein weiches Kreuz): 16 Nadelstrahlen ungleicher Länge, vor allem nach oben */
  c += mix(col, vec3(1.0), 0.7) * uSB * (exp(-d.x * d.x / 0.5) * exp(-max(0.0, d.y) / (lv * 0.6)) * step(0.0, d.y) * 0.6 + exp(-d.y * d.y / 0.5) * exp(-abs(d.x) / (lh * 0.55)) * 0.35) * (0.5 + 0.7 * fr) * tw;   /* schärfere, längere Hauptstrahlen */
  if (uV2 > 0.5) { float lm = dot(c, vec3(0.3, 0.5, 0.2)), kc = exp(-rp * rp / 12.0);   /* Paket B 17.12. (Niveau-Tafel: je Note ein eigener Stern statt eines weißen Lichtklumpens; Referenz 3, 5, 7: kleiner weißer Kern, Strahlen und Schein in Notenfarbe) */
    float hw2 = hs * 1.5; vec3 cv2 = mix(col * min(lm, 1.0) * 1.25, c, kc) * mix(0.85, 1.0, kc) + col * exp(-rp * rp / (2.0 * hw2 * hw2)) * 0.3 * (0.5 + 0.5 * fr);   /* Prüfer 17.12.: lm gedeckelt (Akkorde nicht weiß), außen nicht mehr 38 % dunkler; Blindmessung Runde 2: breiterer Schein beim Einschlag */
    c = mix(cv2, c, max(kS, mS)); }   /* Kristall und Mondnacht behalten ihren weißen bzw. blauweißen Stern (Entscheidung 15.12.) */
  gl_FragColor = vec4(c * vCol.a * win, 0.0);
}`;
/* ---------- 13.12. Folgepaket (Blindprüfer: Spiegelung nass statt Streifenmuster): nasser Boden unter der Klaviatur.
   wetv: ein Schleier, der die gespiegelten Tasten nach unten weich abdunkelt (glänzender, tiefer Boden statt harter Streifen);
   wet: je klingendem Ton eine lange, senkrecht verschmierte Lichtbahn in Notenfarbe mit hellem Kern, leicht gebrochen wie auf nassem Lack ---------- */
const FRAG_WETV = `
uniform float uTime, uN, uV2, uCl; uniform vec3 uCL, uCR;
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
${NOISE}
void main(){
  float y = vP.y / max(1.0, vS.y);
  float a = (0.25 + 0.45 * smoothstep(0.0, 1.0, y)) * vCol.a;
  float sh = uN > 0.5 ? noise(vec2(vP.x * 0.05, vP.y * 0.5 - uTime * 0.6)) : 0.5;
  vec3 glint = vec3(1.0) * exp(-vP.y / 1.2) * 0.1 * (0.6 + 0.8 * sh);   /* feine Glanzkante, wo der Boden an die Tasten stößt */
  if (uCl > 0.5) { a = vCol.a * (0.58 + 0.2 * smoothstep(0.0, 0.5, y)); gl_FragColor = vec4(mix(uCL, uCR, smoothstep(0.3, 0.7, vP.x / max(1.0, vS.x))) * 0.03 * (1.0 - y) + glint * vCol.a * 0.6, a); return; }   /* nt21: Boden fast schwarz wie im Video, nur die Balken spiegeln matt */
  if (uV2 > 0.5) {   /* Blindset 9 (17.12.): Spiegelzone unter der Klaviatur leer und dunkel; Referenz 3, 5, 7: nasser Boden mit warmem und kühlem Schimmer der Bühne */
    float xs = vP.x / max(1.0, vS.x), sw = 0.65 + 0.35 * noise(vec2(xs * 9.0, y * 2.0 + uTime * 0.1));
    vec3 shn = mix(uCL, uCR, smoothstep(0.3, 0.7, xs)) * (0.32 * (1.0 - 0.5 * y) * sw);
    a *= 0.4; gl_FragColor = vec4(vCol.rgb * a + glint * vCol.a + shn, a); return; }
  gl_FragColor = vec4(vCol.rgb * a + glint * vCol.a, a);
}`;
const FRAG_WET = `
uniform float uTime, uN;
varying vec2 vP; varying vec2 vS; varying vec4 vCol;   /* Farbe, Stärke */
${NOISE}
void main(){
  float x = (vP.x - vS.x * 0.5) / max(1.0, vS.x * 0.5), d = vP.y, h = d / max(1.0, vS.y);
  float st = uN > 0.5 ? 0.55 + 0.45 * noise(vec2(vP.x * 0.4 + vS.x, d * 0.06 - uTime * 0.35)) : 0.8;   /* längs gebrochen wie Licht auf nassem Asphalt */
  float rip = uN > 0.5 ? 0.8 + 0.2 * sin(d * 0.9 - uTime * 5.0 + vP.x * 0.2) : 1.0;
  float wide = exp(-x * x * 2.4), thin = exp(-x * x * 26.0);
  float a = ((wide * 0.85 + thin * 1.3) * pow(1.0 - h, 0.8) * st * rip + thin * 0.7 * exp(-d / 3.0)) * smoothstep(0.0, 1.5, d) * vCol.a;   /* oben ein heller Glanzpunkt, wo die leuchtende Tastenstirn auf den Boden trifft */
  vec3 c = mix(vCol.rgb, vec3(1.0), 0.4 * thin * (1.0 - h));
  gl_FragColor = vec4(c * a, 0.0);
}`;
/* ---------- Lichtstern an der Linie: 8 Strahlen und ein waagerechter Lichtstreif ---------- */
const VERT_FLARE = addv(VERT_RECT, 'attribute vec4 aCol; varying vec4 vCol;', 'vCol = aCol;');
const FRAG_FLARE = `
uniform float uRay, uTime, uHalo;
float fh1(float x){ return fract(sin(x * 127.1) * 43758.5453); }
varying vec2 vP; varying vec2 vS; varying vec4 vCol;
void main(){
  vec2 q = (vP - vS * 0.5) / (vS * 0.5) * 1.3; float r = length(q), an = atan(q.y, q.x);   /* Runde 8 (Prüfer r12, Naht in der Linie): Fläche 30 % größer, Rand läuft auf null aus statt hart abzuschneiden */
  float win = (1.0 - smoothstep(0.9, 1.3, abs(q.x))) * (1.0 - smoothstep(0.85, 1.3, abs(q.y)));
  float ray = pow(abs(cos(an * 4.0)), 60.0) * (0.12 + 0.88 * pow(abs(cos(an * 2.0)), 6.0));   /* Runde 38 (Prüfer r44: Strahlen 15 bis 20 pt über der Linie 2,5 bis 8,5 pt breit, Referenz 0,5 bis 1,8): Strahlen dünner */   /* Runde 17 (Prüfer r23: schräge Strahlen benachbarter Noten kreuzten sich zu einem X und machten an der Linie eine Lichtwand): Schrägstrahlen schwach, senkrecht und waagerecht bleiben */
  if (uHalo > 0.3 && uHalo < 0.45) ray *= mix(0.35, 1.0, smoothstep(0.3, 0.6, abs(sin(an))));   /* Runde 40: in Glut die waagerechten Arme an der Linie leiser (frischer Kern zu breit) */
  float rpt = length(vec2(q.x * vS.x, (q.y + 0.12) * vS.y) * 0.5 / 1.3), cut = 1.0 - smoothstep(9.0, uRay > 1.25 ? 19.0 : 16.0, rpt);   /* Runde 39 (Prüfer r45: Strahlen bei 25 bis 30 pt noch L 153 bis 185, Referenz Thema 5 bei 12 pt hell, ab 20 pt weg, Spezifikation 1.5: 8 bis 16 pt): alle Strahlen enden bei etwa 16 pt */
  float hit0 = clamp((vCol.a - 0.95) / 1.1, 0.0, 1.0), kc = (0.95 + 0.35 * hit0) / max(vCol.a, 0.5);   /* Runde 51 (Prüfer r57: Anschlagkern als Fleck statt Stern, fast weiß 3 pt über der Linie Teich 6 bis 11 pt gegen Thema 4 0,9, Mondnacht 6 bis 13 gegen Thema 6/7 4,2/9,2; eigene Ebenenprüfung: ohne Anschlagstern fast weiß 0 bis 8 pt² statt 95 bis 155): Kern, runder Fleck und Hof wachsen beim frischen Anschlag nur noch um ein Drittel statt auf das Doppelte, der Blitz geht in die Strahlen */
  float rbw = uHalo < 0.3 ? 120.0 : (uHalo > 0.7 ? 85.0 : 30.0);   /* Runde 51: runder Lichtfleck in Teich und Mondnacht etwa halb so breit (er trug den breiten fast weißen Fleck) */
  float aR = ray * exp(-r * 2.6 / uRay) * 1.4 * uRay * cut, aB = exp(-r * r * rbw) * 1.3 * kc, a = aR + aB + exp(-q.y * q.y * 900.0) * exp(-abs(q.x) * 2.2) * 0.8;   /* Runde 50: aR = nur die Strahlen (für den Blitz) */   /* Runde 6: Kristall und Mondnacht mit längeren Sternstrahlen (Referenzbilder 5 und 7) */
  /* Runde 6 (Video-Messlatte): weißglühender Kern, wo die Note die Taste trifft, sitzt knapp über der Linie */
  float hit = clamp((vCol.a - 0.95) / 1.1, 0.0, 1.0), fan = 0.0, fel = 1.0, fwr = 0.0;
  float qy = q.y + 0.12, hc = exp(-(q.x * q.x * mix(80.0, 70.0, hit) / ((uRay > 1.1 && uRay < 1.25) ? 2.3 : 1.0) * (uHalo < 0.45 ? (uHalo > 0.3 ? mix(0.8, 2.0, hit) : mix(1.9, 2.6, hit)) : 1.0) + qy * qy * mix(20.0, 15.0, hit)) * (uRay > 1.25 ? 2.1 : 1.0))   /* Runde 47 (Prüfer r53: Glut-Anschlag hell (L über 200) 3 pt über der Linie 13 bis 15 pt, Referenz Thema 3 18 bis 22, Vorschlag 4 pt breiter): Glut-Kern etwa ein Viertel breiter */   /* Runde 39 (Prüfer r45: fast weiß 3 pt über der Linie, Glut frisch 13 bis 14,5 pt, Referenz Thema 3 bis 8,7; Teich 13 bis 20, Referenz Thema 4 bis 16,4): der frische Kern wird beim Anschlag schmaler statt breiter */   /* Runde 37 (Prüfer r43, fast weiß 3 pt über der Linie: Glut Median 12,5 pt, Teich bis 32,5; Referenz Thema 3 3 bis 9, Thema 4 5 bis 16): Kern in Glut und Teich schmaler */   /* Runde 36 (Prüfer r42: Mondnacht-Kern 12 bis 16 pt, Referenz Thema 7 23 bis 29, Thema 6 12 bis 22): in Mondnacht breiter */   /* Runde 35 (Prüfer r41, eigene dichte Messung: Glut im Median 19 pt, beim frischen Anschlag bis 36 pt): der Kern wächst beim Anschlag kaum noch */   /* Runde 33 (Prüfer r39: 3 pt über der Linie 30 bis 37 pt weiß, Referenz Thema 3 bis 5 16 bis 22 pt; eigene Ebenen-Prüfung: allein dieser Kern macht die Breite): Kern schmaler, Strahlen und Fächer bleiben */   /* Runde 19 (Prüfer r25, Video: weißglühender Fleck etwa eine Tastenbreite und mehr): beim frischen Anschlag Kern rund 20 pt breit, danach wieder knapp */, hh = exp(-(q.x * q.x * (uHalo < 0.3 ? 55.0 : ((uRay > 1.1 && uRay < 1.25) ? 30.0 : 24.0)) + qy * qy * 10.0));   /* Runde 39 (Prüfer r45: grüner Teich-Hof L über 200 3 pt über der Linie 28 bis 42 pt, Referenz Thema 4 16 bis 19): Teich-Hof schmaler */   /* Runde 18 (Prüfer r24: heller Fleck 400 bis 570 pt² statt 90 bis 180 pt²): Hof 40 % kleiner */
  float hcS = 0.0;   /* Runde 55 (Prüfer r61 A1: Teich-Anschlag weiß, fast weiß 3 pt über der Linie bei Einzeltreffern 22 bis 31 pt, Akkord C, E, A in teich_6 ein Block von 55 pt, Referenz Thema 4 höchstens 15, meist unter 5; eigene Ebenenprüfung am angehaltenen Anschlag: ohne Notenebene, Stern, Linie und Funken 0 pt, ohne Stern, Linie und Funken noch 12,5 bis 13 pt, also ist der klingende Teich-Notenfuß selbst über die ganze Breite fast weiß): auch im Teich ist der weiße Kern ein runder Lichtpunkt wie in Glut und Mondnacht (Runde 54), die Sternform bleibt als Schein in Notenfarbe, die Haarstrahlen beginnen erst ab 5 bis 9 pt */
  { float fxp = q.x * vS.x * 0.5 / 1.3, fyp = -q.y * vS.y * 0.5 / 1.3;   /* in Punkten, y nach oben ab Linienmitte */
    float glc = (uHalo > 0.3 && uHalo < 0.45) ? 1.0 : 0.0; float wxc = uHalo > 0.7 ? 4.2 : (uRay > 1.25 ? 13.0 : (glc > 0.5 ? 8.0 : (uHalo < 0.3 ? 2.8 : 5.5))), wyc = uHalo > 0.7 ? 5.5 : (uRay > 1.25 ? 6.0 : (glc > 0.5 ? 6.0 : (uHalo < 0.3 ? 4.0 : 5.0)));   /* Runde 51 (Prüfer r57, Vorschlag Kern 3 bis 4 pt): Sternkern in Teich (5,0 auf 2,8) und Mondnacht (7,5 auf 4,2) schmaler */
    float stc = pow(abs(fxp) / wxc, 0.7) + pow(abs(fyp - 1.0) / wyc, 0.7); hc = exp(-stc * stc * 1.1);
    if (glc > 0.5 || uHalo > 0.7 || uHalo < 0.3) { hcS = hc; hc = exp(-(fxp * fxp + (fyp - 2.0) * (fyp - 2.0)) / 3.2); } }   /* Runde 54 (Prüfer r60 A2: Anschlagkern zu breit, fast weiß 3 pt über der Linie Glut Median 9,0 pt (max 19,5), Mondnacht 14,0 (22,5); Referenz Thema 3 höchstens 2,3, Thema 6 1,6, Thema 7 10,2; Video: je Anschlag ein klarer Lichtpunkt statt weißer Kleckse mit Zacken; eigene Ebenenprüfung am angehaltenen Anschlag: Glut fast ganz aus dem Stern, Mondnacht vor allem aus der Linie, wo blaues Band und oranges Licht zusammen weiß werden): in Glut und Mondnacht ist der weiße Kern ein runder Lichtpunkt (etwa 2 pt Halbmesser, Mitte 2 pt über der Linie), die bisherige Sternform bleibt als Schein in Notenfarbe */   /* Runde 49 (Prüfer r55: Anschlag als weißer Block mit flacher Oberkante, fast weiß bei 1/3/5/7/9 pt über der Linie Glut 17/12,5/12,5/12/9,5 pt, Mondnacht 31,5/23,5/22,5/22/20; Referenz Thema 3 15/5/1,4/1,4/0, Thema 5 27/10/6/2/2, Thema 7 23/20/13/4/2): der Kern ist jetzt ein spitzer Stern (Sternkurve statt Ellipse), breit an der Linie und nach oben spitz auslaufend; Glut am spitzesten, Mondnacht am breitesten */
  /* Runde 18 (Prüfer r24, Referenzbilder 3 und 5, Video): beim frischen Anschlag ein Fächer aus feinen Funkenlinien, 15 bis 25 pt nach oben */
  float hitF = max(hit, uRay > 1.25 ? 0.6 : (uRay > 1.1 ? 0.6 : 0.0));   /* Runde 51 (Prüfer r57: Thema 5 und 7 zeigen feine Strahlen um 15 pt): Mondnacht klingend 0,6 statt 0,45 */   /* Runde 48 (Referenz Thema 5 und 7: auch eine klingende Note trägt an der Linie einen kleinen weißen Kern mit feinen Haarstrahlen, nicht nur der frische Anschlag): in Kristall und Mondnacht bleibt der Stern leiser stehen und funkelt langsam */
  if (hitF > 0.02) {
    vec2 fp = vec2(q.x * vS.x, -qy * vS.y) * 0.5 / 1.3;   /* in Punkten, y nach oben */
    float sd = floor(uTime * (hit > 0.02 ? 7.0 : 3.0));
    /* Runde 38 (Spezifikation 1.5: Anschlag als Stern mit 12 bis 16 feinen Strahlen und hellem Kern; Prüfer r44: Strahlenkrone statt Haarstrahlen): 14 Haarstrahlen rundum, etwa 1 pt breit, 8 bis 16 pt lang, nach unten leiser */
    bool lg = uHalo < 0.3 || uHalo > 0.7; float nr = lg ? 12.0 : 14.0, ofs = lg ? 0.5 : 0.0;   /* Runde 51 (Prüfer r57: Licht in 6 bis 8 lange Haarstrahlen verlagern): Teich und Mondnacht 12 Strahlen um eine halbe Teilung gedreht, also 6 obere bei 15, 45 und 75 Grad, 11 bis 20 pt lang */
    float rp = length(fp), an2 = atan(fp.x, fp.y), stp = 6.2831853 / nr, kr = floor(an2 / stp + 0.5 - ofs) + ofs, dang = an2 - kr * stp;
    float dd = abs(sin(dang)) * rp, rl = lg ? 11.0 + 9.0 * fh1(kr + 3.0 + sd * 0.37) : (8.0 + 8.0 * fh1(kr + 3.0 + sd * 0.37)) * (uRay > 1.25 ? 1.5 : 1.0);
    fel = smoothstep(0.35, 0.62, abs(fp.y) / max(rp, 0.001));   /* Runde 40 (Prüfer r46: frischer Glut-Kern fast weiß 6,5 bis 12,5 pt, weil die flachen Strahlen direkt an der Linie weiß sind): Strahlen unter etwa 30 Grad leiser und in Notenfarbe */
    fan = exp(-dd * dd * 3.5) * exp(-rp / rl) * ((uHalo > 0.3 && uHalo < 0.45) || uHalo > 0.7 || uHalo < 0.3 ? smoothstep(5.0, 9.0, rp) : smoothstep(3.0, 7.0, rp)) * (fp.y > 0.0 ? 1.0 : 0.35) * (0.6 + 0.4 * fh1(kr + 11.0 + sd)) * (uRay > 1.25 ? 2.3 : (lg ? 1.9 : 1.5)) * mix(0.3, 1.0, fel);
    fan *= hitF * cut;
    fwr = smoothstep(9.0, 13.0, rp) * smoothstep(0.55, 0.8, abs(fp.y) / max(rp, 0.001));   /* Runde 54 (Prüfer r60 A2): in Glut und Mondnacht beginnen die Haarstrahlen erst ab etwa 5 bis 9 pt, so bleiben um den Lichtpunkt keine weißen Zacken, das Licht sitzt in den langen Strahlen */   /* Runde 50 (Prüfer r56: zu wenig Spitzlicht, aber kein weißer Block): weiß aufglühen dürfen nur die steilen Haarstrahlen ab etwa 11 pt Abstand (mit 7 pt und allen Winkeln wurde der frische Kristall-Kern 16 pt breit fast weiß) */
  }   /* Runde 14 (Prüfer r19: heller Hof 43 bis 60 pt statt 22 bis 30 pt): weißer Kern nur noch eine Tastenbreite, Hof etwa zwei Tastenbreiten in voller Notenfarbe */   /* Runde 9 (Prüfer r13, Video): weißer Kontakt etwa 1,5 Tasten breit, Hof in Notenfarbe */   /* etwa eine Tastenbreite weiß, schmaler Lichthof in Notenfarbe (breiter gab milchigen Schleier) */
  /* Runde 35 (Prüfer r41, Referenz Thema 5: Lichtstern mit feinen Strahlen statt Flammenzunge): in Kristall und etwas leiser in Mondnacht ein scharfes Sternkreuz aus vier dünnen Strahlen und kurzen Schrägstrahlen, beim frischen Anschlag länger */
  float kst = uRay > 1.25 ? 1.0 : (uRay > 1.1 ? 0.8 : 0.0);
  if (kst > 0.0) { float sl = mix(3.2, 2.2, hit), d1 = (q.x + qy) * 0.7071, d2 = (q.x - qy) * 0.7071;
    a += kst * (exp(-q.x * q.x * 700.0) * exp(-abs(qy) * sl) * 1.1 + exp(-qy * qy * 900.0) * exp(-abs(q.x) * sl * 1.3) * 0.55 + (exp(-d2 * d2 * 1100.0) * exp(-abs(d1) * 6.5) + exp(-d1 * d1 * 1100.0) * exp(-abs(d2) * 6.5)) * 0.4) * (0.55 + 0.45 * hit) * cut * (uRay > 1.25 ? 1.6 : 1.0); }   /* Runde 48 (Prüfer r54: Kristall-Anschlag als weißer Klumpen, fast weiß 152 bis 164 pt² auf 15 bis 18 pt, Referenz Thema 5 33 bis 65 pt² auf 29 bis 32 pt, keine Haarstrahlen erkennbar): Kern halb so groß und farbiger, Sternstrahlen kräftiger */
  /* Runde 50 (Prüfer r56: zu wenig Spitzlicht, L über 220 auf der Bühne 0,17 bis 0,48 % gegen Referenzen 0,48 bis 2,24 %; der spitze Sternkern aus Runde 49 bleibt): beim frischen Anschlag etwa 0,1 s ein weißer Blitz, eine feine Lichtnadel ab 5 bis 8 pt nach oben (unter 1 pt breit) und weiß aufglühende Strahlen; der Kern selbst wird dabei nicht breiter */
  float fla = smoothstep(0.3, 0.85, hit), ndl = 0.0;
  if (fla > 0.01) { float nx = q.x * vS.x * 0.5 / 1.3, ny = -qy * vS.y * 0.5 / 1.3;
    ndl = fla * exp(-nx * nx / 0.25) * smoothstep(5.0, 8.0, ny) * exp(-max(ny - 6.5, 0.0) / (uRay > 1.1 ? 12.0 : 9.0)) * cut; }
  vec3 col = mix(vCol.rgb, vec3(1.0), 0.1) * a + (vec3(1.0) - vCol.rgb) * 0.5 * fla * aR * smoothstep(0.25, 0.6, r) + mix(vCol.rgb, vec3(1.0), uRay > 1.25 ? 0.8 : 0.92) * hc * (uHalo < 0.3 ? 2.2 : (uRay > 1.25 ? mix(3.4, 2.6, hit) : 3.0)) * kc + vCol.rgb * hcS * 0.8 * kc + vCol.rgb * hh * uHalo * kc + mix(vCol.rgb, vec3(1.0), mix(mix(0.12, 0.5, fel), 0.75, fla * fwr)) * fan * ((uHalo > 0.3 && uHalo < 0.45) || uHalo > 0.7 ? 4.2 : 3.0) + vec3(1.0) * ndl * 1.2;   /* Runde 50: Blitz färbt nur die Strahlen außerhalb des Kerns weiß (erste Fassung machte bei 3 bis 7 pt einen 17 pt breiten weißen Fleck) */   /* Runde 12 (Prüfer r17: Schein pastellig): Strahlen und Hof in Notenfarbe, weiß nur der Kern */   /* Runde 7: ohne Bloom etwas heißer im Kern */
  gl_FragColor = vec4(col * vCol.a * win, 0.0);   /* Runde 54 (Prüfer r60 A2: Anschlagkern zu breit, fast weiß 3 pt über der Linie Glut Median 9,0 pt (max 19,5), Mondnacht 14,0 (22,5); Referenz Thema 3 höchstens 2,3, Thema 6 1,6, Thema 7 10,2; Video: je Anschlag ein klarer Lichtpunkt statt weißer Kleckse mit Zacken; eigene Ebenenprüfung am angehaltenen Anschlag: Glut fast ganz aus dem Stern, Mondnacht vor allem aus der Linie, wo blaues Band und oranges Licht zusammen weiß werden): Sternform als Schein in Notenfarbe (0,8), das Licht geht in die Haarstrahlen (Glut und Mondnacht 3,0 auf 4,2) */
}`;

/* ---------- Aufbau ---------- */
function buildAtlas() {
  const cw = 128, ch = 64, cols = 4, rows = Math.ceil(ATLAS.length / cols), cv = document.createElement('canvas'); cv.width = cw * cols; cv.height = ch * rows;
  const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '600 44px Outfit, Schibsted, system-ui';   /* Notennamen klar und schlank: halbfett, feine Kontur (Rückmeldung: fett mit dicker Kontur wirkte klobig) */ g.lineJoin = 'round';
  ATLAS.forEach((n, i) => {
    const x = (i % cols) * cw + cw / 2, y = Math.floor(i / cols) * ch + 48;
    g.globalCompositeOperation = 'source-over'; g.strokeStyle = '#ff0000'; g.lineWidth = 3.5; g.strokeText(n, x, y);
    g.globalCompositeOperation = 'lighter'; g.fillStyle = '#00ff00'; g.fillText(n, x, y);
    LW[i] = (g.measureText(n).width + 3.5) / 44;
  });
  g.globalCompositeOperation = 'source-over';
  const t = new CanvasTexture(cv); t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.flipY = false;   /* Mipmaps: kleine Buchstaben bleiben glatt statt pixelig */
  if (M.label) { if (M.label.u.uAtlas.value) M.label.u.uAtlas.value.dispose(); M.label.u.uAtlas.value = t; M.label.rows = rows; }
  atlasReady = true;
}
/* 15.12. Notennamen in schlanker Serifenschrift, ins Leuchten eingebettet (Einstellung lf15, aus; Blindprüfer: Vorbild Thema 5 bis 7 hat feine Serifenbuchstaben ohne dunkle Kontur): weiße Schrift, statt Kontur ein weicher Schein in der Notenfarbe; eigenes Sammelbild und eigene Ebene, aus = nichts gezeichnet */
function buildAtlasS() {
  if (!M.labelS) return;
  const cw = 128, ch = 64, cols = 4, rows = Math.ceil(ATLAS.length / cols), cv = document.createElement('canvas'); cv.width = cw * cols; cv.height = ch * rows;
  const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '600 46px Playfair, Cormorant, Georgia, serif'; g.lineJoin = 'round';
  ATLAS.forEach((n, i) => {
    const x = (i % cols) * cw + cw / 2, y = Math.floor(i / cols) * ch + 48;
    g.globalCompositeOperation = 'source-over'; g.filter = 'blur(4px)'; g.strokeStyle = '#ff0000'; g.lineWidth = 8; g.strokeText(n, x, y); g.filter = 'none';
    g.globalCompositeOperation = 'lighter'; g.fillStyle = '#00ff00'; g.fillText(n, x, y);
    LWS[i] = (g.measureText(n).width + 2) / 46 * (46 / 44);
  });
  g.globalCompositeOperation = 'source-over';
  const t = new CanvasTexture(cv); t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.flipY = false;
  if (M.labelS.u.uAtlas.value) M.labelS.u.uAtlas.value.dispose(); M.labelS.u.uAtlas.value = t; M.labelS.rows = rows; atlasSReady = true;
}
function labelS(idx, cx, base, fs, rgb, a, out) {
  if (!M.labelS) return;
  if (!atlasSReady) { buildAtlasS(); if (document.fonts && document.fonts.load) document.fonts.load('600 46px Playfair').then(buildAtlasS, () => {}); }
  if (N.labelS >= CAP.label) return;
  const rows = M.labelS.rows || 6, i = N.labelS++, A = M.labelS.A, s = fs / 44, w = 128 * s, h = 64 * s;
  const r = A.aRect.array, uv = A.aUv.array, c = A.aCol.array, o = A.aOut.array, j = i * 4;
  r[j] = cx - w / 2; r[j + 1] = base - 48 * s; r[j + 2] = w; r[j + 3] = h;
  uv[j] = (idx % 4) / 4; uv[j + 1] = Math.floor(idx / 4) / rows; uv[j + 2] = 0.25; uv[j + 3] = 1 / rows;
  c[j] = rgb[0] / 255; c[j + 1] = rgb[1] / 255; c[j + 2] = rgb[2] / 255; c[j + 3] = a;
  out = out || rgb; o[i * 3] = out[0] / 255; o[i * 3 + 1] = out[1] / 255; o[i * 3 + 2] = out[2] / 255;
}
function labelWidthS(idx, fs) { return LWS[idx] * fs; }

function warm() {
  try {
    const vis = [];
    scene.traverse((o) => { if (!o.visible) { vis.push(o); o.visible = true; } });
    R.compile(scene, cam); R.compile(labelScene, cam);
    vis.forEach((o) => { o.visible = false; });
    if (hands) hands.warm(R);
    /* die Leuchten-Durchgänge einmal leer laufen lassen: dabei entstehen ihre Programme und Puffer */
    R.setSize(4, 4, false); composer.setSize(4, 4); bloomComposer.setSize(4, 4);
    bloomComposer.render(); composer.render();
    W = -1;   /* beim ersten echten Bild wird die Größe neu gesetzt */
  } catch (e) { /* ohne Vorbereitung geht es auch, nur mit kurzem Hänger */ }
}
function init(canvas) {
  try {
    R = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', premultipliedAlpha: true, stencil: false });
  } catch (e) { return false; }
  R.outputColorSpace = LinearSRGBColorSpace; R.toneMapping = NoToneMapping; R.autoClear = true;
  scene = new Scene(); labelScene = new Scene();
  cam = new OrthographicCamera(0, 1, 0, 1, -10, 10);

  const act = { uAct: { value: new Float32Array(64) }, uActCol: { value: new Float32Array(48) }, uActN: { value: 0 } };
  const v3 = () => ({ value: [0, 0, 0] });
  const ub = Object.assign({ uPort: { value: 0 }, uV2: { value: 0 }, uNb: { value: new Float32Array(32) }, uSw: { value: 0 }, uKw: { value: 0 }, uC4: { value: 0 }, uArt: { value: null }, uArtMix: { value: 0 }, uArtA: { value: 1000 / 900 }, uLR: { value: 0 }, uKi: { value: 0 }, uBgV: { value: new Vector3() }, uMoon: { value: new Vector3(0.74, 0.1667, 1) }, uPad: { value: 0 }, uRes: { value: new Vector2() }, uKeyTop: { value: 0 }, uKeyBot: { value: 0 }, uTime: { value: 0 }, uFx: { value: 1 }, uScene: { value: 0 }, uEnergy: { value: 0.5 }, uFloor: { value: 0 }, uRefl: { value: 1 },
    uBgTop: v3(), uBgBot: v3(), uUi: v3(), uSp: v3(), uBed0: v3(), uBed1: v3(), uL: v3(), uR: v3() }, act);
  layer('bg', 1, [['aRect', 4]], VERT_RECT, FRAG_BG, ub, 0);
  M.bg.mesh.material.transparent = false;

  layer('stars', 1, [['aRect', 4]], VERT_RECT, FRAG_STARS, { uPad: { value: 0 }, uTime: { value: 0 }, uK: { value: 0 }, uMote: { value: 0 }, uNeb: { value: 0 }, uKT: { value: 1 }, uW: { value: 1 }, uTint: v3(), uL: v3(), uR: v3() }, 0.2, null, { blending: AdditiveBlending });   /* 13.12. Sternenhimmel */
  layer('grid', CAP.grid, [['aRect', 4], ['aA', 1]], VERT_GRID, FRAG_GRID, { uPad: { value: 0 } }, 1);
  layer('veil', CAP.veil, [['aRect', 4], ['aCol', 3], ['aInfo', 4]], VERT_VEIL, FRAG_VEIL, { uPad: { value: 0 }, uTime: { value: 0 }, uGain: { value: 1 } }, 1.2, null, { blending: AdditiveBlending });
  layer('note', CAP.note, [['aRect', 4], ['aCol', 3], ['aInfo', 4]], VERT_NOTE, FRAG_NOTE, { uPad: { value: GLOW }, uV2: { value: 0 }, uKG: { value: 0 }, uCl: { value: 0 }, uTime: { value: 0 }, uFx: { value: 1 }, uBloom: { value: 0 }, uStyle: { value: 0 }, uFogY: { value: 0 }, uSoft: { value: 1 }, uNG: { value: 0 }, uLR: { value: 0 }, uNT: { value: 0 }, uLS: { value: 0 }, uSB: { value: 0 }, uFS: { value: 0 }, uNS: { value: 0 }, uNSt: { value: null } }, 2);
  /* Paket B 12.12. (Leistung, Aussehen gleich): der Notenkörper verwirft alles außerhalb der Note (d > 0), rechnete aber auf einem Rechteck mit 30 px Rand für den Schein;
     bei einer 13,5 x 60 pt großen Note gut elfmal so viele Bildpunkte wie nötig, im Bild und im Leuchten-Durchgang. Er bekommt darum 1 px Rand, der Schein behält seine 30 px.
     Alle übrigen Werte teilen sich beide Programme weiter (gleiche Objekte), nur uPad ist getrennt */
  M.note.mesh.material.uniforms = Object.assign({}, M.note.u, { uPad: { value: 1 } });
  const gm = new ShaderMaterial({ vertexShader: VERT_NOTE, fragmentShader: FRAG_NOTE, uniforms: M.note.u, defines: { GLOW: 1 }, transparent: true, depthTest: false, depthWrite: false, side: DoubleSide, blending: AdditiveBlending });
  gm.premultipliedAlpha = true;   /* Runde 6: ohne das wurde der Schein mit Deckkraft 0 addiert und war unsichtbar */
  const glowMesh = new Mesh(M.note.g, gm); glowMesh.frustumCulled = false; glowMesh.renderOrder = 1.5; scene.add(glowMesh); M.noteGlow = { mesh: glowMesh };
  const ur = { uKT: { value: 0 }, uKB: { value: 0 }, uSq: { value: 0.6 }, uPadR: { value: 10 }, uTime: { value: 0 }, uOn: { value: 0 }, uFade: { value: 50 }, uCl: { value: 0 }, uWob: { value: 1 } };
  const rm = new ShaderMaterial({ vertexShader: VERT_NREFL, fragmentShader: FRAG_NREFL, uniforms: ur, transparent: true, depthTest: false, depthWrite: false, side: DoubleSide, blending: AdditiveBlending });
  rm.premultipliedAlpha = true;
  const reflMesh = new Mesh(M.note.g, rm); reflMesh.frustumCulled = false; reflMesh.renderOrder = 0.5; scene.add(reflMesh); M.nrefl = { mesh: reflMesh, u: ur };
  layer('arc', CAP.arc, [['aRect', 4], ['aCol', 4]], VERT_ARC, FRAG_ARC, { uPad: { value: 0 } }, 2.5, null, { blending: AdditiveBlending });
  layer('badge', CAP.label, [['aRect', 4], ['aCol', 4]], VERT_ARC, FRAG_BADGE, { uPad: { value: 0 } }, 2.9, labelScene);
  layer('label', CAP.label, [['aRect', 4], ['aUv', 4], ['aCol', 4], ['aOut', 3]], VERT_LABEL, FRAG_LABEL, { uAtlas: { value: null } }, 3, labelScene);
  layer('labelS', CAP.label, [['aRect', 4], ['aUv', 4], ['aCol', 4], ['aOut', 3]], VERT_LABEL, FRAG_LABEL, { uAtlas: { value: null } }, 3.01, labelScene);
  const uk = { uPad: { value: 0 }, uTime: { value: 0 }, uBloom: { value: 0 }, uLum: { value: 1 }, uW0: v3(), uW1: v3(), uW2: v3(), uW3: v3(), uB0: v3(), uB1: v3(), uB2: v3() };
  layer('keyW', CAP.key, [['aRect', 4], ['aK', 4], ['aCol', 3]], VERT_KEY, FRAG_KEY, uk, 4);
  layer('shade', 1, [['aRect', 4]], VERT_RECT, FRAG_SHADE, { uPad: { value: 0 } }, 5);
  layer('keyB', CAP.key, [['aRect', 4], ['aK', 4], ['aCol', 3]], VERT_KEY, FRAG_KEY, uk, 6);
  const ul = Object.assign({ uNoFl: { value: 0 }, uPad: { value: 0 }, uTime: { value: 0 }, uSweep: { value: 9 }, uScene: { value: 0 }, uFz: { value: 4 }, uGlowH: { value: 30 }, uFx: { value: 1 }, uUi: v3(), uMid: v3(), uLc: v3(), uRc: v3() }, act);
  layer('line', 1, [['aRect', 4]], VERT_RECT, FRAG_LINE, ul, 7);
  layer('beam', 16, [['aRect', 4], ['aCol', 4]], VERT_BEAM, FRAG_BEAM, { uPad: { value: 0 }, uTime: { value: 0 } }, 1.3, null, { blending: AdditiveBlending });
  layer('tail', CAP.note, [['aRect', 4], ['aCol', 4]], VERT_BEAM, FRAG_TAIL, { uPad: { value: 0 }, uNT: { value: 0 }, uLS: { value: 0 } }, 1.9, null, { blending: AdditiveBlending });
  layer('kglow', 16, [['aRect', 4], ['aCol', 4]], VERT_BEAM, FRAG_KGLOW, { uPad: { value: 0 }, uKH: { value: 60 }, uGain: { value: 1 }, uTime: { value: 0 }, uTilt: { value: 0 } }, 6.5, null, { blending: AdditiveBlending });
  layer('flare', 16, [['aRect', 4], ['aCol', 4]], VERT_FLARE, FRAG_FLARE, { uPad: { value: 0 }, uRay: { value: 1 }, uTime: { value: 0 }, uHalo: { value: 0.6 } }, 8.5, null, { blending: AdditiveBlending });
  layer('hstar', 16, [['aRect', 4], ['aCol', 4]], VERT_BEAM, FRAG_HSTAR, { uPad: { value: 0 } }, 8.6, null, { blending: AdditiveBlending });   /* 13.12. Folgepaket */
  layer('cstar', 16, [['aRect', 4], ['aCol', 4], ['aInfo', 4]], VERT_DUST, FRAG_CSTAR, { uPad: { value: 0 }, uTime: { value: 0 }, uRay: { value: 1 }, uHF: { value: 0 }, uSB: { value: 0 }, uFS: { value: 0 }, uV2: { value: 0 } }, 2.95, labelScene, { blending: AdditiveBlending });   /* 14.12. Kontaktstern, unter den Buchstaben (3) */
  layer('wetv', 1, [['aRect', 4], ['aCol', 4]], VERT_BEAM, FRAG_WETV, { uPad: { value: 0 }, uTime: { value: 0 }, uN: { value: 0 }, uCl: { value: 0 }, uV2: { value: 0 }, uCL: { value: new Float32Array([1, 0.5, 0.2]) }, uCR: { value: new Float32Array([0.3, 0.5, 1]) } }, 2.4, labelScene);   /* nach der Klaviatur und ihrem Spiegelbild, vor den Schildern */
  layer('wet', 16, [['aRect', 4], ['aCol', 4]], VERT_BEAM, FRAG_WET, { uPad: { value: 0 }, uTime: { value: 0 }, uN: { value: 0 } }, 2.45, labelScene, { blending: AdditiveBlending });
  layer('dust', 16, [['aRect', 4], ['aCol', 4], ['aInfo', 4]], VERT_DUST, FRAG_DUST, { uPad: { value: 0 }, uTime: { value: 0 }, uStyle: { value: 0 } }, 8.6, null, { blending: AdditiveBlending });   /* Runde 46: Funkenstaub */
  layer('spark', CAP.spark, [['aP', 4], ['aV', 4], ['aCol', 4]], VERT_SPARK, FRAG_SPARK, { uBl: { value: 0 }, uKS: { value: 0 } }, 9, null, { blending: AdditiveBlending });
  M.act = act;

  /* Leuchten: erst nur das Leuchtende weich zeichnen, dann im Farbton gehalten zum ganzen Bild geben */
  bloomComposer = new EffectComposer(R);
  bloomComposer.renderToScreen = false;
  bloomComposer.addPass(new RenderPass(scene, cam));
  bloom = new UnrealBloomPass(new Vector2(256, 256), 1.25, 0, 0.32);   /* nur helle Kerne strahlen: knackig statt neblig */
  bloom.compositeMaterial.uniforms.bloomFactors.value = BF_STD.slice();   /* Runde 6: die groben Stufen fast aus, sonst legt sich ein milchiger Schleier über die ganze Linie */
  bloomComposer.addPass(bloom);
  composer = new EffectComposer(R);
  composer.addPass(new RenderPass(scene, cam));
  const mixPass = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, tBloom: { value: null }, uK: { value: 1.15 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform sampler2D tDiffuse, tBloom; uniform float uK; varying vec2 vUv; void main(){ vec4 b = texture2D(tDiffuse, vUv); vec3 g = texture2D(tBloom, vUv).rgb; vec3 c = b.rgb + g * uK; float m = max(c.r, max(c.g, c.b)); if (m > 1.0) { float mn = min(c.r, min(c.g, c.b)); c = mix(c / m, vec3(1.0), max(clamp((m - 1.5) * 0.3, 0.0, 0.35), smoothstep(1.6, 2.8, mn))); } gl_FragColor = vec4(c, 1.0); }'
  }, 'tDiffuse');   /* Runde 15 (Prüfer r20: hellstes Pixel am Anschlag nur 255/186/213): wo alle drei Kanäle überlaufen (der weiße Kern), wird es echtes Weiß; satte Farben behalten ihren Ton */
  mixPass.uniforms.tBloom.value = bloomComposer.renderTarget2.texture;
  M.mix = mixPass; M.bf = { std: BF_STD, glut: BF_GLUT, skG: false };   /* Runde 59: Leuchtstufen je Thema, für Tests von außen erreichbar */
  composer.addPass(mixPass);
  /* Hände über der Bühne, Notennamen zuletzt */
  hands = new Hands3D(R);
  hands.deck.link(M.keyW, M.keyB);
  /* Paket B 12.12. (Leistung, Aussehen gleich): Mischung, Hände und Notennamen zeichnen direkt auf den Bildschirm. Vorher liefen sie in einen
     Zwischenpuffer mit Halbfließkomma und ein eigener Durchgang (OutputPass, hier ohne Farbumrechnung und ohne Tonwertkurve) kopierte ihn danach
     ganz auf den Bildschirm: ein voller Lese- und Schreibdurchgang über die ganze Bühne je Bild weniger. Abweichung höchstens eine Farbstufe
     an halbdurchsichtigen Kanten (Rundung auf 8 Bit vor statt nach dem Überblenden) */
  mixPass.renderToScreen = true;
  M.handPass = { enabled: false };

  buildAtlas();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildAtlas);
  /* alle Zeichenprogramme jetzt übersetzen, nicht erst wenn ein Effekt zum ersten Mal auftaucht (das gab kurze Hänger) */
  warm();
  ok = true;
  return true;
}

/* ---------- Pro Bild: füllen ---------- */
const NK = { w: 0, b: 0 };
function badge(x, y, w, h, rgb, a) {
  if (N.badge >= CAP.label) return;
  const i = N.badge++, A = M.badge.A, r = A.aRect.array, c = A.aCol.array, j = i * 4;
  r[j] = x - 3; r[j + 1] = y - 3; r[j + 2] = w + 6; r[j + 3] = h + 6;
  c[j] = rgb[0] / 255; c[j + 1] = rgb[1] / 255; c[j + 2] = rgb[2] / 255; c[j + 3] = a;
}
function begin() { N.labelS = 0; N.badge = 0; N.note = 0; N.tail = 0; N.key = 0; N.grid = 0; N.label = 0; N.arc = 0; N.veil = 0; NK.w = 0; NK.b = 0; if (hands) hands.begin(); }
function grid(x, y, w, h, a) {
  if (N.grid >= CAP.grid) return;
  const i = N.grid++, A = M.grid.A, r = A.aRect.array; r[i * 4] = x; r[i * 4 + 1] = y; r[i * 4 + 2] = w; r[i * 4 + 3] = h; A.aA.array[i] = a;
}
let NT = false;   /* 15.12. Noten wie im Vorbild (nt15) */
let HFS = false, LSC = false, SBF = false, FSC = false;   /* FSC: Feinschliff 15.12. vormittags (fs15) */   /* 15.12. ls15: Noten als lange Lichtsäulen */   /* 15.12. hf15: Anschlag je Thema (Kristall weiße, Mondnacht blauweiße Funken) */
/* 22.12. Klare Noten (nb22): eigene Programme, erst beim ersten Einschalten gebaut. Aus = die Programme von vorher, unverändert */
let NB = false, nbMat = null;
function nbSet(k) {
  if (k === NB) return; NB = k;
  if (!nbMat) {
    const mk = (frag, pad, extra) => { const m = new ShaderMaterial(Object.assign({ vertexShader: VERT_NOTE, fragmentShader: frag, uniforms: Object.assign({}, M.note.u, { uPad: { value: pad } }), transparent: true, depthTest: false, depthWrite: false, side: DoubleSide }, extra)); m.premultipliedAlpha = true; return m; };
    nbMat = { alt: [M.note.mesh.material, M.noteGlow.mesh.material], neu: [mk(FRAG_NB, 1), mk(FRAG_NB_SCHEIN, GLOW, { blending: AdditiveBlending })] };
  }
  const s = k ? nbMat.neu : nbMat.alt;
  M.note.mesh.material = s[0]; M.noteGlow.mesh.material = s[1];
}
/* Lichtspur über einer klaren Note, höchstens so lang wie der freie Platz bis zur nächsten Note derselben Taste */
function spur(x, y, w, L, rgb, a) {
  if (N.tail >= CAP.note || L < 4) return;
  const k = N.tail++ * 4, T = M.tail.A, r = T.aRect.array, c = T.aCol.array;
  r[k] = x; r[k + 1] = y - L; r[k + 2] = w; r[k + 3] = L; c[k] = rgb[0] / 255; c[k + 1] = rgb[1] / 255; c[k + 2] = rgb[2] / 255; c[k + 3] = a;
}
function note(x, y, w, h, rgb, black, on, near, len, pat) {
  if (N.note >= CAP.note) return;
  const i = N.note++, A = M.note.A, r = A.aRect.array, c = A.aCol.array, f = A.aInfo.array;
  r[i * 4] = x; r[i * 4 + 1] = y; r[i * 4 + 2] = w; r[i * 4 + 3] = h;
  c[i * 3] = rgb[0] / 255; c[i * 3 + 1] = rgb[1] / 255; c[i * 3 + 2] = rgb[2] / 255;
  f[i * 4] = (black ? 1 : 0) + 2 * (pat || 0); f[i * 4 + 1] = on ? 1 : 0; f[i * 4 + 2] = near ? 1 : 0; f[i * 4 + 3] = len + (x * 0.0137) % 1;
  if (!on && !NB && N.tail < CAP.note) {   /* Lichtspur über der Note, oben im Nebel unsichtbar */
    const L = w * (NT ? (LSC ? 14 : 10.5) : (VX.col ? 6.5 : 3.6)), fy = M.note.u.uFogY.value || 0, k = N.tail * 4, T = M.tail.A, ta = (NT ? (LSC ? 1.0 : NSA.on ? 1.1 : 0.85) : (VX.col ? 0.72 : 0.5)) * Math.min(1, Math.max(0, (y - fy) / L));   /* 13.12. Folgepaket: längere, hellere Lichtspur */
    const ov = NT ? Math.min(h * 0.45, w * 1.2) : 0;   /* 15.12. nt15: Spur reicht in den oberen, durchsichtigen Teil der Note */
    if (ta > 0.01) { T.aRect.array[k] = x - w * 0.3; T.aRect.array[k + 1] = y - L; T.aRect.array[k + 2] = w * 1.6; T.aRect.array[k + 3] = L + 2 + ov;
      T.aCol.array[k] = rgb[0] / 255; T.aCol.array[k + 1] = rgb[1] / 255; T.aCol.array[k + 2] = rgb[2] / 255; T.aCol.array[k + 3] = ta * (black ? 0.85 : 1); N.tail++; }
  }
}
/* Notenname: Index im Sammelbild, Mitte x, Grundlinie y, Schriftgröße, Füllfarbe, Deckkraft, Konturfarbe */
function label(idx, cx, base, fs, rgb, a, out) {
  if (N.label >= CAP.label || !atlasReady) return;
  const rows = M.label.rows || 6, i = N.label++, A = M.label.A, s = fs / 44, w = 128 * s, h = 64 * s;
  const r = A.aRect.array, uv = A.aUv.array, c = A.aCol.array, o = A.aOut.array, j = i * 4;
  r[j] = cx - w / 2; r[j + 1] = base - 48 * s; r[j + 2] = w; r[j + 3] = h;
  uv[j] = (idx % 4) / 4; uv[j + 1] = Math.floor(idx / 4) / rows; uv[j + 2] = 0.25; uv[j + 3] = 1 / rows;
  c[j] = rgb[0] / 255; c[j + 1] = rgb[1] / 255; c[j + 2] = rgb[2] / 255; c[j + 3] = a;
  out = out || rgb; o[i * 3] = out[0] / 255; o[i * 3 + 1] = out[1] / 255; o[i * 3 + 2] = out[2] / 255;
}
function labelWidth(idx, fs) { return LW[idx] * fs; }
function arc(x1, x2, y, h, rgb, a) {
  if (N.arc >= CAP.arc) return;
  const i = N.arc++, A = M.arc.A, r = A.aRect.array, c = A.aCol.array, j = i * 4;
  r[j] = x1; r[j + 1] = y - h; r[j + 2] = x2 - x1; r[j + 3] = h + 3;
  c[j] = rgb[0] / 255; c[j + 1] = rgb[1] / 255; c[j + 2] = rgb[2] / 255; c[j + 3] = a;
}
function veil(x, y, w, h, rgb, age, seed, strength) {
  if (N.veil >= CAP.veil) return;
  const i = N.veil++, A = M.veil.A, r = A.aRect.array, c = A.aCol.array, f = A.aInfo.array, j = i * 4;
  r[j] = x - w / 2; r[j + 1] = y - h; r[j + 2] = w; r[j + 3] = h;
  c[i * 3] = rgb[0] / 255; c[i * 3 + 1] = rgb[1] / 255; c[i * 3 + 2] = rgb[2] / 255;
  f[j] = age; f[j + 1] = seed; f[j + 2] = strength; f[j + 3] = 0;
}
function key(x, y, w, h, black, pr, rgb, flash, glow) {
  const L = black ? M.keyB : M.keyW, k = black ? 'b' : 'w';
  if (NK[k] >= CAP.key) return;
  const i = NK[k]++;
  const r = L.A.aRect.array, kk = L.A.aK.array, c = L.A.aCol.array, j = i * 4;
  r[j] = x; r[j + 1] = y; r[j + 2] = w; r[j + 3] = h; kk[j] = black ? 1 : 0; kk[j + 1] = pr; kk[j + 2] = flash || 0; kk[j + 3] = glow == null ? pr : Math.max(pr, glow);
  c[i * 3] = rgb[0] / 255; c[i * 3 + 1] = rgb[1] / 255; c[i * 3 + 2] = rgb[2] / 255;
}

/* ---------- Teilchen: fester Vorrat, wird wiederverwendet ---------- */
const SP = { n: CAP.spark, x: new Float32Array(CAP.spark), y: new Float32Array(CAP.spark), vx: new Float32Array(CAP.spark), vy: new Float32Array(CAP.spark),
  life: new Float32Array(CAP.spark), max: new Float32Array(CAP.spark), sz: new Float32Array(CAP.spark), kind: new Float32Array(CAP.spark), g: new Float32Array(CAP.spark),
  r: new Float32Array(CAP.spark), gg: new Float32Array(CAP.spark), b: new Float32Array(CAP.spark), next: 0, live: 0,
  dr: new Float32Array(CAP.spark), ht: new Float32Array(CAP.spark), oy: new Float32Array(CAP.spark), dl: new Float32Array(CAP.spark), ri: new Float32Array(CAP.spark) };   /* Runde 53: ri = Nummer des Wellenrings (0 außen) */   /* Runde 51: dl = Startverzögerung der Wellenringe */   /* Runde 50 (Prüfer r56: Funken zu matt): Bremsung, Hitze des weißen Kopfes, Starthöhe */
const FL = { part: true, veil: true, refl: true, bgm: true, bloom: true, rm: false };
/* Effekte und Ton 13.12. (Blindprüfer vorher: gedrückte Tasten flach wie Farbe, kein Licht auf Nachbartasten und im Boden, harte Kante im Notenschein): Stärken der neuen Teile, 0 = wie 6.6.2. Zum Vergleichen KTStage3D.fxv({ key: 0..1, halo: 0..1, soft: 0..1 }) */
const FXV = { key: 1, halo: 1, soft: 1 };
/* 13.12. Folgepaket: an/aus je Teil, kommt aus P.vcol, P.vstar, P.vwet (Schalter in den Einstellungen); alles aus = wie PR 35 */
const VX = { col: false, star: false, wet: false };
const LR = { on: false };   /* 14.12. Licht der Spielansicht (App-Einstellung lr14, Standard an, aus = Stand davor) */
SP.hz = new Float32Array(CAP.spark);   /* Runde 59b (eigene Messung: mit 70 Zusatzfunken je Sekunde wurde die Linienzone 0 bis 14 pt heller, satt-hell 13,6 auf 15,7 %, L 79 auf 82): hz > 0 = Höhe in pt, über die der Funke aus dem Kontaktpunkt quadratisch aufblendet (sonst 7 pt linear ab 0,12) */
SP.sk = new Float32Array(CAP.spark);   /* Runde 55 (Prüfer 55 A5: Glut-Funken überwiegend runde Punkte statt Striche wie in Referenz Thema 3): sk 1 = Funkenstrich in Flugrichtung */
function spawn(x, y, vx, vy, life, sz, kind, rgb, grav, drag, heat) {
  if ((!FL.part || FL.rm) && (kind === 0 || kind === 2) && !(FL.rm && FL.part && Math.random() < 0.3)) return -1;   /* Partikel aus (oder stark reduziert bei weniger Bewegung) */
  /* freien Platz suchen, sonst den ältesten überschreiben */
  let i = -1;
  for (let k = 0; k < SP.n; k++) { const q = (SP.next + k) % SP.n; if (SP.life[q] <= 0) { i = q; break; } }
  if (i < 0) { i = SP.next; for (let k = 0; k < SP.n; k++) { const q = (SP.next + k) % SP.n; if (SP.kind[q] !== 4) { i = q; break; } } }   /* Runde 53c (Koordinator nach Prüfer r59 A1: im Spiel keine Ellipsen, nur Spritzsaum; eigene Serie: auch mit den Runde-53-Ringen keine Ringe im laufenden Spiel): bei vollem Vorrat überschrieben die vielen Spritzer die 1,6 s lebenden Wellenringe als älteste Einträge; jetzt weichen bei vollem Vorrat zuerst andere Teilchen, lebende Ringe bleiben (je Anschlag nur 4 Einträge) */
  SP.next = (i + 1) % SP.n;
  SP.x[i] = x; SP.y[i] = y; SP.vx[i] = vx; SP.vy[i] = vy; SP.life[i] = life; SP.max[i] = life; SP.sz[i] = sz; SP.kind[i] = kind; SP.g[i] = grav;
  SP.r[i] = rgb[0] / 255; SP.gg[i] = rgb[1] / 255; SP.b[i] = rgb[2] / 255;
  SP.dr[i] = drag || 0; SP.ht[i] = heat || 0; SP.oy[i] = y; SP.dl[i] = 0; SP.sk[i] = 0; SP.hz[i] = 0;
  return i;
}
/* Anschlag: Kontaktblitz, Stern, Funken nach oben, Ring auf der Linie. lvl: 1 sparsam, 2 mittel, 3 hoch */
/* Musik: tiefe Töne breite, langsame Impulse; hohe Töne feine, schnelle Funken; e: Stärke der Stelle 0..1; big: Schlussakkord */
let RUHIG = false;   /* 22.12. nt21: halb so viele Funken, Hände und Noten stehen vorn */
let curStyle = 0;   /* zuletzt gezeichnetes Thema (für die Funkenfarbe) */
function hit(x, y, rgb, kw, lvl, low, e, high, big) {
  if (!ok || !lvl) return;
  lineY = y;   /* Runde 51: Höhe der Trefferlinie für den Ausklang */
  const sc = Math.max(0.6, Math.min(1.7, kw / 22)), en = e == null ? 0.6 : e, k = big ? 2.2 : 1;
  const pond = curStyle > 2.5 && curStyle < 3.5;   /* Runde 51 */
  const kwB = (LR.on ? Math.min(kw, 16) : kw) * (SBF ? 0.45 : 1);   /* 15.12. ls15 (Blindprüfer: runde Lichtblüte statt Stern): Kontaktblitz und Ring kleiner, den Anschlag trägt der Strahlenstern */   /* 14.12.: mit der großen Klaviatur (Tasten gut 30 pt) wurden Kontaktblitz und Ring zu weißen Klumpen; die Größe richtet sich jetzt höchstens nach 16 pt, den Stern trägt der Kontaktstern */
  spawn(x, y, 0, 0, low ? 0.4 : 0.26, kwB * (low ? 1.7 : 1.15) * k * (pond ? 0.33 : 1), 1, rgb, 0);   /* Runde 56 (Koordinator nach Runde 55: am angehaltenen Teich-Treffer fast weiß 3 pt über der Linie mit Funkenebene 19,5 bis 28 pt, ohne 4 pt, Referenz Thema 4 höchstens 15; der Blitzstern der Art 1 doppelt den runden Lichtpunkt der Sternebene): im Teich nur ein Drittel so groß */
  if (!pond) spawn(x, y, 0, 0, low ? 0.75 : 0.45, kwB * (low ? 1.4 : 0.8) * k, 3, rgb, 0);
  if (HFS && curStyle > 0.5 && curStyle < 1.5) {   /* Kristall behält Glutfunken wie Vorbild Thema 5 (weiße Funken ballten sich zum Fleck) */ const mnH = curStyle < 1.5, wt = mnH ? [190, 222, 255] : [255, 255, 255], mk = mnH ? 0.7 : 0.75; rgb = [rgb[0] + (wt[0] - rgb[0]) * mk, rgb[1] + (wt[1] - rgb[1]) * mk, rgb[2] + (wt[2] - rgb[2]) * mk]; }   /* nach dem Kontaktblitz, der behält die Notenfarbe (Blindprüfer 15.12.: Kristall sonst weißer Fleck statt Stern) */   /* 15.12. hf15 (Prüfer: Kristall weißer Stern, Mondnacht blauweißer Funkenkranz wie Vorbild Thema 5 und 7): Funken dieser beiden Themen fast weiß bzw. blauweiß */
  let rNear = 0;   /* Runde 53d (Koordinator: bei echten Anschlägen laufen die Teich-Ringe vieler Anschläge additiv zu einer weißen Fläche zusammen, 6 bis 22 pt über der Linie 35 bis 75 % fast weiß; Referenz Thema 4 getrennte Ellipsenlinien in Notenfarbe): kein neuer Ringsatz, wenn binnen 0,4 s und 30 pt schon einer lebt; im Akkord (ein anderer Satz binnen 0,12 s und 70 pt) nur zwei Ringe (der äußere und der dritte, gut getrennt) */
  if (pond) for (let q = 0; q < SP.n; q++) if (SP.life[q] > 0 && SP.kind[q] === 4 && SP.ri[q] === 0) { const ag = SP.max[q] - SP.life[q], dx = Math.abs(SP.x[q] - x); if ((ag < 0.4 && dx < 30) || (ag < 0.15 && dx < 48)) rNear = 1; }   /* Runde 54 (Koordinator nach Prüfer r60 A1: Ringe als Halbbögen, 6 und mehr Linien, ein Satz 80 bis 87 pt breit, im Akkord eine lila Rüschenkante; Ref 4: 3 bis 4 flache volle Ellipsen, 48 bis 52 pt breit, etwa 10 pt hoch; bei Überlappung nur der stärkste Satz): im Akkord (binnen 0,15 s) kein zweiter Satz, wenn sich die Ellipsen überlappen würden (unter 48 pt Abstand); die Zweiring-Regel aus Runde 53d entfällt, jeder Satz hat drei Ringe */
  if (pond && !rNear) for (let i0 = 0, nr = FL.rm ? 1 : (lvl >= 2 ? 3 : 2); i0 < nr; i0++) { const i = i0;   /* Runde 51 (Prüfer r57: Teich-Ringe nicht lesbar; Referenz Thema 4: drei bis vier ineinanderliegende scharfe flache Ellipsen um den Anschlag, die äußere etwa 55 x 15 pt, die inneren etwa 32 und 18 pt breit): vier Wellenringe ineinander (Breite 1 : 0,78 : 0,56 : 0,34), sie laufen gemeinsam vom Anschlag nach außen (der innere setzt je 0,04 s später ein), 0,85 s lang und nach 0,6 s fast ausgedehnt, Kern über L 200, außen etwa 56 pt breit; die Mitte liegt 1,5 pt über der Linie, weil die untere Hälfte bei Händen hinter dem Tastendeck liegt */
    const id = spawn(x, y - 6.5, 0, 0, i * 0.04 + 1.6, 27.9 * (1 - 0.29 * i) * (high ? 0.92 : 1), 4, rgb, 0);   /* Runde 55: Breiten 48, 34 und 20 pt, Höhe 0,22 der Breite (außen gut 10 pt), Scheitelabstand gut 1,5 pt statt 1,1; Mitte 6,5 pt über der Linie, damit der untere Bogen nicht im Linienschein liegt */   /* Runde 54: volle flache Ellipsen, Mitte 6 pt über der Linie, damit auch der untere Bogen über der Linie sichtbar ist; außen 48 pt breit und knapp 10 pt hoch, innen 37 und 26 pt; keine Vergrößerung mehr für tiefe Töne und Schlussakkord (sonst über 50 pt) */   /* Runde 52 (Prüfer r58: von den Ringen blieben unter den Plättchen nur 2 bis 4 pt hohe Sicheln; Referenz Thema 4 drei bis vier Ellipsen, gut 40 pt breit, etwa 9 pt über die Linie; Vorschlag größer, Linien über L 200, seitlich neben den Plättchen sichtbar): außen etwa 65 pt breit, innen 50/36/28 pt, 1,0 s statt 0,85 s */
    if (id >= 0) { SP.dl[id] = i * 0.04; SP.ri[id] = i; }
  }
  /* Glutfunken steigen mit Auftrieb aus der Linie, 30 bis 120 px hoch, verglühen in 0,4 bis 1,2 s (Hoch alle, Mittel die Hälfte, Sparsam ein Viertel) */
  const gl = curStyle > 1.5 && curStyle < 2.5, HOT = [[255, 179, 71], [255, 214, 140], [255, 230, 160]];   /* Runde 29 (Prüfer r35, Referenz Thema 3: in Glut etwa 40 heiße orangegelbe Funken je Anschlag für beide Hände, App rosa Dunst mit etwa 10 Punkten): Glut-Funken heiß und dichter */
  const spz = (curStyle > 0.5 && curStyle < 1.5) || (curStyle > 2.5 && curStyle < 3.5) ? 1.35 : 1;   /* Runde 44 (Prüfer r50: Hochpassfläche der Funken Mondnacht 68, Teich 83 pt², Referenz Thema 7 102 bis 229, Thema 4 119 bis 176; mehr Funken je Anschlag änderten nichts, der Vorrat ist bei 300 gedeckelt und verdrängt nur ältere): Funken in Mondnacht und Teich gut ein Drittel größer */
  const mnF = curStyle > 0.5 && curStyle < 1.5, thF = curStyle > 2.5 && curStyle < 3.5, spF = mnF ? 0.55 : (gl || thF) ? 0.8 : 1;   /* Runde 45 (Prüfer r51): Mondnacht langsam wie Glitzerstaub, Glut und Teich etwas langsamer */
  const base = (lvl >= 3 ? 1 : lvl === 2 ? 0.5 : 0.25) * (0.55 + 0.7 * en) * (low ? 0.6 : high ? 1.3 : 1) * (big ? 3 : 1) * (RUHIG ? 0.5 : 1);
  /* Runde 50 (Prüfer r56: Funken zu matt; Zahl passt, Glut 90 bis 114 gegen Thema 3 88, aber Funken mit Spitze L über 200 zwischen 8 und 60 pt über der Linie Glut Median 11 gegen 44, Mondnacht 13 gegen Thema 6/7 91/123, Kristall 18 gegen Thema 5 32; Vorschlag weniger matte Glimmpunkte, dafür beim Anschlag ein Fächer mit weißem Kopf):
     ein Fächer heißer Funken mit weißglühendem Kopf und farbigem Schweif; sie werden gebremst und bleiben so 10 bis 60 pt über der Linie, statt aus dem Bild zu fliegen. Die matten Funken sind auf ein Viertel bis die Hälfte reduziert (Glut 36 statt etwa 119, Mondnacht 26 statt 109, Teich 34 statt 76, Kristall 18 statt 54 je Anschlag auf höchster Stufe), die Obergrenze 300 bleibt. */
  const nH = Math.round(base * (gl ? 100 : mnF ? 34 : thF ? 12 : 10)), nM = Math.round(base * (gl ? 8 : mnF ? 6 : thF ? 4 : 2));   /* Runde 57 (Prüfer 56 A8: Kristall 23 Funken je Treffer gegen Referenz Thema 5 14 bis 16): Kristall 15/3 auf 10/2 */   /* Runde 54 (Prüfer 54 A5: Lichtpunkte je Treffer ±30 pt, 6 bis 60 pt über der Linie: Glut 19 gegen Referenz Thema 3 40 bis 55, Mondnacht 18 gegen Thema 7 42, Kristall 13 gegen Thema 5 14 bis 24): mehr, aber feinere Funken, weiter am Treffer gebündelt; Teich unverändert */   /* Runde 53 (Prüfer 53: Video 62 %, „die App zerfasert in Kleinteile“; eigene Zählung kleiner heller Einzelflecken über der Linie): Funken gebündelt, Glut 60/36 auf 24/6, Mondnacht 80/26 auf 16/0, Teich 38/34 auf 12/4, Kristall 38/18 auf 12/2; dafür größer und kürzer, keine Wolke bis hoch über die Linie */
  for (let i = 0; i < nH; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * (thF ? (low ? 2.2 : 1.9) : gl ? 2.7 : (low ? 2.6 : 2.3)), sp = (70 + Math.random() * 90) * (low ? 0.75 : high ? 1.15 : 1) * (big ? 1.4 : 1) * (mnF ? 0.62 : curStyle > 3.5 ? 0.6 : 1);   /* Runde 58 (Prüfer 57: Kristall 20 Funken je Treffer gegen Referenz Thema 5 14 bis 16, im Band 14 bis 60 pt 17 gegen 8 bis 10): Kristall-Funken kürzere Flugbahn */   /* Runde 54: etwas weiter gefächert, nach oben und zur Seite */
    const sk = gl ? i % 3 !== 0 : mnF && i % 4 === 0, ss = sk ? (gl ? 1.25 : 1.15) : 1;   /* Runde 59 (Prüfer 58: Glut 32 Funken je Treffer gegen Referenz Thema 3 47 bis 52, im Band 14 bis 60 pt 24 gegen 30 bis 34; Vorschlag Fächer doppelt so dicht): Glut 100 statt 54 Funken je Anschlag, ein Viertel feiner, strahlenförmig vom Kontaktpunkt (±77°), weniger gebremst und etwas länger lebend, damit der Fächer 14 bis 60 pt über der Linie steht; Mondnacht unverändert */   /* Runde 55 (Prüfer 55 A5: Glut 36 Funken je Treffer gegen Referenz Thema 3 47 bis 52, überwiegend runde Punkte statt Striche): Glut 54 statt 42 Funken, zwei Drittel davon als feine Striche in Flugrichtung, weniger gebremst und kürzer, damit sie gestreckt bleiben und doch am Treffer enden; Mondnacht ein Viertel Striche, gleiche Zahl */
    const id = spawn(x + (Math.random() - 0.5) * kw * 0.4, y, Math.cos(a) * sp * ss, Math.sin(a) * sp * ss, thF ? 0.25 + Math.random() * 0.35 : (sk ? (gl ? 0.45 + Math.random() * 0.35 : 0.3 + Math.random() * 0.3) : (gl ? 0.5 + Math.random() * 0.4 : 0.4 + Math.random() * 0.5)), (thF ? 1.2 + Math.random() * 0.5 : 1.0 + Math.random() * 0.45) * Math.max(sc, 0.75) * (mnF ? 1.1 : spz) * (gl ? 0.75 : 1), 0, gl ? HOT[i % 3] : rgb, gl ? -26 : -12, sk ? (gl ? 1.0 : 1.3) : (gl ? 1.6 + Math.random() * 0.8 : 2.0 + Math.random() * 1.0), gl ? 0.75 : 0.9);
    if (id >= 0 && gl) SP.hz[id] = 10;   /* Runde 59b (eigene Messung: mit Obergrenze 600 bleiben im Akkord alle vier Fächer am Leben, Linienzone 0 bis 14 pt satt-hell 13,6 auf 14,7 %, L 79 auf 82): Glut-Fächer blenden über 10 pt quadratisch auf */
    if (id >= 0 && sk) SP.sk[id] = 1;   /* Glut: Kopf gelbweiß statt reinweiß (Hitze 0,75), Funken fliegen als kurze Striche weiter */
  }
  for (let i = 0; i < nM; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * (low ? 2.2 : 1.9), sp = (90 + Math.random() * 140) * (low ? 0.7 : high ? 1.3 : 1) * (big ? 1.6 : 1) * spF;   /* Runde 21 (Prüfer r27, Referenz Thema 3: 4 bis 8 pt lange Funkenstriche fächern aus der Linie) */
    spawn(x + (Math.random() - 0.5) * kw * 0.5, y, Math.cos(a) * sp, Math.sin(a) * sp, 0.4 + Math.random() * 0.8, (high ? 0.72 : 0.8 + Math.random() * 0.6) * sc * spz, 0, gl && Math.random() < 0.8 ? HOT[i % 3] : rgb, -20, 1.2, 0);   /* Runde 43 (Prüfer r49 und Spezifikation: Funken leben 400 bis 1200 ms) */
  }
  /* Runde 7 (Video): ein Kranz feiner Funken sprüht seitlich aus dem Kontaktpunkt und fällt */
  if (lvl >= 2) for (let i = 0, m = 2; i < m; i++) { const a = -Math.PI / 2 + (i / (m - 1) - 0.5) * 2.0 + (Math.random() - 0.5) * 0.5, sp = 40 + Math.random() * 50;   /* Runde 38 (Prüfer r43: zwei schräge Strahlenbündel bilden eine Krone): seitlicher Kranz nur noch wenige Funken */
    spawn(x, y - 1, Math.cos(a) * sp, Math.sin(a) * sp, 0.25 + Math.random() * 0.3, (1.2 + Math.random() * 0.8) * sc, 0, rgb, 160); }
  if (lvl >= 3) for (let i = 0; i < 1; i++) spawn(x + (Math.random() - 0.5) * kw * 2.2, y - Math.random() * kw * 1.5, (Math.random() - 0.5) * 36, -30 - Math.random() * 60, 1.0 + Math.random() * 1.2, (1.2 + Math.random() * 1.6) * sc, 2, gl && Math.random() < 0.7 ? HOT[i % 3] : rgb, -12);   /* Runde 50 (Prüfer r56: weniger matte Glimmpunkte): 5 statt 11 bis 12 schwebende Lichtpunkte je Anschlag */   /* Runde 39 (Prüfer r45: Funkendichte 22 bis 80 pt über der Linie in Teich 1,57 auf 1,16 %, Mondnacht 1,40 auf 1,12 % gesunken, weil die Funken seit Runde 38 kurze Punkte sind): außerhalb von Glut mehr schwebende Lichtpunkte */   /* Runde 38 (Referenz Thema 3: dichtes Feld kleiner Glutpunkte schwebt bis etwa 80 pt über dem Anschlag) */
  if (VX.star && lvl >= 2) {   /* 13.12. Folgepaket (Blindprüfer: 25 bis 40 Funken, die hoch fliegen und nach 300 bis 600 ms verlöschen): Funkenregen aus dem Anschlag, auf mittlerer Stufe halb so viele */
    const nr = Math.round((lvl >= 3 ? 30 : 14) * (0.7 + 0.5 * en) * (big ? 1.5 : 1) * (gl ? 0.5 : 1) * (RUHIG ? 0.35 : 1));
    for (let i = 0; i < nr; i++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.4, sp = 200 + Math.random() * 180;
      const id = spawn(x + (Math.random() - 0.5) * kw * 0.5, y - 1, Math.cos(a) * sp, Math.sin(a) * sp, 0.35 + Math.random() * 0.3, (1.0 + Math.random() * 0.6) * Math.max(sc, 0.8), 0, gl ? HOT[i % 3] : rgb, 160, 2.6, 0.9); if (id >= 0 && i % 2 === 0) SP.sk[id] = 1; }   /* Runde 2 (Blindprüfer: Funken winzig, kaum steigend): etwas größer, höher, jeder zweite als Strich */
  }
}
/* Loslassen eines gehaltenen Tons: der Energiestrom zerfällt in Lichtpunkte */
function release(x, y, rgb, kw, h, lvl) {
  if (!ok || !lvl) return;
  const n = lvl >= 3 ? 3 : lvl === 2 ? 2 : 1, sc = Math.max(0.6, Math.min(1.7, kw / 22));   /* Runde 53: beim Loslassen drei statt zehn Lichtpunkte */
  for (let i = 0; i < n; i++) spawn(x + (Math.random() - 0.5) * kw * 0.8, y - Math.random() * h, (Math.random() - 0.5) * 30, -15 - Math.random() * 50, 0.6 + Math.random() * 0.7, (1.6 + Math.random() * 2) * sc, 2, rgb, -20);
}
function stepSparks(dt) {
  const A = M.spark.A, p = A.aP.array, v = A.aV.array, c = A.aCol.array;
  const RS = [];   /* Runde 53d: Mitten und Frische der lebenden Ringsätze (für die Dichtebegrenzung unten) */
  for (let q = 0; q < SP.n; q++) if (SP.life[q] > 0 && SP.kind[q] === 4 && SP.ri[q] === 0) RS.push(SP.x[q], Math.max(0, 1 - (SP.max[q] - SP.life[q]) / 1.6));
  let n = 0;
  for (let i = 0; i < SP.n; i++) {
    if (SP.life[i] <= 0) continue;
    SP.life[i] -= dt; if (SP.life[i] <= 0) continue;
    SP.vy[i] += SP.g[i] * dt; SP.vx[i] *= 1 - dt * 0.8;
    if (SP.dr[i] > 0) { const kd = Math.exp(-SP.dr[i] * dt); SP.vx[i] *= kd; SP.vy[i] *= kd; }   /* Runde 50 (Prüfer r56): heiße Funken werden gebremst und bleiben im Fächer über dem Anschlag */
    SP.x[i] += SP.vx[i] * dt; SP.y[i] += SP.vy[i] * dt;
    const f = SP.life[i] / SP.max[i], k = SP.kind[i], j = n * 4;
    let sz = SP.sz[i], al = Math.min(1, f * (SP.ht[i] > 0 ? 3.2 : 1.8));   /* Runde 50: heiße Funken bleiben bis kurz vor dem Verglühen voll hell */
    if (k === 1) { sz *= 0.6 + 0.6 * (1 - f); al = f * f; }
    else if (k === 3) { sz *= 0.6 + 1.6 * (1 - f); al = f * 0.9; }
    else if (k === 2) al = Math.sin(f * Math.PI) * 0.9;
    else if (k === 4) { const ag = SP.max[i] - SP.life[i], dl = SP.dl[i], pr = Math.max(0, Math.min(1, (ag - dl) / Math.max(0.05, SP.max[i] - dl)));   /* Runde 51: Wellenring wächst schnell und wird langsamer, verblasst nach außen */
      { const tg = Math.max(0, ag - dl); sz *= 0.55 + 0.45 * Math.pow(Math.min(1, tg / 0.6), 0.5);   /* Runde 54: kein Nachwachsen nach 0,6 s (Breite bleibt höchstens 50 pt) */ al = ag < dl ? 0 : Math.min(1, tg / 0.1) * (1 - 0.3 * Math.min(1, tg / 1.2)) * (1 - Math.max(0, Math.min(1, (tg - 1.25) / 0.3))) * (1 - 0.12 * (3 - SP.ri[i]));
        const fi = Math.max(0, 1 - ag / 1.6); let sup = 0;
        for (let q = 0; q < RS.length; q += 2) { const dxa = Math.abs(RS[q] - SP.x[i]); if (dxa < 0.5 || RS[q + 1] <= fi + 0.02) continue; sup = Math.max(sup, Math.min(1, (1 - RS[q + 1]) * 1.6 / 0.15) * Math.min(1, Math.max(0, (56 - dxa) / 20))); }
        al *= 1 - sup; } }   /* Runde 54 (Prüfer r60 A1, Vorschlag bei Überlappung nur der stärkste Satz): überlappt ein frischerer Ringsatz (Abstand unter 36 pt ganz, bis 56 pt auslaufend), tritt der ältere in 0,15 s ab; ersetzt die Dichtebegrenzung aus Runde 53d */   /* Runde 53d: Dichtebegrenzung (ersetzt) */   /* Runde 53 (Koordinator: Ringe nur bis etwa 0,8 s deutlich, in der Serie 1 von 8 Bildern; Ziel lesbar bis etwa 1,3 s, äußere dürfen leiser werden, aber als Linien über L 150 neben den Plättchen bleiben): 1,6 s Lebensdauer, Größe nach 0,6 s fast voll und danach nur noch langsam, Helligkeit sinkt bis 1,2 s auf 70 % und erlischt erst zwischen 1,25 und 1,55 s; der äußere Ring ist etwa ein Drittel leiser als der innere */   /* Runde 52: schneller groß (nach 0,25 s schon 85 %), bleibt länger hell, damit die Ringe in jedem Standbild neben den Plättchen stehen */   /* beginnt nicht im Kern (sonst fast weißer Fleck beim frischen Anschlag), blendet in 0,13 s ein */
    const hg = k === 0 && SP.g[i] <= 0 ? Math.min(1, Math.max(0, (SP.oy[i] - SP.y[i]) / (SP.hz[i] || 7))) : 1;   /* Runde 50 (Prüfer r56: kein weißer Block am Anschlag; eigene Messung: frischer Kristall-Anschlag fast weiß 16 bis 18 pt breit bei 3 und 5 pt, schon im Ausgangsstand, weil Dutzende Funken im ersten Augenblick übereinander am Kontaktpunkt liegen): aufsteigende Funken blenden auf den ersten 7 pt über der Linie ein */
    if (k === 0) al *= SP.hz[i] > 0 ? hg * hg : 0.12 + 0.88 * hg;   /* Runde 51 (gleiche Prüfung): Funken in den ersten 7 pt über dem Kontaktpunkt leiser (0,12 statt 0,3), sie lagen dort zu Dutzenden übereinander und machten den Fleck */
    p[j] = SP.x[i]; p[j + 1] = SP.y[i]; p[j + 2] = sz; p[j + 3] = k;
    const spd = Math.hypot(SP.vx[i], SP.vy[i]);
    v[j] = SP.vx[i]; v[j + 1] = SP.vy[i]; v[j + 2] = k === 0 ? (SP.sk[i] > 0 ? 10 + Math.min(4.5, 1.6 + spd * 0.025) : 1 + Math.min(2.0, spd * 0.011)) : 1;   /* Runde 55: Funkenstriche nach Geschwindigkeit gestreckt, etwa 3 bis 8 pt lang (Wert über 10 kennzeichnet den Strich für den Shader) */   /* Runde 38 (Prüfer r43, Referenz Thema 3 und 5: Funken als Punkte mit kurzem Schweif statt langer Striche) */
    const ht = k === 0 ? SP.ht[i] * Math.min(1, Math.max(0, (SP.oy[i] - SP.y[i] - 8) / 6)) * Math.min(1, f * 2.8) : 0; v[j + 3] = ht;   /* Runde 50 (Prüfer r56: Funken zu matt): weißglühender Kopf, erst ab 8 bis 14 pt über der Linie (sonst wächst der weiße Kern am Anschlag), zum Ende kühler */
    if (k === 0 && SP.ht[i] > 0) {
      const r0 = Math.max(0, (0.25 - f) / 0.25);
      c[j] = SP.r[i] + (0.55 - SP.r[i]) * r0; c[j + 1] = SP.gg[i] + (0.08 - SP.gg[i]) * r0; c[j + 2] = SP.b[i] + (0.06 - SP.b[i]) * r0;
    } else if (k === 0) {
      /* Glut: weiß beim Entstehen, dann Notenfarbe, zum Schluss dunkles Rot */
      const w0 = Math.max(0, (f - 0.82) / 0.18) * hg, r0 = Math.max(0, (0.35 - f) / 0.35);   /* Runde 50: weiß erst nach den ersten 7 pt */
      c[j] = SP.r[i] + (1 - SP.r[i]) * w0; c[j + 1] = SP.gg[i] + (1 - SP.gg[i]) * w0; c[j + 2] = SP.b[i] + (1 - SP.b[i]) * w0;
      c[j] += (0.55 - c[j]) * r0; c[j + 1] += (0.08 - c[j + 1]) * r0; c[j + 2] += (0.06 - c[j + 2]) * r0;
    } else { c[j] = SP.r[i]; c[j + 1] = SP.gg[i]; c[j + 2] = SP.b[i]; }
    c[j + 3] = al;
    n++;
  }
  SP.live = n;
  upd(M.spark, n, ['aP', 'aV', 'aCol']);
}

const c3 = (o, c) => { o[0] = c[0] / 255; o[1] = c[1] / 255; o[2] = c[2] / 255; return o; };
function upd(L, n, names) { L.g.instanceCount = n; names.forEach((nm) => { const a = L.A[nm]; a.needsUpdate = true; a.clearUpdateRanges(); a.addUpdateRange(0, Math.max(1, n) * a.itemSize); }); }

/* 6.5.0 Runde 5: gemalte Bühnenbilder (bg/<thema>.webp), erst bei Bedarf geladen, weich eingeblendet */
const ART = { key: '', tex: {}, load: {}, mix: 0 };
const NSA = { tex: {}, load: {}, on: false };   /* 15.12. gemalte Notenstreifen (Einstellung nsArt) */
function nsFor(scene, on, u) {
  const k = on && (scene === 'glut' || scene === 'kristall' || scene === 'mondnacht') ? scene : '';
  if (k && !NSA.tex[k] && !NSA.load[k]) {
    NSA.load[k] = 1; const im = new Image();
    im.onload = () => { const t = new Texture(im); t.flipY = false; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; NSA.tex[k] = t; };
    im.onerror = () => { NSA.load[k] = 2; };
    im.src = 'bg/ns_' + k + '.webp';
  }
  const t = k && NSA.tex[k]; NSA.on = !!t; u.uNS.value = t ? 1 : 0; if (t) u.uNSt.value = t;
}
const KI_MOON = [0.804, 0.159, 0.766];   /* 15.12. Mond im neuen Mondnacht-Bild (bg/mondnacht_ki.webp): Mitte und Größe gegen das alte Bild, gemessen */
function artFor(key, dt, u, on) {
  const want = on && key && key !== 'klassik' ? key : '';
  if (want && !ART.tex[want] && !ART.load[want]) {
    ART.load[want] = 1; const im = new Image();
    im.onload = () => { const t = new Texture(im); t.flipY = false; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; ART.tex[want] = t; };   /* Runde 10: Mipmaps für die weiche Unschärfe */
    im.onerror = () => { ART.load[want] = 2; };
    im.src = 'bg/' + want + '.webp';
  }
  if (want !== ART.key) { if (ART.mix > 0.02) { ART.mix = Math.max(0, ART.mix - (dt || 0.016) * 4); u.uArtMix.value = ART.mix; return; } ART.key = want; ART.mix = 0; }
  const tex = want && ART.tex[want];
  if (tex) { u.uArt.value = tex; ART.mix = want.slice(-2) === '_h' ? 1 : Math.min(1, ART.mix + Math.max(dt || 0, 0.016) * 3); } else ART.mix = 0;
  u.uArtMix.value = tex ? ART.mix : 0;
}
/* Paket B 12.12.: Grafikprobe für den Leistungstest auf dem Handy. Einzelne Teile der Bühne lassen sich für ein paar Sekunden abschalten
   (Leuchten über die App-Einstellung, hier Auflösung, Bühnenbild-Hintergrund oder die ganze Bühne), dazu misst der Grafikchip selbst, wie lange
   er für Leuchten und Bühne braucht (EXT_disjoint_timer_query_webgl2, wo das Gerät es anbietet). Im normalen Betrieb ist alles aus und kostet nichts. */
const PROBE = { pr: 1, bg: true, skip: false };
const GT = { on: false, ext: null, gl: null, pend: [], free: [], b: [], m: [] };
function gtBegin() {
  if (!GT.on || !GT.ext) return null;
  const gl = GT.gl, q = GT.free.pop() || gl.createQuery();
  gl.beginQuery(GT.ext.TIME_ELAPSED_EXT, q); return q;
}
function gtEnd(q, tag) { if (!q) return; GT.gl.endQuery(GT.ext.TIME_ELAPSED_EXT); GT.pend.push([q, tag]); }
function gtPoll() {
  if (!GT.ext || !GT.pend.length) return;
  const gl = GT.gl, dis = gl.getParameter(GT.ext.GPU_DISJOINT_EXT);
  while (GT.pend.length) {
    const [q, tag] = GT.pend[0];
    if (!gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) break;
    GT.pend.shift();
    if (!dis && GT[tag].length < 4000) GT[tag].push(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6);
    GT.free.push(q);
  }
}
function gpu(on) {
  if (on && !GT.gl && R) { GT.gl = R.getContext(); try { GT.ext = GT.gl.getExtension('EXT_disjoint_timer_query_webgl2'); } catch (e) { GT.ext = null; } }
  GT.on = !!on && !!GT.ext; return !!GT.ext;
}
function gpuRead() { const r = { b: GT.b, m: GT.m }; GT.b = []; GT.m = []; return r; }
function probe(o) { Object.assign(PROBE, o || {}); }
/* P: W, H, pr, keyTop, keyBot, keyH, kw, fz, fx, fxl, time, scene, fogY, bgTop, bgBot, ui, sp, L, R, mid, bed0, bed1, white[4], black[3], act[], actN */
function end(P) {
  if (!ok) return;
  gtPoll();
  if (PROBE.skip) return;
  const pr = Math.min(P.pr, 2) * PROBE.pr;
  if (P.W !== W || P.H !== H || pr !== PR) {
    W = P.W; H = P.H; PR = pr;
    R.setPixelRatio(PR); R.setSize(W, H, false); composer.setPixelRatio(PR); composer.setSize(W, H);
    /* das Leuchten wird ohnehin weich gezeichnet: in halber Auflösung rechnen spart drei Viertel der Arbeit, sichtbar ist kein Unterschied */
    bloomComposer.setPixelRatio(PR * 0.5); bloomComposer.setSize(W, H); M.mix.uniforms.tBloom.value = bloomComposer.renderTarget2.texture;
    cam.left = 0; cam.right = W; cam.top = 0; cam.bottom = H; cam.updateProjectionMatrix();
    hands.resize(W, H);
  }
  let dt = P.time - lastT; lastT = P.time; if (!(dt > 0) || dt > 0.1) dt = dt > 0.1 ? 0.1 : 0;
  const u = M.bg.u;
  setRect(M.bg, 0, 0, W, H); M.bg.mesh.material.visible = PROBE.bg;
  const lv = P.fx ? (P.fxl || 3) : 0;
  VX.col = !!P.vcol && lv >= 2; VX.star = !!P.vstar && lv >= 2 && FL.part && !FL.rm; VX.wet = !!P.vwet && lv >= 2 && FL.refl;   /* 13.12. Folgepaket: nur ab mittlerer Stufe (Handy-Leistung), Funkenregen nur mit Teilchen und ohne „weniger Bewegung“ */
  LR.on = P.lr14 !== false && lv >= 1;
  FL.part = P.part !== false; FL.veil = P.veil !== false; FL.refl = P.refl !== false; FL.bgm = P.bgm !== false && !P.rm; FL.bloom = P.bloom !== false; FL.rm = !!P.rm;
  u.uKw.value = P.c4 != null ? P.kw : 0; u.uC4.value = P.c4 || 0;
  u.uRes.value.set(W, H); u.uKeyTop.value = P.keyTop; u.uKeyBot.value = P.tilt ? P.keyBot + P.kw * KZ * COS : P.keyBot;   /* Runde 36: Boden beginnt unter der Tastenstirn */ u.uTime.value = lv >= 2 && FL.bgm ? P.time : 0; u.uFx.value = lv >= 2 ? 1 : 0; u.uSw.value = lv >= 3 ? 1 : 0; u.uRefl.value = lv >= 3 && FL.refl ? 1 : 0; u.uFloor.value = P.tilt ? 1 : 0;
  u.uV2.value = P.kv2 === false ? 0 : 1; u.uScene.value = SCENES[P.scene] || 0; u.uLR.value = LR.on ? 1 : 0;  u.uEnergy.value = P.energy == null ? 0.5 : P.energy;
  const kiA = P.bgArt === true && (P.scene === 'glut' || P.scene === 'mondnacht');   /* 15.12. Probe neue gemalte Bühnenbilder (Bild-KI auf Marvins PC aus den eigenen Bühnenbildern; Einstellung bgArt, Standard aus). Blind gegen Referenz: Mondnacht 56 zu 72 (mit Uferinseln bgvM 2: 76), Glut mit Rauch bgvG 2: 58 zu 68. Kristall: neues Bild nicht besser, deshalb keins */
  const port = P.art21 === true && H > W * 0.9 && (P.scene === 'glut' || P.scene === 'mondnacht' || P.scene === 'kristall'); if (port !== ART.port) { ART.port = port; ART.key = ''; ART.mix = 0; }   /* 21.12. eigene Hochkant-Bilder (bg/<thema>_h.webp) statt des gestreckten Querbilds */
  u.uPort.value = port ? 1 : 0; port ? u.uBgV.value.set(0, 0, 0) : u.uBgV.value.set(+P.bgvG || 0, +P.bgvM || 0, +P.bgvK || 0); artFor(port ? P.scene + '_h' : kiA ? P.scene + '_ki' : P.scene, dt, u, P.art !== false); u.uKi.value = kiA || port ? 1 : 0; if (kiA && P.scene === 'mondnacht') u.uMoon.value.set(KI_MOON[0], KI_MOON[1], KI_MOON[2]); else u.uMoon.value.set(0.74, 0.1667, 1);
  c3(u.uBgTop.value, P.bgTop); c3(u.uBgBot.value, P.bgBot); c3(u.uUi.value, P.ui); c3(u.uSp.value, P.sp || P.ui); c3(u.uBed0.value, P.bed0); c3(u.uBed1.value, P.bed1);
  c3(u.uL.value, P.L || P.ui); c3(u.uR.value, P.R || P.ui);
  upd(M.grid, N.grid, ['aRect', 'aA']);
  { const su = M.stars.u, sc = P.scene, on = P.stars !== false && lv >= 2 && !PROBE.noStars;   /* 13.12.: Sternenhimmel je Thema, nur ab mittlerer Effektstufe */
    const SK = STARS[sc] || STARS.klassik;
    su.uK.value = on ? SK[0] : 0; su.uMote.value = on && FL.part ? SK[1] : 0; su.uNeb.value = on && lv >= 3 ? SK[2] : 0; su.uTime.value = u.uTime.value; su.uKT.value = P.keyTop; su.uW.value = W;
    su.uTint.value[0] = SK[3][0]; su.uTint.value[1] = SK[3][1]; su.uTint.value[2] = SK[3][2]; c3(su.uL.value, P.L || P.ui); c3(su.uR.value, P.R || P.ui);
    M.line.u.uNoFl.value = on && sc === 'klassik' ? 1 : 0;
    setRect(M.stars, 0, 0, W, P.keyTop); M.stars.g.instanceCount = on && (SK[0] > 0 || SK[1] > 0) ? 1 : 0; }
  { const ur = M.nrefl.u; ur.uKT.value = P.keyTop; ur.uKB.value = P.tilt ? P.keyBot + P.kw * KZ * COS : P.keyBot; ur.uWob.value = P.scene === 'teich' ? 0.45 : P.scene === 'mondnacht' ? 0.3 : 0.15; ur.uTime.value = u.uTime.value; ur.uOn.value = lv >= 2 && FL.refl ? 1 : 0; ur.uCl.value = P.nt21 === true ? 1 : 0; M.nrefl.mesh.material.visible = ur.uOn.value > 0.5;   /* Paket B: ohne Spiegelung verwirft das Programm jeden Bildpunkt, dann gar nicht erst zeichnen */ ur.uSq.value = P.nt21 === true ? 0.62 : 0.42;   /* Runde 51 (Prüfer r57: Spiegelung der Szene mit Noten): Noten spiegeln sich schon ab etwa 60 statt 43 pt über der Linie */ ur.uFade.value = Math.max(30, (P.keyBot - P.keyTop) * (P.nt21 === true ? 0.8 : 0.55)); }
  const CL = P.nt21 === true; RUHIG = CL; M.keyW.u.uLum.value = FXV.key * (CL ? 0.7 : 1); const nu = M.note.u; nu.uCl.value = CL ? 1 : 0; nu.uSoft.value = FXV.soft; nu.uV2.value = P.kv2 === false ? 0 : 1; nu.uKG.value = P.kgl === true ? 1 : 0; nbSet(P.nb22 === true); nu.uNG.value = VX.col ? 1 : 0; nu.uTime.value = P.time; nu.uFx.value = P.fx ? 1 : 0; nu.uStyle.value = SCENES[P.scene] || 0; curStyle = nu.uStyle.value; nu.uFogY.value = P.fogY || 0; nu.uLR.value = LR.on ? 1 : 0; NT = P.nt15 === true; HFS = P.hf15 === true; SBF = P.ls15 === true; LSC = NT && P.ls15 === true && P.scene !== 'glut';   /* Glut-Vorbild (Thema 3) hat kurze runde Noten */ M.tail.u.uLS.value = LSC ? 1 : 0; nu.uLS.value = LSC ? 1 : 0; nu.uSB.value = SBF ? 1 : 0; FSC = P.fs15 === true; M.spark.u.uKS.value = FSC && SBF && P.scene === 'kristall' ? 1 : 0; nu.uFS.value = FSC ? 1 : 0; M.cstar.u.uFS.value = FSC ? 1 : 0; nu.uNT.value = NT ? 1 : 0; M.tail.u.uNT.value = NT ? 1 : 0; nsFor(P.scene, P.nsArt === true, nu);
  upd(M.note, N.note, ['aRect', 'aCol', 'aInfo']); upd(M.tail, lv >= 2 && (!CL || NB) ? N.tail : 0, ['aRect', 'aCol']);
  upd(M.label, N.label, ['aRect', 'aUv', 'aCol', 'aOut']); upd(M.labelS, N.labelS, ['aRect', 'aUv', 'aCol', 'aOut']);
  upd(M.arc, N.arc, ['aRect', 'aCol']); upd(M.badge, N.badge, ['aRect', 'aCol']);
  M.veil.u.uTime.value = P.time; M.veil.u.uGain.value = curStyle > 0.5 && curStyle < 1.5 ? 1.05 :   /* Runde 53 (Prüfer r59: weniger Schleier, wo er nur Matsch macht; Mondnacht-Fugen lachsfarben): Mondnacht-Schleier 1,8 auf 1,05 */ (curStyle > 3.5 ? 0.22 : curStyle > 2.5 ? 0.4 : 1.0);   /* Runde 35 (Prüfer r41: die Zungen über gehaltenen Kristall-Noten kommen aus den Schleiern, 0,7 war noch zu sichtbar): in Kristall fast aus, dafür Sternkreuz im Lichtstern */   /* Runde 34 (Prüfer r40: in Kristall stehen über dem Anschlag orange Flammenzungen 38 bis 46 pt hoch, Referenz Thema 5 zeigt Lichtstern mit feinen Strahlen): Schleier in Kristall leise, Mondnacht behält sie (Referenz Thema 7) */   /* Runde 30 (Prüfer r36: in Mondnacht und Kristall nach Anschlägen keine Energieschleier zu sehen, Spezifikation 7.5): auf den dunklen blauen Bühnen kräftiger */ /* Runde 53 (Prüfer 53, Referenz Thema 4: am Teich-Anschlag Ringe und Glanz, keine Schleierzungen): Teich-Schleier auf 0,4 */ upd(M.veil, lv >= 2 && FL.veil ? N.veil : 0, ['aRect', 'aCol', 'aInfo']);
  const uk = M.keyW.u;
  c3(uk.uW0.value, P.white[0]); c3(uk.uW1.value, P.white[1]); c3(uk.uW2.value, P.white[2]); c3(uk.uW3.value, P.white[3]); if (CL) [uk.uW0, uk.uW1, uk.uW2, uk.uW3].forEach(q => { const w = q.value, l = w[0] * 0.3 + w[1] * 0.59 + w[2] * 0.11; for (let i = 0; i < 3; i++) w[i] = Math.min(1, (l + (w[i] - l) * 0.45) * 1.17); });   /* neu21: Tasten neutral hell wie im Video, nur ein Hauch Themenfarbe */
  c3(uk.uB0.value, P.black[0]); c3(uk.uB1.value, P.black[1]); c3(uk.uB2.value, P.black[2]);
  upd(M.keyW, NK.w, ['aRect', 'aK', 'aCol']); upd(M.keyB, NK.b, ['aRect', 'aK', 'aCol']);
  setRect(M.shade, 0, P.keyTop, W, P.keyH * 0.16);
  const glowH = P.kw * (2.1 + 0.7 * (P.energy == null ? 0.5 : P.energy)), ul = M.line.u;   /* Lichthof etwa 30 pt, Flammen 15 bis 23 pt (Referenz) */
  setRect(M.line, 0, P.keyTop - P.fz - glowH, W, glowH + P.fz);
  ul.uTime.value = P.time; ul.uScene.value = SCENES[P.scene] || 0; M.flare.u.uRay.value = P.scene === 'kristall' ? 1.3 : P.scene === 'mondnacht' ? 1.15 : 1; M.flare.u.uHalo.value = P.scene === 'teich' ? 0.2 : P.scene === 'glut' ? 0.38 : P.scene === 'mondnacht' ? 0.75 : 0.6;   /* Runde 40 (Prüfer r46: Mondnacht-Anschlag hell 11 bis 24 pt, Referenz Thema 7 25 bis 32): Mondnacht-Hof ein Drittel breiter und etwas kräftiger */   /* Runde 35 (Prüfer r41: Teich-Anschlag 40 bis 44 pt, eigene Ebenenprüfung: Hof in Notenfarbe und Saum machen das helle Grün breit): Teich-Hof halb so stark; Glut (frischer Anschlag bis 31 pt hell, Referenz Thema 3 15 bis 20): oranger Hof leiser */ ul.uSweep.value = P.time - sweepT; ul.uFz.value = P.fz; ul.uGlowH.value = glowH; ul.uFx.value = P.fx ? 1 : 0; c3(ul.uUi.value, P.ui); c3(ul.uMid.value, P.mid); c3(ul.uLc.value, P.L || P.ui); c3(ul.uRc.value, P.R || P.ui);
  { const fm = M.flare.mesh.material, mxB = P.scene === 'kristall' || P.scene === 'teich' || P.scene === 'glut';   /* Runde 55 (Prüfer r61 A1 und A5: Teich-Akkord C, E, A ein weißer Block von 55 pt; frischer Glut-Akkord in glut_7 ein weißer Klecks von 21 pt, Referenz Thema 3 höchstens 8,7): Maximum statt Summe auch in Teich und Glut */ if (fm.userData.mxB !== mxB) { fm.userData.mxB = mxB; fm.blending = mxB ? 5 : AdditiveBlending; fm.blendEquation = mxB ? 104 : 100; fm.needsUpdate = true; } }   /* Runde 54 (Prüfer r60 A3: Kristall-Akkord, drei blaue Treffer verschmelzen zu 50 pt Weiß, Schilder C, E und A kaum lesbar; Vorschlag Kerne je Ton begrenzen statt addieren): in Kristall mischen sich die Anschlagsterne per Maximum (5 = CustomBlending, 104 = MaxEquation, 100 = AddEquation), so zählt je Bildpunkt der hellste Stern statt der Summe; damit ein einzelner Kern so breit bleibt wie bisher (Referenz Thema 5 12 bis 19 pt), ist der Kristall-Sternkern dafür breiter (6 auf 13 pt) und klingend etwas heller (2,6 auf 3,4, frisch wie bisher); kostet nichts */
  { const sm = M.spark.mesh.material, mxS = P.scene === 'teich'; if (sm.userData.mxS !== mxS) { sm.userData.mxS = mxS; sm.blending = mxS ? 5 : AdditiveBlending; sm.blendEquation = mxS ? 104 : 100; sm.needsUpdate = true; } }   /* Runde 56 (Koordinator nach Runde 55: Teich-Treffer mit Funkenebene fast weiß 19,5 bis 28 pt, ohne 4 pt; dort liegen 12 Funken je Grundmenge, 4 mittlere und der Blitzstern übereinander und addieren sich zu Weiß): im Teich mischt die Funkenebene per Maximum (5 = CustomBlending, 104 = MaxEquation), je Bildpunkt zählt das hellste Teilchen; über dem dunklen Wasser lesen die Wellenringe gleich hell, Glut, Mondnacht und Kristall bleiben additiv */
  const na = Math.min(16, P.actN || 0), av = M.act.uAct.value, ac = M.act.uActCol.value;
  for (let j = 0; j < na; j++) { const a = P.act[j]; av[j * 4] = a[0]; av[j * 4 + 1] = a[1]; av[j * 4 + 2] = a[2]; av[j * 4 + 3] = a[4] || 0; ac[j * 3] = a[3][0] / 255; ac[j * 3 + 1] = a[3][1] / 255; ac[j * 3 + 2] = a[3][2] / 255; }
  M.act.uActN.value = na;
  { const nb = M.bg.u.uNb.value, f = Math.fround;   /* Paket B: Nachbartöne für die Mondnacht-Schwaden (vorher je Bildpunkt im Grafikprogramm), gleiche Rechnung in 32 Bit */
    for (let j = 0; j < na; j++) for (let k = 0; k < 2; k++) { const sg = k === 0 ? -1 : 1; let fl = 0;
      for (let i = 0; i < na; i++) { const dn = f(f(av[i * 4] - av[j * 4]) * sg); if (i !== j && dn > 1 && dn < 130) { fl = 1; break; } }
      nb[j * 2 + k] = fl; } }
  stepSparks(dt);
  /* Lichtsäulen und Lichtsterne an jeder klingenden Taste */
  {
    const B = M.beam.A, F = M.flare.A, en = P.energy == null ? 0.6 : P.energy;
    let nb = 0;
    for (let j = 0; j < na && lv >= 1; j++) {
      const a = P.act[j], age = a[4] || 0, rgb = a[3], k = nb * 4;
      const hit = Math.exp(-age / 0.13);                 /* Blitz halbiert sich nach etwa 0,13 s */
      const bh = P.keyTop * (0.28 + 0.22 * en) * (0.55 + 0.45 * Math.max(0, 1 - age / 0.32)) * (1 + 0.4 * hit), bw = P.kw * (P.scene === 'kristall' ? 1.5 : P.scene === 'mondnacht' ? 1.7 : 1.6);   /* Runde 57 (Koordinator nach Prüfer 56 A1: Kristall-Linienzone 3/5/10 pt 168/167/125 gegen Referenz Thema 5 117/99/78; eigene Serie: Band 40 bis 0 pt satt-hell 29,8 gegen 14,4 %, die rosa Lichtsäulen über klingenden Tönen machen den größten Teil): Kristall-Lichtsäule schmaler (2,3 auf 1,8 Tastenbreiten) und leiser (1,35 auf 1,05), sie bleibt als senkrechte weiche Säule über dem Ton */   /* Runde 53 (Prüfer r59: Mondnacht-Hof 8 bis 22 pt neben orangen Noten lachsfarben L 171 bis 185): Mondnacht-Lichtsäule schmaler, 2,3 auf 1,7 Tastenbreiten, sie reichte bis in die Fugen */   /* Runde 48 (Prüfer r54: satt-helle Pixel 40 bis 3 pt über der Linie Mondnacht 18,3 gegen Thema 6/7 43,7/42,8 %, Kristall 12,9 gegen Thema 5 21,1 %): Lichtsäule über klingenden Tasten in Mondnacht und Kristall breiter und kräftiger */
      B.aRect.array[k] = a[0] - bw / 2; B.aRect.array[k + 1] = P.keyTop - bh; B.aRect.array[k + 2] = bw; B.aRect.array[k + 3] = bh;
      B.aCol.array[k] = rgb[0] / 255; B.aCol.array[k + 1] = rgb[1] / 255; B.aCol.array[k + 2] = rgb[2] / 255; B.aCol.array[k + 3] = (0.22 + 0.78 * Math.pow(Math.max(0, 1 - age / 0.32), 1.4)) * (lv >= 2 ? 1 : 0.6) * (P.scene === 'teich' ? 0.65 : P.scene === 'mondnacht' ? 1.2 : P.scene === 'kristall' ? 0.8 : 1);   /* Runde 58 (Prüfer 57 A4: Kristall-Linie 3/5/10 pt 139/127/110 gegen Referenz Thema 5 117/99/78, Vorschlag Säulen ein Drittel leiser): Kristall-Lichtsäule 1,8 auf 1,5 Tastenbreiten, Stärke 1,05 auf 0,8 */   /* Runde 57: Kristall 1,35 auf 1,05, siehe oben */   /* Runde 53 (Prüfer r59: Mondnacht-Hof 8 bis 22 pt neben orangen Noten Median #E5906F bis #F8A283, L 171 bis 185, Sättigung im hellsten Viertel 0,37, Referenz Thema 6 #793B3C L 78, 0,57; lachsfarbener Nebel in den Fugen): Mondnacht-Lichtsäule 1,6 auf 1,2, sie lag als heller Nebel neben den Noten (Band 120 bis 40 pt satt-hell 17,5 gegen Referenz 11,6 %) */   /* Runde 39 (Prüfer r45: grüner Teich-Hof doppelt so breit wie Referenz Thema 4; Ebenenprüfung: jede Lichtschicht trägt etwa ein Fünftel bei): Teich-Lichtsäule und Kern leiser */   /* Runde 11: Lichtsäule etwa 300 ms (Spezifikation 9), klingende Töne halten nur einen weichen Schein */
      if (VX.col) { B.aRect.array[k + 1] -= bh * 0.25; B.aRect.array[k + 3] = bh * 1.25; B.aCol.array[k + 3] *= 1.3; }   /* 13.12. Folgepaket: Lichtsäule über dem klingenden Ton ein Viertel höher und heller */
      const fs = P.kw * (3.0 + 0.5 * hit);   /* Runde 14: der Anschlag wird heller, nicht breiter (vorher bis 5,6 Tastenbreiten, der weiße Kern wuchs mit) */
      F.aRect.array[k] = a[0] - fs * 1.3; F.aRect.array[k + 1] = P.keyTop - P.fz * 0.5 - fs * 0.78; F.aRect.array[k + 2] = fs * 2.6; F.aRect.array[k + 3] = fs * 1.56;   /* 1,3-fach, passt zu q * 1.3 im Shader */
      F.aCol.array[k] = rgb[0] / 255; F.aCol.array[k + 1] = rgb[1] / 255; F.aCol.array[k + 2] = rgb[2] / 255; F.aCol.array[k + 3] = (0.95 + 1.1 * hit) * (LR.on ? (P.scene === 'kristall' || P.scene === 'mondnacht' ? 0.5 : 0.6) : 1);   /* 14.12.: den hellen Kern trägt jetzt der Kontaktstern, der alte Lichtstern wird leiser (sonst weißer Klumpen) */
      { const Dd = M.dust.A, dw = 84, dhh = 66; Dd.aRect.array[k] = a[0] - dw / 2; Dd.aRect.array[k + 1] = P.keyTop - P.fz * 0.5 - dhh; Dd.aRect.array[k + 2] = dw; Dd.aRect.array[k + 3] = dhh;   /* Runde 46: Staubfeld 84 x 66 pt über dem Anschlag */
        Dd.aCol.array[k] = rgb[0] / 255; Dd.aCol.array[k + 1] = rgb[1] / 255; Dd.aCol.array[k + 2] = rgb[2] / 255; Dd.aCol.array[k + 3] = (lv >= 3 ? 1 : 0.7) * (0.75 + 0.25 * en);
        Dd.aInfo.array[k] = age; Dd.aInfo.array[k + 1] = hit; Dd.aInfo.array[k + 2] = ((a[0] * 0.137) % 1 + 1) % 1; Dd.aInfo.array[k + 3] = 0; }   /* Runde 9: klingende Töne halten einen hellen Kontakt, der Anschlag blitzt stärker */
      nb++;
    }
    M.beam.u.uTime.value = P.time; M.flare.u.uTime.value = P.time;
    if (CL) for (let j = 0; j < nb; j++) { B.aCol.array[j * 4 + 3] *= 0.45; F.aCol.array[j * 4 + 3] *= 0.6; }
    upd(M.beam, nb, ['aRect', 'aCol']); upd(M.flare, nb, ['aRect', 'aCol']);
    { let ns = 0; const HS = M.hstar.A, WA = M.wet.A, kb = P.tilt ? P.keyBot + P.kw * KZ * COS : P.keyBot, fh = Math.max(0, H - kb), nW = VX.wet && P.tilt && fh > 4 ? nb : 0;   /* 13.12. Folgepaket: Lichtstern beim frischen Anschlag, nasse Lichtbahn im Boden */
      for (let j = 0; j < nb && VX.star && !LR.on; j++) { const a = P.act[j], age = a[4] || 0, rgb = a[3]; if (age > 0.32) continue; const k = ns * 4, f = Math.exp(-age / 0.1), R = Math.max(30, Math.min(44, P.kw * 1.8)) * (0.7 + 0.3 * f);   /* Radius 30 bis 44 pt, die Strahlen laufen spitz aus, sichtbar etwa 50 bis 80 px */
        HS.aRect.array[k] = a[0] - R; HS.aRect.array[k + 1] = P.keyTop - P.fz * 0.5 - 7 - R; HS.aRect.array[k + 2] = R * 2; HS.aRect.array[k + 3] = R * 2;
        HS.aCol.array[k] = rgb[0] / 255; HS.aCol.array[k + 1] = rgb[1] / 255; HS.aCol.array[k + 2] = rgb[2] / 255; HS.aCol.array[k + 3] = f * (lv >= 3 ? 1 : 0.75) * (P.scene === 'teich' ? 0.6 : 1); ns++; }
      upd(M.hstar, ns, ['aRect', 'aCol']);
      { const CS = M.cstar.A; let nc = 0;   /* 14.12. Kontaktstern je klingendem Ton, genau auf der Linienmitte */
        for (let j = 0; j < nb && LR.on; j++) { const a = P.act[j], age = a[4] || 0, rgb = a[3], k = nc * 4, fr = Math.exp(-age / 0.14), Rs = CL ? 34 : P.ls15 === true ? 96 : P.hf15 === true ? 60 : 34, cy = P.keyTop - P.fz * 0.5;
          CS.aRect.array[k] = a[0] - Rs; CS.aRect.array[k + 1] = cy - Rs; CS.aRect.array[k + 2] = Rs * 2; CS.aRect.array[k + 3] = Rs * 2;
          CS.aCol.array[k] = rgb[0] / 255; CS.aCol.array[k + 1] = rgb[1] / 255; CS.aCol.array[k + 2] = rgb[2] / 255; CS.aCol.array[k + 3] = (0.5 + 0.5 * fr) * (lv >= 2 ? 1 : 0.8) * (CL ? 0.8 : 1);
          CS.aInfo.array[k] = fr; CS.aInfo.array[k + 1] = ((a[0] * 0.173) % 1 + 1) % 1; CS.aInfo.array[k + 2] = 0; CS.aInfo.array[k + 3] = 0; nc++; }
        M.cstar.u.uTime.value = P.time; M.cstar.u.uV2.value = P.kv2 === false ? 0 : 1; M.cstar.u.uHF.value = P.hf15 === true && !CL ? 1 : 0; M.cstar.u.uSB.value = P.ls15 === true && !CL ? 1 : 0; M.cstar.u.uRay.value = P.scene === 'kristall' ? 1.4 : P.scene === 'mondnacht' ? 1.2 : 1.15; upd(M.cstar, nc, ['aRect', 'aCol', 'aInfo']); }
      for (let j = 0; j < nW; j++) { const a = P.act[j], age = a[4] || 0, rgb = a[3], k = j * 4, w = P.kw * 1.5;
        WA.aRect.array[k] = a[0] - w / 2; WA.aRect.array[k + 1] = kb; WA.aRect.array[k + 2] = w; WA.aRect.array[k + 3] = fh;
        WA.aCol.array[k] = rgb[0] / 255; WA.aCol.array[k + 1] = rgb[1] / 255; WA.aCol.array[k + 2] = rgb[2] / 255; WA.aCol.array[k + 3] = (0.75 + 0.5 * Math.exp(-age / 0.25)) * (P.scene === 'teich' ? 0.8 : 1) * (CL ? 0.12 : 1); }
      M.wet.u.uTime.value = P.time; M.wet.u.uN.value = lv >= 3 && P.art21 !== true ? 1 : 0; upd(M.wet, nW, ['aRect', 'aCol']);
      const WV = M.wetv.A; WV.aRect.array[0] = 0; WV.aRect.array[1] = kb; WV.aRect.array[2] = W; WV.aRect.array[3] = fh; WV.aCol.array[0] = 0.02; WV.aCol.array[1] = 0.015; WV.aCol.array[2] = 0.045; WV.aCol.array[3] = 1;
      M.wetv.u.uTime.value = P.time; M.wetv.u.uCl.value = CL ? 1 : 0; M.wetv.u.uV2.value = P.kv2 === false ? 0 : 1; c3(M.wetv.u.uCL.value, P.L || P.ui); c3(M.wetv.u.uCR.value, P.R || P.ui); M.wetv.u.uN.value = lv >= 3 ? 1 : 0; upd(M.wetv, nW > 0 || (VX.wet && P.tilt && fh > 4) ? 1 : 0, ['aRect', 'aCol']); }
    { const KG = M.kglow.A, kb = P.tilt ? P.keyBot + P.kw * KZ * COS : P.keyBot, kh = kb - P.keyTop, rd = FL.refl && lv >= 2 ? P.kw * 9 : 0;   /* Effekte 13.12.: Tastenlicht je klingendem Ton */
      for (let j = 0; j < nb; j++) { const a = P.act[j], age = a[4] || 0, rgb = a[3], k = j * 4, w = P.kw * 3.4;
        KG.aRect.array[k] = a[0] - w / 2; KG.aRect.array[k + 1] = P.keyTop; KG.aRect.array[k + 2] = w; KG.aRect.array[k + 3] = kh + rd;
        KG.aCol.array[k] = rgb[0] / 255; KG.aCol.array[k + 1] = rgb[1] / 255; KG.aCol.array[k + 2] = rgb[2] / 255; KG.aCol.array[k + 3] = (0.7 + 0.3 * Math.exp(-age / 0.25)) * (lv >= 3 ? 1 : 0.7); }
      M.kglow.u.uKH.value = kh; M.kglow.u.uGain.value = FXV.halo * (CL ? 0.45 : 1) * (P.scene === 'teich' ? 0.7 : 1); M.kglow.u.uTime.value = P.time;
      M.kglow.u.uTilt.value = P.tilt ? 1 : 0; if (hands && hands.deck && hands.deck.u.uLum) hands.deck.u.uLum.value = FXV.key;
      upd(M.kglow, !P.fx || FXV.halo <= 0 ? 0 : nb, ['aRect', 'aCol']); }
    M.dust.u.uTime.value = P.time; M.dust.u.uStyle.value = SCENES[P.scene] || 0;
    upd(M.dust, P.fx && lv >= 2 && FL.part && !FL.rm ? nb : 0, ['aRect', 'aCol', 'aInfo']);   /* Runde 46: Staub nur mit Effekten und Teilchen, nicht bei weniger Bewegung */
  }
  /* an jeder klingenden Taste funkelt es weiter, solange der Ton klingt */
  if (P.fx && dt > 0) for (let j = 0; j < na; j++) {
    const a = P.act[j], rgb = a[3];
    if (Math.random() < dt * 7) spawn(a[0] + (Math.random() - 0.5) * P.kw * 0.4, P.keyTop - 1, 0, 0, 0.2, (LR.on ? Math.min(P.kw, 16) : P.kw) * (0.7 + Math.random() * 0.4), 1, rgb, 0);
    if (curStyle > 1.5 && curStyle < 2.5) for (let ne = Math.floor(dt * 70 * (lv >= 3 ? 1 : lv === 2 ? 0.5 : 0.25) + Math.random()); ne > 0; ne--) {   /* Runde 59b (Koordinator: bei gehaltenen Tönen im Band 14 bis 60 pt etwa 30 Funken je Treffer): 70 statt 32 je Sekunde und Ton; mehrere je Bild möglich, damit die Rate auch bei niedriger Bildrate gilt */   /* Runde 57 (Prüfer 56 A8: Glut 34 Funken je Treffer gegen Referenz Thema 3 47 bis 52; A7: Linienzone 0 bis 40 pt schon zu hell): zusätzliche feine Glutfunken, die erst 14 bis 30 pt über der Linie neben der Note aufglimmen und bis etwa 60 pt steigen, ohne Kontaktpunkt und ohne Fläche; ein Viertel als Strich */
      const sd = Math.random() < 0.5 ? -1 : 1, hx = a[0] + sd * (P.kw * 0.5 + 1 + Math.random() * 4), an = -Math.PI / 2 + sd * (0.35 + Math.random() * 0.55), sp = 68 + Math.random() * 44, st = Math.random() < 0.75;   /* Runde 59b: 68 bis 112 pt/s mit Bremsung 0,75 statt 60 bis 130 mit 1,2, Strich fliegt in 0,5 bis 0,9 s gleichmäßiger 32 bis 62 pt weit */   /* Runde 59 (Prüfer 58: in glut_6 schwebte ein Fächer 34 bis 56 pt über der Linie neben einer noch fallenden Note, losgelöst): Start am Kontaktpunkt 0 bis 4 pt über der Linie neben der Notenspalte, schräg nach außen hoch, so hängen die Funken sichtbar am klingenden Ton */   /* Runde 58b (Koordinator nach vorher_nachher58: einzelne ovale Kleckse wirkten wie schwebender Staub; Referenz Thema 3 dichte Fächer feiner Striche strahlenförmig vom Treffpunkt): 32 statt 18 je Sekunde, drei Viertel als Striche, Start dicht an der Notenspalte, nach außen geneigt (0,35 bis 0,9 rad), so entsteht ein Fächer */
      const id = spawn(hx, P.keyTop - 1 - Math.random() * 3, Math.cos(an) * sp, Math.sin(an) * sp, 0.5 + Math.random() * 0.4, 0.8 + Math.random() * 0.4, 0, Math.random() < 0.7 ? [255, 214, 140] : [255, 179, 71], -14, 0.75, 0.9);   /* Runde 58b: Kopf 1,1 bis 1,7 pt */   /* Runde 58 (Prüfer 57: die feinen Glutfunken über der Linienzone waren für die Zählung zu klein und zu dunkel, Band 14 bis 60 pt 27 gegen Referenz Thema 3 30 bis 34): Kopf 1,5 bis 2,5 pt, heiß und hell, kurzer warmer Schweif */
      if (id >= 0) SP.hz[id] = 18;   /* Runde 59b: Zusatzfunken blenden über 18 pt auf, die Linienzone bleibt so hell wie vorher */
      if (id >= 0 && st) SP.sk[id] = 1;   /* Runde 59: kein vorgezogener Ursprung mehr, die ersten 7 pt bleiben gedämpft und der helle Kopf erscheint erst ab etwa 8 pt (Linienzone 0 bis 14 pt nicht heller) */
    }
    const pd = curStyle > 2.5 && curStyle < 3.5;   /* Runde 54 (Prüfer 54 A5: zu wenige Funken je Treffer): an klingenden Tasten wieder öfter ein feiner Funke (Glut und Mondnacht 12, Kristall 8 je Sekunde, Teich bleibt bei 3), kurz und gebremst, damit er am Treffer bleibt (etwa bis 50 pt) */
    if (Math.random() < dt * (pd ? 3 : curStyle > 3.5 ? 5 : curStyle > 1.5 ? 28 : 12) * (lv >= 3 ? 1 : lv === 2 ? 0.5 : 0.25)) {   /* Runde 59b: in Glut wieder 28 je Sekunde */   /* Runde 53: an klingenden Tasten nur noch selten ein Funke (vorher 14 je Sekunde) */ const an = -Math.PI / 2 + (Math.random() - 0.5) * (pd ? 1.2 : 2.0), gs = curStyle > 1.5 && curStyle < 2.5 && Math.random() < 0.85, sp = (35 + Math.random() * 85) * (gs ? 1.3 : 1) * (curStyle > 3.5 ? 0.55 : 1);   /* Runde 58: Kristall kürzer */ const id = spawn(a[0] + (Math.random() - 0.5) * P.kw * 0.5, P.keyTop - 1, Math.cos(an) * sp, Math.sin(an) * sp, pd ? 0.45 + Math.random() * 0.8 : (gs ? 0.35 + Math.random() * 0.3 : 0.5 + Math.random() * 0.5), pd ? 0.9 + Math.random() * 0.7 : 0.8 + Math.random() * 0.5, 0, curStyle > 1.5 && curStyle < 2.5 && Math.random() < 0.7 ? [255, 214, 140] : rgb, -30, pd ? 1.4 : (gs ? 1.3 : 2.0), curStyle > 1.5 && curStyle < 2.5 ? 0.75 : 1); if (id >= 0 && gs) SP.sk[id] = 1; }   /* Runde 55: in Glut 28 statt 12 je Sekunde, 85 % davon als Funkenstriche (ersetzen den runden Staub) */   /* Runde 50 (Prüfer r56: helle Funken 8 bis 60 pt über der Linie fehlen, die meisten Bilder zeigen gehaltene Töne statt eines frischen Anschlags): klingende Töne sprühen etwas öfter (14 statt 10 je Sekunde) Funken mit weißglühendem Kopf, leicht gebremst; in Glut heiß gelb */
  }
  const tilt = !!P.tilt;
  hands.deck.reflOn = FL.refl;
  if (tilt) hands.deck.set(P, NK.w, NK.b, M.act); else hands.deck.show(false);
  hands.act(M.act, P.kw, P);
  hands.end(P);
  M.handPass.enabled = hands.visible();
  if (P.fx && lv >= 2 && FL.bloom) {
    const hide = [M.bg, M.stars, M.hstar, M.grid, M.shade, M.line, M.nrefl, M.flare, M.tail, M.dust, M.noteGlow, M.kglow];   /* Paket B 12.12. (Leistung, Aussehen gleich): der Notenschein verwirft im Leuchten-Durchgang jeden Bildpunkt (uBloom), er lief dort trotzdem über alle Ränder */   /* Runde 46: der Staub bleibt scharf, im Bloom verschmolzen die Punkte zu Flecken */   /* Runde 7 (Prüfer r11): der Anschlagstern im Leuchten-Durchgang gab einen blassen Nebelkelch über 95 pt; er zeichnet seinen Schein jetzt selbst */   /* Runde 6: gedrückte Tasten strahlen jetzt auch flach (im Leuchten-Durchgang zeichnen sie nur ihr Leuchten) */   /* 6.5.0: die Trefferlinie hat ihren eigenen Lichthof; im Bloom würde sie die ganze untere Bühne überstrahlen (Referenz: 10 pt über der Linie #A65432) */
    if ((P.scene === 'glut' || (LR.on && P.scene !== 'teich')) && !M.bf.skG) hide.push(M.spark);   /* 14.12.: auch in Kristall, Mondnacht und Klassik leuchten die Funken nicht mehr im Leuchten-Durchgang mit; dort verschmolzen die weißen Funkenköpfe am Anschlag zu einem gezackten weißen Fleck über dem Kontaktstern */   /* Runde 59 (eigene Ebenenprüfung, siehe BF_GLUT oben: der Dunst zwischen den Glut-Noten kommt vor allem aus dem Leuchten der Funken, ohne Funken im Leuchten-Durchgang zwischen den Noten etwa 8 L weniger): in Glut zeichnen die Funken nicht mehr in den Leuchten-Durchgang, sie selbst bleiben unverändert (Zahl, Form, Farbe, Flug) */
    hide.forEach((L) => { L.mesh.visible = false; });
    { const bfv = bloom.compositeMaterial.uniforms.bloomFactors.value, bfs = P.scene === 'glut' ? BF_GLUT : BF_STD; for (let q = 0; q < 5; q++) bfv[q] = bfs[q]; M.mix.uniforms.uK.value = (P.scene === 'glut' ? 0.85 : 1.15) * (CL ? 0.5 : 1); }   /* Runde 59: Leuchtstufen je Thema (siehe BF_GLUT oben); in Glut das Leuchten insgesamt etwa ein Viertel leiser (1,15 auf 0,85; eigene Prüfung am angehaltenen Bild: Band 0 bis 40 pt satt-hell 14,5 auf 12,9 %, Notenspalten 45 auf 42 gegen Referenz Thema 3 33) */
    M.note.u.uBloom.value = 1; M.keyW.u.uBloom.value = 1; M.spark.u.uBl.value = 1;   /* Runde 51 (eigene Ebenenprüfung mit angehaltener Bildschleife: das Leuchten füllte die flachen Wellenringe zu einer hellen Kuppel, 4 pt über der Linie 48 pt breit um L 210): Wellenringe leuchten nur schwach mit */
    const qb = gtBegin(); bloomComposer.render(); gtEnd(qb, 'b');
    hide.forEach((L) => { L.mesh.visible = true; });
    M.note.u.uBloom.value = 0; M.keyW.u.uBloom.value = 0; M.spark.u.uBl.value = 0;
    if (tilt) { M.keyW.mesh.visible = M.keyB.mesh.visible = M.shade.mesh.visible = false; }
    const qm = gtBegin();
    composer.render();   /* Bühne in den Puffer, dann Mischung mit dem Leuchten direkt auf den Bildschirm */
    R.autoClear = false;
    if (M.handPass.enabled) { R.clearDepth(); R.render(hands.scene, hands.cam); }
    R.render(labelScene, cam); R.autoClear = true;
    gtEnd(qm, 'm');
    M.keyW.mesh.visible = M.keyB.mesh.visible = M.shade.mesh.visible = true;
  } else {
    if (tilt) { M.keyW.mesh.visible = M.keyB.mesh.visible = M.shade.mesh.visible = false; }
    const qm = gtBegin();
    R.render(scene, cam); R.autoClear = false;
    if (hands.visible()) { R.clearDepth(); R.render(hands.scene, hands.cam); }
    R.render(labelScene, cam); R.autoClear = true;
    gtEnd(qm, 'm');
    M.keyW.mesh.visible = M.keyB.mesh.visible = M.shade.mesh.visible = true;
  }
}

function setRect(L, x, y, w, h) { const r = L.A.aRect.array; r[0] = x; r[1] = y; r[2] = w; r[3] = h; upd(L, 1, ['aRect']); }
let sweepT = -99;
function sweep(t) { sweepT = t; }
/* Runde 51 (Prüfer r57: Schauer kleiner Kometen im obersten Bühnenstreifen, nur im Bild am Liedende, wirkt ohne Zusammenhang wie eine Störung; das war der Funkenregen 0,4 s nach dem letzten Ton, der von oberhalb des Bildes als Striche herabfiel; Vorgabe Prompt Visual Upgrade 10.5: Schlussakkorde erzeugen einen weichen, großflächigen Lichtausklang):
   Ausklang statt Regen: weiche Lichtpunkte steigen aus der Trefferlinie über die ganze Breite langsam auf und verglimmen, keine Striche, nichts fällt von oben ins Bild */
let lineY = 0;
function rain(rgbA, rgbB, n) { const y0 = lineY > 0 ? lineY : H * 0.6, m = Math.round(n * 0.6);
  for (let i = 0; i < m; i++) { const c = i % 5 === 4 ? [255, 236, 200] : (i % 2 ? rgbA : rgbB), u = Math.random();
    spawn(W * (0.04 + 0.92 * Math.random()), y0 - 4 - u * u * y0 * 0.45, (Math.random() - 0.5) * 12, -(10 + Math.random() * 26), 1.8 + Math.random() * 1.8, 1.6 + Math.random() * 2.4, 2, c, -4); } }
/* Springen in der Zeitleiste: keine zurückbleibenden Effekte */
function clear() { SP.life.fill(0); SP.live = 0; sweepT = -99; }
function lost() { return !R || R.getContext().isContextLost(); }
function hand(k, pose, mat, opt) { if (hands) hands.set(k, pose, mat, opt); }

window.KTStage3D = { spur, fxv: (o) => { Object.assign(FXV, o || {}); return FXV; }, badge, clear, dbg: () => hands, dbgM: () => M, dbgP: () => ({ R, composer, bloomComposer, bloom }), gpu, gpuRead, probe, sweep, rain, init, begin, grid, note, label, labelWidth, labelS, labelWidthS, arc, veil, key, hit, release, hand, end, lost, names: NAMES, atlas: ATLAS, live: () => SP.live };
