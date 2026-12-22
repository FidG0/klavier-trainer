/* Klare Noten (22.12., Einstellung nb22, aus). Eigenes Zeichenprogramm statt noch einer Schicht auf FRAG_NOTE:
   jede Note ist ein voller Balken in der Farbe ihrer Hand, die Höhe ist die echte Tondauer, dazwischen bleibt immer eine Lücke.
   Vorbild: Marvins Klaviervideos (flache leuchtende Balken) und Synthesia (jede Note einzeln lesbar).
   Look „Seidenglas“: von Marvin am 22.12. aus drei Varianten gewählt. vInfo: schwarze Taste plus 2 x Muster, klingt, nah, Länge. */
const KOPF = `
uniform float uBloom, uFogY, uFx, uStyle;
varying vec2 vP; varying vec2 vS; varying vec2 vScr; varying vec3 vCol; varying vec4 vInfo;
float rund(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
`;
export const FRAG_NB = KOPF + `
uniform float uCl;   /* neu21: schmale Noten so hell wie die breiten, klingende behalten Farbe und Glas, das Licht steigt vom Anschlag hoch */
void main(){
  vec2 hs = vS * 0.5, c = vP - hs;
  float d = rund(c, hs, min(min(vS.x * 0.26, 6.0), vS.y * 0.5)), aa = clamp(0.5 - d, 0.0, 1.0);
  if (aa <= 0.0) discard;
  float pat = floor(vInfo.x / 2.0), blk = vInfo.x - pat * 2.0, on = vInfo.y;
  float nx = c.x / max(1.0, hs.x), yb = vS.y - vP.y, fuss = exp(-yb / 14.0);
  vec3 weiss = vec3(1.0, 0.98, 0.94), ton = vCol, col, g; float al = 1.0;
  float see = (uStyle > 0.5 && uStyle < 1.5 && vCol.b > vCol.r) ? 1.0 : 0.0;   /* Mondnacht: blaue Noten heben sich vom blauen Wasser ab (türkis, hellere Kante) */
  ton = mix(vCol, vec3(0.36, 0.9, 1.0), 0.6 * see);
  col = ton * mix(1.0, mix(0.66, 0.9, uCl), blk);
  float rand = smoothstep(-2.4, -0.9, d);
  if (uBloom > 0.5) {                          /* Leuchten-Durchgang: nur wenig, sonst fließen Nachbarn zusammen */
    gl_FragColor = vec4(vCol * (0.16 + 0.12 * fuss) * (1.0 + 1.6 * on) * uFx * aa, aa); return;
  }
  float hoch = clamp(yb / max(1.0, vS.y), 0.0, 1.0);
  /* unten kräftig, nach oben durchscheinend, Glanzband links, heller Fuß */
  float glanz = smoothstep(-0.8, -0.58, nx) * (1.0 - smoothstep(-0.4, -0.05, nx));
  g = col * mix(1.15, 0.7, smoothstep(-0.1, 1.0, nx)) * mix(1.1, mix(0.72, 0.86, uCl), hoch);
  g = mix(g, mix(ton, weiss, 0.7), glanz * 0.6 * smoothstep(1.0, 8.0, vP.y) * smoothstep(9.0, 20.0, yb));
  g = mix(g, mix(ton, weiss, 0.5 + 0.2 * see), rand * mix(0.7, 0.95, see) * mix(1.0, 0.55, hoch));
  g = mix(g, mix(ton, weiss, 0.7) * 1.15, exp(-yb / 2.2));
  al = mix(1.0, mix(0.55, 0.74, uCl), smoothstep(0.25, 1.0, hoch) * (1.0 - rand * 0.6) * (1.0 - on) * smoothstep(20.0, 60.0, vS.y));
  g = mix(g, mix(ton, weiss, 0.62) * 1.12, on * mix(0.45 + 0.4 * fuss, 0.14 + 0.3 * exp(-yb / 70.0) + 0.42 * fuss, uCl));   /* klingend: die ganze Note hellt auf */
  if (pat > 0.5 && pat < 1.5) g *= mix(1.0, 0.5, step(0.5, fract((vP.x + vP.y) / 7.0)));   /* Farbschwach-Modus: Streifen links, Punkte rechts */
  if (pat > 1.5) { vec2 q = fract(vP / 7.0) - 0.5; g = mix(g, vec3(1.0), smoothstep(0.24, 0.16, length(q)) * 0.7); }
  al *= 1.0 - 0.35 * clamp((uFogY - vScr.y) / max(1.0, uFogY), 0.0, 1.0);
  gl_FragColor = vec4(g * aa * al, aa * al);
}`;
export const FRAG_NB_SCHEIN = KOPF + `
uniform float uCl;
void main(){
  vec2 hs = vS * 0.5; float d = rund(vP - hs, hs, min(min(vS.x * 0.26, 6.0), vS.y * 0.5));
  if (d <= -0.6 * uCl || uBloom > 0.5) discard; d = max(d, 0.0);   /* neu21: Schein reicht bis unter die Kante, sonst bleibt am runden Eck eine dunkle Naht */
  float a = (exp(-d / 2.4) * 0.42 + exp(-d / 9.0) * 0.24) * (1.0 + 0.8 * vInfo.y) * uFx * smoothstep(28.0, 12.0, d);
  a += uCl * vInfo.y * (0.30 * exp(-d / 5.0) + 0.20 * exp(-d / 13.0)) * uFx * smoothstep(28.0, 10.0, d);   /* neu21: klingende Noten strahlen weich und breit wie im Video */
  gl_FragColor = vec4(vCol * a, 0.0);
}`;
