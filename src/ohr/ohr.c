/* Klavier Trainer: Rechenkern der genauen Ton-KI (28.12.2026). Netz „Transkun V2“ (Yujia Yan und andere, MIT, siehe LIZENZ-KlavierOhr.txt).
   Eigener kleiner Kern statt einer Rechenbibliothek: Die Bibliothek der App rechnet Aufmerksamkeit über viele Reihen nur langsam, und so laufen
   mehrere Rechenstränge nebeneinander, jeder an seinem eigenen Stück Ton (ohne gemeinsamen Speicher, den GitHub Pages nicht erlaubt).
   Bauen: sh src/ohr/bauen.sh. Reihenfolge und Form der Gewichte legt src/ohr/gewichte.py fest. Ein Ausschnitt sind immer 16 s = 691 Fenster. */
#include <wasm_simd128.h>
typedef unsigned char u8; typedef short i16; typedef unsigned long usz;
#define EXP(n) __attribute__((export_name(n)))
#define INL static inline __attribute__((always_inline))
#ifdef __wasm_relaxed_simd__
#define FMA(a, b, c) wasm_f32x4_relaxed_madd(a, b, c)
#else
#define FMA(a, b, c) wasm_f32x4_add(wasm_f32x4_mul(a, b), c)
#endif
#define LD wasm_v128_load
#define ST wasm_v128_store
#define SP wasm_f32x4_splat
#define ADD wasm_f32x4_add
#define MUL wasm_f32x4_mul

enum { NT = 691, NF = 229, NW = 6, D = 256, TT = 89, FF = 59, NP = 90, LF = FF + NP, H = 8, HD = 32, TU = 704, TS = 696, CH = 48, NLAY = 6 };

extern u8 __heap_base; static usz top = 0;
void *memset(void *p, int v, usz n) { u8 *q = p; while (n--) *q++ = (u8)v; return p; }
void *memcpy(void *p, const void *s, usz n) { u8 *q = p; const u8 *r = s; while (n--) *q++ = *r++; return p; }
EXP("alloc") void *alloc(usz n) {
  if (!top) top = ((usz)&__heap_base + 63) & ~63ul;
  void *p = (void *)top; top = (top + n + 63) & ~63ul;
  usz have = __builtin_wasm_memory_size(0) << 16; if (top > have && __builtin_wasm_memory_grow(0, (top - have + 65535) >> 16) == (usz)-1) return 0;
  return p;
}
EXP("marke") usz marke(void) { return top; }
EXP("zurueck") void zurueck(usz m) { top = m; }
#define NEU(n) ((float *)alloc((usz)(n) * 4))

/* ---- Matrix mal Matrix: A [m x k, Zeilenabstand la] mal B, gepackt in Streifen zu 8 Spalten. C braucht Platz bis zur nächsten Achter-Spalte. ---- */
INL void kern(int mr, int k, const float *a, int la, const float *b, float *c, int lc) {
  v128_t s[6][2]; for (int i = 0; i < mr; i++) s[i][0] = s[i][1] = SP(0);
  for (int p = 0; p < k; p++) {
    v128_t b0 = LD(b), b1 = LD(b + 4); b += 8;
    for (int i = 0; i < mr; i++) { v128_t x = wasm_v128_load32_splat(a + i * la + p); s[i][0] = FMA(x, b0, s[i][0]); s[i][1] = FMA(x, b1, s[i][1]); }
  }
  for (int i = 0; i < mr; i++) { ST(c + i * lc, s[i][0]); ST(c + i * lc + 4, s[i][1]); }
}
static void k6(int k, const float *a, int la, const float *b, float *c, int lc) { kern(6, k, a, la, b, c, lc); }
static void kr(int mr, int k, const float *a, int la, const float *b, float *c, int lc) {
  switch (mr) { case 1: kern(1, k, a, la, b, c, lc); break; case 2: kern(2, k, a, la, b, c, lc); break; case 3: kern(3, k, a, la, b, c, lc); break;
    case 4: kern(4, k, a, la, b, c, lc); break; case 5: kern(5, k, a, la, b, c, lc); break; }
}
static void mm(int m, int k, int n, const float *a, int la, const float *b, float *c, int lc) {
  int i = 0;
  for (; i + 6 <= m; i += 6) for (int j = 0; j < n; j += 8) k6(k, a + i * la, la, b + j * k, c + i * lc + j, lc);
  if (i < m) for (int j = 0; j < n; j += 8) kr(m - i, k, a + i * la, la, b + j * k, c + i * lc + j, lc);
}
static void plus(int m, int n, float *c, int lc, const float *b) { for (int i = 0; i < m; i++) { float *r = c + i * lc; for (int j = 0; j < n; j++) r[j] += b[j]; } }

/* ---- e hoch x, vier auf einmal ---- */
INL v128_t vexp(v128_t x) {
  x = wasm_f32x4_max(SP(-87.0f), wasm_f32x4_min(SP(88.0f), x));
  v128_t n = wasm_f32x4_nearest(MUL(x, SP(1.44269504f)));
  v128_t r = wasm_f32x4_sub(x, MUL(n, SP(0.693359375f))); r = ADD(r, MUL(n, SP(2.12194440e-4f)));
  v128_t y = SP(1.9875691500e-4f);
  y = FMA(y, r, SP(1.3981999507e-3f)); y = FMA(y, r, SP(8.3334519073e-3f)); y = FMA(y, r, SP(4.1665795894e-2f));
  y = FMA(y, r, SP(1.6666665459e-1f)); y = FMA(y, r, SP(5.0000001201e-1f)); y = MUL(MUL(y, r), r); y = ADD(ADD(y, r), SP(1));
  return MUL(y, wasm_i32x4_shl(wasm_i32x4_add(wasm_i32x4_trunc_sat_f32x4(n), wasm_i32x4_splat(127)), 23));
}
/* x mal Normalverteilung(x), genaue Form (Abramowitz und Stegun 7.1.26) */
static void gelu(float *x, int n) {
  for (int i = 0; i < n; i += 4) {
    v128_t v = LD(x + i), z = MUL(wasm_f32x4_abs(v), SP(0.70710678f)), t = wasm_f32x4_div(SP(1), ADD(SP(1), MUL(z, SP(0.3275911f))));
    v128_t p = SP(1.061405429f); p = FMA(p, t, SP(-1.453152027f)); p = FMA(p, t, SP(1.421413741f)); p = FMA(p, t, SP(-0.284496736f)); p = FMA(p, t, SP(0.254829592f)); p = MUL(p, t);
    v128_t q = MUL(MUL(p, vexp(wasm_f32x4_neg(MUL(z, z)))), SP(0.5f));   /* halbe Restfläche */
    v128_t cdf = wasm_v128_bitselect(q, wasm_f32x4_sub(SP(1), q), wasm_f32x4_lt(v, SP(0)));
    ST(x + i, MUL(v, cdf));
  }
}
INL float hsum(v128_t s) { return wasm_f32x4_extract_lane(s, 0) + wasm_f32x4_extract_lane(s, 1) + wasm_f32x4_extract_lane(s, 2) + wasm_f32x4_extract_lane(s, 3); }
static void softmax(float *x, int n, float f) {
  v128_t m = SP(-1e30f), s = SP(0); int nn = (n + 3) & ~3; for (int i = n; i < nn; i++) x[i] = -1e30f;
  for (int i = 0; i < nn; i += 4) m = wasm_f32x4_max(m, LD(x + i));
  float a = wasm_f32x4_extract_lane(m, 0), b = wasm_f32x4_extract_lane(m, 1), c = wasm_f32x4_extract_lane(m, 2), d = wasm_f32x4_extract_lane(m, 3);
  if (b > a) a = b; if (d > c) c = d; if (c > a) a = c; m = SP(a);
  for (int i = 0; i < nn; i += 4) { v128_t e = vexp(MUL(wasm_f32x4_sub(LD(x + i), m), SP(f))); if (i + 4 > n) { float t[4]; ST(t, e); for (int j = n; j < nn; j++) t[j - i] = 0; e = LD(t); } ST(x + i, e); s = ADD(s, e); }
  v128_t g = SP(1.0f / hsum(s)); for (int i = 0; i < nn; i += 4) ST(x + i, MUL(LD(x + i), g));
}
static void rms(const float *x, float *y, int n) {
  v128_t s = SP(0); for (int i = 0; i < n; i += 4) { v128_t v = LD(x + i); s = FMA(v, v, s); }
  v128_t g = SP(1.0f / __builtin_sqrtf(hsum(s) / n + 1e-6f)); for (int i = 0; i < n; i += 4) ST(y + i, MUL(LD(x + i), g));
}

/* ---- Gewichte: W[i] = Matrix, schon gepackt, oder Vektor ---- */
static float *W[256]; static int nW = 0;
/* Matrix aus ganzen Zahlen (k Zeilen mal n Spalten) mit einem Faktor je Spalte */
EXP("matrix") void matrix(const i16 *q, const float *f, int k, int n) {
  int nn = (n + 7) & ~7; float *w = NEU((usz)nn * k); W[nW++] = w;
  for (int j = 0; j < nn; j += 8) for (int p = 0; p < k; p++) for (int s = 0; s < 8; s++) *w++ = j + s < n ? q[(usz)p * n + j + s] * f[j + s] : 0;
}
EXP("vektor") float *vektor(int n) { float *w = NEU((n + 7) & ~7); W[nW++] = w; for (int i = n; i < ((n + 7) & ~7); i++) w[i] = 0; return w; }

/* Reihenfolge siehe gewichte.py */
enum { W_CI = 0, B_CI, W_C1, B_C1, S_C1, O_C1, W_C2, B_C2, S_C2, O_C2, W_C3, B_C3, S_C3, O_C3, W_C4, B_C4, S_C4, O_C4, W_UP, B_UP, W_SC, B_SC, W_O1, B_O1, W_O2, B_O2, W_V1, B_V1, W_V2, B_V2,
  P_F1, Q_F1, P_F2, Q_F2, P_T1, Q_T1, P_T2, Q_T2, P_E1, Q_E1, P_E2, Q_E2, LAG = 42 };
static float *ein, *posF, *posA, *h1, *h2, *X, *M, *buf, *bufm, *q, *kk, *v, *o, *sc, *pk, *ff, *ctx, *sk, *S, *qv, *off, *noten, *nah; static int *zg; static u8 *diag;

/* Lagepunkte: phi (n x d) steht in p, zwei Schichten dahinter */
static void lage(const float *p, int n, int d, int w, float *out, int lo) {
  float *t = ff; for (int i = 0; i < n; i += CH) { int m = n - i < CH ? n - i : CH;
    mm(m, d, 4 * d, p + (usz)i * d, d, W[w], t, 4 * d); plus(m, 4 * d, t, 4 * d, W[w + 1]); gelu(t, m * 4 * d);
    mm(m, 4 * d, d, t, 4 * d, W[w + 2], out + (usz)i * lo, lo); plus(m, d, out + (usz)i * lo, lo, W[w + 3]); }
}
/* einmal nach dem Laden. phi: 229 x 64, 89*59 x 256, 89*90 x 256 (schon Kosinus und geteilt), liegt hintereinander */
EXP("start") float *start(const float *phi) {
  ff = NEU(CH * 4 * D); posF = NEU(NF * 64); posA = NEU(TT * LF * D);
  lage(phi, NF, 64, P_F1, posF, 64); phi += NF * 64;
  float *t = NEU(TT * NP * D);
  lage(phi, TT * FF, D, P_T1, t, D); for (int i = 0; i < TT; i++) memcpy(posA + (usz)i * LF * D, t + (usz)i * FF * D, FF * D * 4);
  phi += TT * FF * D; lage(phi, TT * NP, D, P_E1, t, D); for (int i = 0; i < TT; i++) memcpy(posA + ((usz)i * LF + FF) * D, t + (usz)i * NP * D, NP * D * 4);
  ein = NEU(NT * NF * NW); h1 = NEU((usz)698 * 232 * 64); h2 = NEU((usz)349 * 232 * 128); X = NEU((usz)TT * LF * D);
  M = NEU((usz)TT * LF * D); bufm = NEU(LF * D); buf = NEU(LF * D); q = NEU(LF * D); kk = NEU(LF * D); v = NEU(LF * D); o = NEU(LF * D); sc = NEU(LF * 152); pk = NEU(CH * 9 * D);
  ctx = NEU(TU * D); sk = NEU(TU * 520); S = NEU((usz)NT * TS); qv = NEU(TU); off = NEU((usz)TS * D); zg = (int *)alloc(NT * 4); diag = (u8 *)alloc(NT); noten = NEU(65536 * 9); nah = NEU(NT);
  return ein;
}

/* 3 x 3 Faltung mit Rand 1; x [t, f, c] mit gedachtem Rand davor (pt, pf) aus Nullen */
static void falt(const float *x, int t, int f, int c, int pt, int pf, int st, int sf, int ot, int of, int w, float *y, int n) {
  int r = 0; float *z = y;
  for (int i = 0; i < ot; i++) for (int j = 0; j < of; j++) {
    float *p = pk + (usz)r * 9 * c;
    for (int a = 0; a < 3; a++) for (int b = 0; b < 3; b++, p += c) {
      int tt = i * st + a - 1 - pt, fq = j * sf + b - 1 - pf;
      if (tt < 0 || fq < 0 || tt >= t || fq >= f) memset(p, 0, c * 4); else { const float *s = x + ((usz)tt * f + fq) * c; int e = 0; for (; e + 4 <= c; e += 4) ST(p + e, LD(s + e)); for (; e < c; e++) p[e] = s[e]; }
    }
    if (++r == CH || (i == ot - 1 && j == of - 1)) { mm(r, 9 * c, n, pk, 9 * c, W[w], z, n); plus(r, n, z, n, W[w + 1]); z += (usz)r * n; r = 0; }
  }
}
static void gruppe(float *x, int m, int c, int w) {
  int g = c / 4; const float *s = W[w], *b = W[w + 1];
  for (int k = 0; k < 4; k++) {
    double su = 0, sq = 0; for (int i = 0; i < m; i++) { const float *r = x + (usz)i * c + k * g; v128_t a = SP(0), e = SP(0); for (int j = 0; j < g; j += 4) { v128_t y = LD(r + j); a = ADD(a, y); e = FMA(y, y, e); } su += hsum(a); sq += hsum(e); }
    double n = (double)m * g, mu = su / n, va = sq / n - mu * mu; float f = 1.0f / __builtin_sqrtf((float)va + 1e-5f), u = (float)mu;
    for (int i = 0; i < m; i++) { float *r = x + (usz)i * c + k * g; for (int j = 0; j < g; j += 4) ST(r + j, ADD(MUL(MUL(wasm_f32x4_sub(LD(r + j), SP(u)), SP(f)), LD(s + k * g + j)), LD(b + k * g + j))); }
  }
}
/* eine Reihe von L Punkten: Aufmerksamkeit und zwei Schichten, beides mit Rest-Verbindung. b [L x D] fragt, me [L x D] antwortet: der Stand vor
   der ganzen Schicht, nicht angeglichen (so wurde das Netz gelernt) */
static void block(float *b, const float *me, int L, int w) {
  int lp = (L + 7) & ~7; float *n = off;
  for (int i = 0; i < L; i++) rms(b + i * D, n + i * D, D);
  mm(L, D, D, n, D, W[w + 1], q, D); mm(L, D, D, me, D, W[w + 2], kk, D); mm(L, D, D, me, D, W[w + 3], v, D);
  for (int h = 0; h < H; h++) {
    float *p = pk;
    for (int j = 0; j < lp; j += 8) for (int e = 0; e < HD; e++) for (int s = 0; s < 8; s++) *p++ = j + s < L ? kk[(j + s) * D + h * HD + e] : 0;
    mm(L, HD, L, q + h * HD, D, pk, sc, lp);
    for (int i = 0; i < L; i++) softmax(sc + i * lp, L, 0.17677669529f);
    p = pk; for (int j = 0; j < HD; j += 8) for (int e = 0; e < L; e++, p += 8) { const float *r = v + e * D + h * HD + j; ST(p, LD(r)); ST(p + 4, LD(r + 4)); }
    mm(L, L, HD, sc, lp, pk, o + h * HD, D);
  }
  mm(L, D, D, o, D, W[w + 4], n, D); const float *bo = W[w + 5], *s1 = W[w];
  for (int i = 0; i < L; i++) for (int j = 0; j < D; j += 4) ST(b + i * D + j, FMA(ADD(LD(n + i * D + j), LD(bo + j)), LD(s1 + j), LD(b + i * D + j)));
  const float *b2 = W[w + 10], *s2 = W[w + 6];
  for (int i = 0; i < L; i += CH) { int m = L - i < CH ? L - i : CH;
    for (int e = 0; e < m; e++) rms(b + (i + e) * D, n + e * D, D);
    mm(m, D, 4 * D, n, D, W[w + 7], ff, 4 * D); plus(m, 4 * D, ff, 4 * D, W[w + 8]); gelu(ff, m * 4 * D); mm(m, 4 * D, D, ff, 4 * D, W[w + 9], n, D);
    for (int e = 0; e < m; e++) for (int j = 0; j < D; j += 4) { float *r = b + (i + e) * D + j; ST(r, FMA(ADD(LD(n + e * D + j), LD(b2 + j)), LD(s2 + j), LD(r))); }
  }
}
static void kopier(const float *a, float *b) { for (int j = 0; j < D; j += 4) ST(b + j, LD(a + j)); }

#ifdef PRUEF
EXP("zeiger") float *zeiger(int i) { return i == 0 ? ein : i == 1 ? posF : i == 2 ? posA : i == 3 ? X : i == 4 ? h1 : h2; }
#endif
/* Schritt 0: Faltungen, 1 bis 6: Schichten. In Schritten, damit der Strang zwischendurch Fortschritt melden kann */
EXP("schritt") void schritt(int s) {
  if (!s) {
    falt(ein, NT, NF, NW, 0, 0, 1, 1, NT, NF, W_CI, h2, 64);
    memset(h1, 0, (usz)698 * 232 * 64 * 4);
    for (int i = 0; i < NT; i++) for (int j = 0; j < NF; j++) { float *y = h1 + ((usz)(i + 4) * 232 + j + 2) * 64, *x = h2 + ((usz)i * NF + j) * 64, *p = posF + j * 64; for (int e = 0; e < 64; e += 4) ST(y + e, ADD(LD(x + e), LD(p + e))); }
    falt(h1, 698, 232, 64, 0, 0, 2, 1, 349, 232, W_C1, h2, 128); gruppe(h2, 349 * 232, 128, S_C1); gelu(h2, 349 * 232 * 128);
    falt(h2, 349, 232, 128, 0, 0, 2, 2, 175, 116, W_C2, h1, 256); gruppe(h1, 175 * 116, 256, S_C2); gelu(h1, 175 * 116 * 256);
    falt(h1, 175, 116, 256, 0, 0, 2, 2, 88, 58, W_C3, h2, 256); gruppe(h2, 88 * 58, 256, S_C3); gelu(h2, 88 * 58 * 256);
    falt(h2, 88, 58, 256, 0, 0, 1, 1, 88, 58, W_C4, h1, 256); gruppe(h1, 88 * 58, 256, S_C4);
    for (usz i = 0; i < (usz)TT * LF * D; i += 4) ST(X + i, LD(posA + i));
    for (int i = 0; i < 88; i++) for (int j = 0; j < 58; j++) { float *y = X + ((usz)(i + 1) * LF + j + 1) * D, *x = h1 + ((usz)i * 58 + j) * D; for (int e = 0; e < D; e += 4) ST(y + e, ADD(LD(y + e), LD(x + e))); }
    return;
  }
  int w = LAG + (s - 1) * 22;
  for (usz i = 0; i < (usz)TT * LF * D; i += 4) ST(M + i, LD(X + i));
  for (int i = 0; i < TT; i++) block(X + (usz)i * LF * D, M + (usz)i * LF * D, LF, w);
  for (int f = 0; f < LF; f++) { if (s == NLAY && f < FF) continue;   /* letzte Schicht: nur noch die Tasten zählen */
    for (int i = 0; i < TT; i++) { kopier(X + ((usz)i * LF + f) * D, buf + i * D); kopier(M + ((usz)i * LF + f) * D, bufm + i * D); }
    block(buf, bufm, TT, w + 11); for (int i = 0; i < TT; i++) kopier(buf + i * D, X + ((usz)i * LF + f) * D); }
}

/* Töne einer Taste aus den Bewertungen aller Zeitspannen (bester Weg von hinten). Je Ton 9 Zahlen: Taste, Anfang, Ende, Bewertung, Stärke, vier Werte für Anfang und Ende genau.
   Bewertung = wie viel besser der beste Weg mit diesem Ton ist als mit Stille an seiner Stelle, das ist das Maß für „sicher“ */
EXP("toene") float *toene(int *anz) {
  int n = 0;
  for (int t = 2; t < NP; t++) {
    for (int i = 0; i < 88; i++) kopier(X + ((usz)(i + 1) * LF + FF + t) * D, buf + i * D);
    mm(88, D, 8 * D, buf, D, W[W_UP], ctx, 8 * D); plus(TU, D, ctx, D, W[B_UP]);
    mm(NT, D, 513, ctx, D, W[W_SC], sk, 520); plus(NT, 513, sk, 520, W[B_SC]);
    float *p = off; for (int j = 0; j < TS; j += 8) for (int e = 0; e < D; e++) for (int s = 0; s < 8; s++) *p++ = j + s < NT ? sk[(j + s) * 520 + e] * 0.0625f : 0;
    /* S[b][e] = k[b] mal q[e], nur e > b */
    for (int b = 0; b < NT; b += 6) { int m = NT - b < 6 ? NT - b : 6; for (int j = b & ~7; j < TS; j += 8) if (m == 6) k6(D, sk + b * 520 + D, 520, off + j * D, S + (usz)b * TS + j, TS); else kr(m, D, sk + b * 520 + D, 520, off + j * D, S + (usz)b * TS + j, TS); }
    qv[NT - 1] = sk[(NT - 1) * 520 + 512] > 0 ? sk[(NT - 1) * 520 + 512] : 0; diag[NT - 1] = sk[(NT - 1) * 520 + 512] > 0;
    for (int b = NT - 2; b >= 0; b--) {
      float *r = S + (usz)b * TS, best = qv[b + 1], d = sk[b * 520 + 512]; int z = -1;
      for (int e = b + 1; e < NT; e++) { float y = qv[e] + r[e] * (e - b); if (y > best) { best = y; z = e; } }
      diag[b] = d > 0; zg[b] = z; qv[b] = best + (d > 0 ? d : 0);
    }
    int n0 = n;
    for (int b = 0; b < NT - 1 && n < 65000;) {
      if (diag[b]) { float *r = noten + n++ * 9; r[0] = t + 19; r[1] = b; r[2] = b; r[3] = sk[b * 520 + 512]; }
      if (zg[b] < 0) { b++; continue; }
      float *r = noten + n++ * 9; r[0] = t + 19; r[1] = b; r[2] = zg[b]; r[3] = S[(usz)b * TS + zg[b]] * (zg[b] - b); b = zg[b];
    }
    int n1 = n;
    /* Beinahe-Töne: Stellen, an denen die Bewertung knapp nicht reicht. Taste negativ. Für den Vergleich mit dem Bild: Zeigt das Video dort einen
       Ton, ist er nur verdeckt (meist die Oktave eines lauteren), gibt es hier nichts, war es wohl keiner. */
    for (int b = 0; b < NT - 2; b++) { float *r = S + (usz)b * TS, m = -1e9f; for (int e = b + 2; e < NT && e < b + 60; e++) { float y = r[e] * (e - b); if (y > m) m = y; } nah[b] = m; }
    for (int b = 0; b < NT - 2 && n < 65000; b++) {
      if (nah[b] < -12) continue;
      int gut = 1; for (int q = b - 3; q <= b + 3; q++) if (q >= 0 && q < NT - 2 && (nah[q] > nah[b] || (nah[q] == nah[b] && q < b))) gut = 0;
      for (int i = n0; i < n1 && gut; i++) { int d = (int)noten[i * 9 + 1] - b; if (d >= -3 && d <= 3) gut = 0; }
      if (gut) { float *r = noten + n++ * 9; for (int q = 0; q < 9; q++) r[q] = 0; r[0] = -(t + 19); r[1] = r[2] = b; r[3] = nah[b]; }
    }
    for (int i = n0; i < n1; i++) {
      float *r = noten + i * 9, *a = ctx + (int)r[1] * D, *b = ctx + (int)r[2] * D; for (int e = 0; e < D; e++) { buf[e] = a[e]; buf[D + e] = b[e]; buf[2 * D + e] = a[e] * b[e]; }
      mm(1, 768, 512, buf, 768, W[W_O1], ff, 512); plus(1, 512, ff, 512, W[B_O1]); gelu(ff, 512); mm(1, 512, 4, ff, 512, W[W_O2], o, 8); for (int e = 0; e < 4; e++) r[5 + e] = o[e] + W[B_O2][e];
      mm(1, 768, 512, buf, 768, W[W_V1], ff, 512); plus(1, 512, ff, 512, W[B_V1]); gelu(ff, 512); mm(1, 512, 128, ff, 512, W[W_V2], o, 128); int mx = 0; for (int e = 1; e < 128; e++) if (o[e] + W[B_V2][e] > o[mx] + W[B_V2][mx]) mx = e; r[4] = mx;
    }
  }
  *anz = n; return noten;
}
