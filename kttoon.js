/* KTToon: gezeichnete Klavierhand als echtes Gelenkmodell (21.12.2026). Eine Hand aus 15 Fingergliedern, Finger zielen per Rechnung auf ihre Taste,
   Haut in flachen Comic-Stufen mit klarer Kontur. Zeichnet mit eigenem WebGL in eine Flaeche, die Buehne setzt sie mit drawImage ein.
   Modell ref/hand-toon.bin aus der MakeHuman-Hand (CC0), Koordinaten: x rechts (kleiner Finger), y Fingerrichtung, z zum Betrachter, 1 = Zeige- bis Kleinfingerknoechel. */
(function (root) {
  'use strict';
  var J0 = [[[-0.288, -0.812, 0.026], [-0.649, -0.705, -0.326], [-0.997, -0.431, -0.64], [-1.128, -0.179, -0.91]],
    [[-0.403, -0.023, -0.067], [-0.497, 0.368, -0.205], [-0.56, 0.687, -0.403], [-0.631, 1.027, -0.681]],
    [[0.0, 0.0, 0.0], [0.029, 0.513, -0.217], [0.025, 0.912, -0.436], [0.034, 1.27, -0.701]],
    [[0.306, -0.061, 0.005], [0.413, 0.382, -0.169], [0.472, 0.738, -0.362], [0.558, 1.09, -0.613]],
    [[0.606, -0.176, -0.067], [0.714, 0.106, -0.218], [0.78, 0.307, -0.364], [0.872, 0.564, -0.546]]];
  /* Laenge je Glied (Comic: Finger etwas laenger und schlanker als im Modell) */
  var K = { len: [1.12, 1.12, 1.1, 1.12, 1.2], slim: -0.006, tilt: 0.30, ol: 1.15, troll: 0.55 };
  var SEG = J0.map(function (q, f) { var r = []; for (var s = 0; s < 3; s++) { var d = [q[s + 1][0] - q[s][0], q[s + 1][1] - q[s][1], q[s + 1][2] - q[s][2]], h = Math.hypot(d[0], d[1]); r.push({ L: Math.hypot(h, d[2]) * K.len[f], yaw: Math.atan2(d[0], d[1]), pit: Math.atan2(-d[2], h) }); } return r; });
  function mul(a, b) { var r = new Array(9); for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return r; }
  function mv(a, v) { return [a[0] * v[0] + a[1] * v[1] + a[2] * v[2], a[3] * v[0] + a[4] * v[1] + a[5] * v[2], a[6] * v[0] + a[7] * v[1] + a[8] * v[2]]; }
  function rx(t) { var c = Math.cos(t), s = Math.sin(t); return [1, 0, 0, 0, c, -s, 0, s, c]; }
  function ry(t) { var c = Math.cos(t), s = Math.sin(t); return [c, 0, s, 0, 1, 0, -s, 0, c]; }
  function rz(t) { var c = Math.cos(t), s = Math.sin(t); return [c, -s, 0, s, c, 0, 0, 0, 1]; }
  function tr(a) { return [a[0], a[3], a[6], a[1], a[4], a[7], a[2], a[5], a[8]]; }
  function MM(yaw, pit) { return mul(rz(-yaw), rx(-pit)); }
  SEG.forEach(function (F) { F.forEach(function (s) { s.inv = tr(MM(s.yaw, s.pit)); }); });
  /* Kruemmung: c 0 gestreckt, 1 stark gebeugt. Winkel gegen die Handebene je Glied, Klavierhaltung: Grundglied flach, Endglied am steilsten */
  function pits(f, c, up) { if (f === 0) return [0.30 - up * 0.3, 0.28 + c * 0.55 - up * 0.3, 0.30 + c * 1.0 - up * 0.3]; return [0.02 + c * 0.55 - up, 0.16 + c * 1.35 - up * 0.8, 0.26 + c * 1.95 - up * 0.6]; }
  function reach(f, c, up) { var p = pits(f, c, up), r = 0; for (var s = 0; s < 3; s++) r += SEG[f][s].L * Math.cos(p[s]); return r; }
  var YAW0 = [-0.68, -0.11, 0.0, 0.09, 0.22], YMIN = [-1.35, -0.62, -0.38, -0.12, 0.02], YMAX = [-0.12, 0.10, 0.34, 0.50, 0.85];
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  /* Ziel (x, y in Handkoordinaten, y in Fingerrichtung) -> Fingerstellung {yaw, c, up} */
  function solve(f, x, y, up) {
    var b = J0[f][0], yaw, c, lo = 0, hi = 1, dx = x - b[0], dy = y - b[1], R = Math.hypot(dx, dy);
    if (f === 0) { /* Daumen: Mittelhandglied dreht nur zu 45 % mit */ yaw = Math.atan2(dx, dy); }
    else yaw = Math.atan2(dx, dy);
    yaw = cl(yaw, YMIN[f], YMAX[f]);
    for (var i = 0; i < 14; i++) { c = (lo + hi) / 2; if (reach(f, c, up || 0) > R) lo = c; else hi = c; }
    return { yaw: yaw, c: c, up: up || 0, miss: R - reach(f, c, up || 0) };
  }
  /* 16 Knochen als 3x4 */
  function bones(P, out) {
    out.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], 0); var tips = [];
    for (var f = 0; f < 5; f++) {
      var q = P[f], p = pits(f, q.c, q.up), at = J0[f][0].slice(), k = K.len[f];
      for (var s = 0; s < 3; s++) {
        var S = SEG[f][s], y = f === 0 ? q.yaw + [-0.18, 0.02, 0.22][s] * (1 - q.c * 0.3) : q.yaw + (S.yaw - SEG[f][0].yaw) * 0.5;
        var A = mul(MM(y, p[s]), f === 0 ? mul(ry(K.troll * [0.5, 1, 1][s]), S.inv) : S.inv), o = J0[f][s], w = mv(A, o), i = (1 + f * 3 + s) * 12;
        /* Laengung entlang des Glieds */
        var e = mv(MM(S.yaw, S.pit), [0, 1, 0]), g = k - 1, L = [1 + g * e[0] * e[0], g * e[0] * e[1], g * e[0] * e[2], g * e[1] * e[0], 1 + g * e[1] * e[1], g * e[1] * e[2], g * e[2] * e[0], g * e[2] * e[1], 1 + g * e[2] * e[2]];
        A = mul(A, L); w = mv(A, o);
        out.set([A[0], A[1], A[2], at[0] - w[0], A[3], A[4], A[5], at[1] - w[1], A[6], A[7], A[8], at[2] - w[2]], i);
        var dv = mv(MM(y, p[s]), [0, S.L, 0]); at = [at[0] + dv[0], at[1] + dv[1], at[2] + dv[2]];
      }
      tips.push(at);
    }
    return tips;
  }
  var VS = 'attribute vec3 p;attribute vec3 n;attribute vec3 q;attribute vec4 b;attribute vec4 w;uniform vec4 B[48];uniform mat3 V;uniform vec4 S;uniform vec2 T;uniform float O,M,Z;uniform float E[5];uniform vec3 D;varying float ve;varying vec3 vn;varying vec3 vq;varying vec3 vp;varying float vh;' +
    'void main(){vec3 r=vec3(0.),m=vec3(0.);float pb=0.;vec4 P=vec4(p,1.);for(int i=0;i<4;i++){float k=i==0?b.x:i==1?b.y:i==2?b.z:b.w;float g=i==0?w.x:i==1?w.y:i==2?w.z:w.w;int a=int(k+.5)*3;if(a==0)pb+=g;vec4 x=B[a],y=B[a+1],z=B[a+2];r+=g*vec3(dot(x,P),dot(y,P),dot(z,P));m+=g*vec3(dot(x.xyz,n),dot(y.xyz,n),dot(z.xyz,n));}' +
    'm=normalize(m);float fg=step(.5,b.x);r-=m*Z*fg;r.x+=(r.x-.06)*.34*pb*smoothstep(-.30,-1.25,r.y);vh=r.y;vp=r;r=V*r;m=V*m;vec2 e=r.xy*S.xy+S.zw;vec2 mm=normalize(m.xy+1e-5);e+=mm*O*T*smoothstep(-.2,.35,length(m.xy));e.x*=M;vn=m;vq=q;float fi=floor((b.x-.5)/3.);ve=0.;for(int i=0;i<5;i++)if(b.x>.5&&abs(fi-float(i))<.5)ve=E[i];if(D.z>0.){e.x+=D.x*(1.+r.z*.9)/M*S.x;e.y+=D.y*(1.+r.z*.9)*S.y;}gl_Position=vec4(e,D.z>0.?.99:-r.z*.18+(O>0.?.012:0.),1.);}';
  var FS = '#extension GL_OES_standard_derivatives:enable\nprecision highp float;varying vec3 vn;varying vec3 vq;varying vec3 vp;varying float vh;varying float ve;uniform float O;uniform vec3 D;uniform vec3 C0,C1,C2,CL,CR,NC;uniform vec3 L;uniform vec4 G;uniform vec2 F;uniform float R;uniform vec3 X;uniform float W;uniform vec2 KN[4];' +
    'vec3 CI=vec3(.76,.50,.38);float ln(float d,float w){float a=fwidth(d);return 1.-smoothstep(w,w+a*1.3,abs(d));}' +
    'void main(){float a=smoothstep(F.x,F.y,vh);if(a<.004)discard;if(D.z>0.){gl_FragColor=vec4(0.02,0.,0.05,1.)*(D.z*a);gl_FragColor.a=D.z*a;return;}if(O>0.){gl_FragColor=vec4(CL*a,a);return;}' +
    'vec3 n=normalize(vn);float d=dot(n,L);float fd=fwidth(d)+.028;float s1=smoothstep(X.x-fd,X.x+fd,d),s2=smoothstep(X.y-fd,X.y+fd,d);vec3 c=mix(C2,C1,s2);c=mix(c,C0,s1);' +
    'float u=vq.x,x=vq.y,t=vq.z;if(t>-.1){float ar=1.-x*x;' +
    'float k1=ln(u-1.+.06*ar,.013)*smoothstep(.8,.35,abs(x)),k2=ln(u-1.12-.05*ar,.010)*smoothstep(.55,.2,abs(x)),k3=ln(u-2.+.06*ar,.013)*smoothstep(.75,.3,abs(x));c=mix(c,CI,.55*max(max(k1,k2*.0),k3*.7));' +
    /* Nagel: helle Platte mit feiner Kante */
    'vec2 nq=vec2(x/.62,(u-2.80)/.27);float nd=pow(pow(abs(nq.x),2.6)+pow(abs(nq.y),2.6),.385);float na=fwidth(nd);if(t>.15){c=mix(c,NC,(1.-smoothstep(1.-na,1.,nd))*.85);c=mix(c,CL,.55*(1.-smoothstep(.0,na*1.4,abs(nd-1.)))*smoothstep(1.4,-.2,nq.y));}' +
    /* Stil B: kurze Tuschestriche auf den Knoecheln des Handrueckens, dazu ein weicher Halbschatten */
    '}for(int i=0;i<4;i++){vec2 o=vp.xy-KN[i];o.x+=o.y*.18*float(i-1);float l=smoothstep(.20,.0,abs(o.y));if(vn.z>.2){c=mix(c,CI,.6*l*(1.-smoothstep(.022*l,.022*l+fwidth(o.x)*1.3,abs(o.x)))*step(.01,l));c=mix(c,C1,.55*smoothstep(.34,.12,length(vec2(o.x-.09,o.y*.8)))*step(0.,o.x));}}float rl=smoothstep(.42,.75,1.-n.z)*smoothstep(-.1,.5,dot(n.xy,L.xy));c=mix(c,CR,rl*R);float gl=ve*G.a*smoothstep(1.2,2.7,vq.x);c=mix(c,min(vec3(1.),G.rgb*.55+.55),gl*.75);c=mix(c,c*(.72+.5*G.rgb),W);gl_FragColor=vec4(c*a,a);}';
  var g = null, cv = null, pr = null, U = {}, nI = 0, Q = { st: 0 }, BM = new Float32Array(192);
  function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error('KTToon ' + g.getShaderInfoLog(o)); return o; }
  function init(buf) {
    cv = document.createElement('canvas'); cv.width = cv.height = 512; g = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, depth: true, preserveDrawingBuffer: false });
    if (!g) throw new Error('KTToon ohne WebGL'); g.getExtension('OES_standard_derivatives');
    pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error('KTToon Link ' + g.getProgramInfoLog(pr)); g.useProgram(pr);
    ['B', 'V', 'S', 'T', 'O', 'M', 'Z', 'C0', 'C1', 'C2', 'CL', 'CR', 'NC', 'L', 'G', 'F', 'R', 'X', 'W', 'E', 'D', 'KN'].forEach(function (k) { U[k] = g.getUniformLocation(pr, k); });
    var h = new DataView(buf), nv = h.getUint32(4, true); nI = h.getUint32(8, true); var o = 16;
    function at(name, n, ty, norm, size, bytes) { var l = g.getAttribLocation(pr, name); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, n, ty, norm, bytes, size); }
    var vb = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, vb); g.bufferData(g.ARRAY_BUFFER, buf.slice(o, o + nv * 24), g.STATIC_DRAW);
    var pq = new Int16Array(buf.slice(o, o + nv * 12)), fl = new Float32Array(nv * 6); for (var i = 0; i < pq.length; i++) fl[i] = pq[i] / 8000;
    g.bufferData(g.ARRAY_BUFFER, fl, g.STATIC_DRAW); at('p', 3, g.FLOAT, false, 0, 24); at('q', 3, g.FLOAT, false, 12, 24);
    var v2 = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, v2); g.bufferData(g.ARRAY_BUFFER, buf.slice(o + nv * 12, o + nv * 24), g.STATIC_DRAW);
    at('n', 3, g.BYTE, true, 0, 4); at('b', 4, g.UNSIGNED_BYTE, false, nv * 4, 4); at('w', 4, g.UNSIGNED_BYTE, true, nv * 8, 4);
    var ib = g.createBuffer(); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, ib); g.bufferData(g.ELEMENT_ARRAY_BUFFER, buf.slice(o + nv * 24, o + nv * 24 + nI * 2), g.STATIC_DRAW);
    g.enable(g.DEPTH_TEST); g.enable(g.CULL_FACE);
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); Q.st = 0; g = null; });
  }
  function start(src) { if (Q.st) return; Q.st = 1; fetch(src || 'ref/hand-toon.bin').then(function (r) { if (!r.ok) throw new Error('hand-toon ' + r.status); return r.arrayBuffer(); }).then(function (b) { init(b); Q.st = 2; }).catch(function (e) { Q.st = -1; Q.err = String(e); }); }
  var DEF = { c0: [255, 232, 206], c1: [240, 200, 170], c2: [214, 158, 130], cl: [122, 74, 58], cr: [255, 248, 236], nc: [255, 226, 210] };
  function v3(l, c) { g.uniform3f(l, c[0] / 255, c[1] / 255, c[2] / 255); }
  /* o: { w, h Flaeche in Pixeln, k Pixel je Einheit, ox, oy Ort des Mittelfingerknoechels in der Flaeche, P fuenf Fingerstellungen, rot, roll, tilt, mir, Farben } */
  function size(w, h) { if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); }
  function render(o) {
    var w = o.w | 0, h = o.h | 0; if (!o.at) size(w, h);
    g.viewport(o.at || 0, 0, w, h);
    var tips = bones(o.P, BM), V = mul(rz(-(o.rot || 0)), mul(rx(o.tilt == null ? K.tilt : o.tilt), ry(o.roll || 0)));
    g.uniform4fv(U.B, BM); g.uniformMatrix3fv(U.V, false, tr(V)); var sx = 2 * o.k / w, sy = 2 * o.k / h, mr = o.mir ? -1 : 1;
    g.uniform4f(U.S, sx, sy, mr * (2 * o.ox / w - 1), 1 - 2 * o.oy / h); g.uniform2f(U.T, 2 / w, 2 / h); g.uniform1f(U.M, mr); g.uniform1f(U.Z, K.slim);
    v3(U.C0, o.c0 || DEF.c0); v3(U.C1, o.c1 || DEF.c1); v3(U.C2, o.c2 || DEF.c2); v3(U.CL, o.cl || DEF.cl); v3(U.CR, o.cr || DEF.cr); v3(U.NC, o.nc || DEF.nc);
    var l = o.light || [-0.35, 0.55, 0.76], gc = o.gcol || [255, 255, 255]; g.uniform3f(U.L, mr * l[0], l[1], l[2]); g.uniform4f(U.G, gc[0] / 255, gc[1] / 255, gc[2] / 255, o.glow || 0); g.uniform1f(U.W, o.wash || 0);
    g.uniform1fv(U.E, o.pr || [0, 0, 0, 0, 0]);
    g.uniform2f(U.F, o.f0 == null ? -1.62 : o.f0, o.f1 == null ? -0.92 : o.f1); g.uniform1f(U.R, o.rim == null ? 0.5 : o.rim); g.uniform3f(U.X, 0.52, 0.12, 0); var kn = []; for (var f = 1; f < 5; f++) kn.push(J0[f][0][0], J0[f][0][1] - 0.02); g.uniform2fv(U.KN, kn);
    g.frontFace(o.mir ? g.CW : g.CCW); g.uniform3f(U.D, 0, 0, 0);
    g.cullFace(g.BACK); g.uniform1f(U.O, 0); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
    g.cullFace(g.FRONT); g.uniform1f(U.O, o.ol == null ? K.ol : o.ol); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
    if (o.sh) { g.enable(g.BLEND); g.blendFunc(g.ONE_MINUS_DST_ALPHA, g.ONE); g.cullFace(g.BACK); g.uniform1f(U.O, 0); g.uniform3f(U.D, o.sh[0], o.sh[1], o.sh[2]); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0); g.disable(g.BLEND); }
    return tips.map(function (t) { var q = mv(V, t); return [o.ox + mr * q[0] * o.k, o.oy - q[1] * o.k]; });
  }
  /* ---- Handfuehrung: aus Zieltasten werden Lage, Drehung und fuenf Fingerstellungen, alles mit Federn ----
     i: { X Lage des Planers und W Bildmitte (Bildschirmpunkte), kw Tastenbreite, kt Tastenoberkante, kh Tastenlaenge, sd 1 rechts -1 links, dt, reset, idle,
          tg: je Finger null oder { x Bildschirm, bl schwarze Taste, on klingt, in Sekunden bis zum Ton, w Gewicht } } */
  var HP = { u: 2.9, yw: [0.80, 0.68, 0.66, 0.68, 0.72], yb: [0.58, 0.48, 0.46, 0.48, 0.52], c0: [0.22, 0.43, 0.36, 0.42, 0.46], rot: 0.14, arm: 0.42, tilt: 0.30 };
  function sp(o, k, to, w, dt) { var v = k + 'v'; if (o[k] == null || !isFinite(o[k])) { o[k] = to; o[v] = 0; return to; } var x = o[k] - to, e = Math.exp(-w * dt), t = ((o[v] || 0) + w * x) * dt; o[v] = ((o[v] || 0) - w * t) * e; o[k] = to + (x + t) * e; return o[k]; }
  function restTip(f, c) { var r = reach(f, c, 0), y = f === 0 ? YAW0[0] : YAW0[f]; return [J0[f][0][0] + Math.sin(y) * r, J0[f][0][1] + Math.cos(y) * r]; }
  var SPAN = [[0, 4.6, 6, 7.2, 8.4], [0, 0, 2.6, 4, 5.4], [0, 0, 0, 2.6, 4], [0, 0, 0, 0, 2.8]];   /* groesster Abstand zweier Finger in weissen Tasten */
  function g0x(f) { return restTip(f, 0.26)[0]; }
  function hand(S, i) {
    var u = i.kw * HP.u, sd = i.sd, dt = Math.min(0.05, i.dt || 0), n = 0, ex = 0, ey = 0, f, t, any = false, cT = Math.cos(HP.tilt);
    if (i.reset) for (var kk in S) delete S[kk];
    /* Drehung: Unterarm kommt aus der Koerpermitte */
    var rotT = sd * HP.rot * -1 + HP.arm * Math.max(-1, Math.min(1, (i.X - i.W / 2) / (i.W * 0.6))); rotT *= sd; var tw = 0, tn = 0; for (f = 0; f < 5; f++) if (i.tg[f]) { var tq = i.tg[f].on ? 1 : 0.4; tw += tq * (f - 2) * 0.055; tn += tq; } if (tn) rotT += tw / Math.max(1, tn);   /* Handgelenk dreht zum spielenden Finger */ /* im Bild der rechten Hand */
    var rt = sp(S, 'rot', rotT, 5, dt), cr = Math.cos(rt), sr = Math.sin(rt);
    function toLocal(x, y) { var a = (x - S.x) * sd / u, b = -(y - S.y) / u; return [a * cr - b * sr, (a * sr + b * cr) / cT]; }
    function toWorld(a, b) { b *= cT; return [S.x + sd * u * (a * cr + b * sr), S.y - u * (-a * sr + b * cr)]; }
    if (S.x == null) { S.x = i.X; S.y = i.kt + i.kh * 0.7 + u * 1.2; }
    /* Wunschlage: Mittel ueber alle Zieltasten minus Ruhelage der Kuppe */
    /* unspielbar weite Griffe: wie mit Pedal laesst der zuerst angeschlagene Finger los, sobald ein neuer Ton weiter weg liegt, als die beiden Finger reichen */
    var TG = i.tg.slice(); for (f = 0; f < 5; f++) for (var f2 = f + 1; f2 < 5; f2++) { var ta = TG[f], tb = TG[f2]; if (!ta || !tb) continue; if (Math.abs(ta.x - tb.x) / i.kw > SPAN[f][f2]) { var olda = ta.in < tb.in; if ((olda ? tb.in : ta.in) < 0.09) { if (-(olda ? ta : tb).in > 0.1) TG[olda ? f : f2] = null; } else TG[olda ? f2 : f] = null; } }
    i.tg = TG;
    var onA = false; for (f = 0; f < 5; f++) if (i.tg[f] && i.tg[f].on) onA = true;
    function wT(t) { return t.on ? 1 : onA ? 0.02 + 0.5 * Math.max(0, 1 - t.in / 0.22) : 0.6; }   /* klingende Tasten fuehren die Hand, kommende ziehen erst kurz vorher */
    for (f = 0; f < 5; f++) { t = i.tg[f]; var ty = i.kt + i.kh * (t && t.bl ? HP.yb[f] : HP.yw[f]); if (!t) continue; any = true; var r0 = restTip(f, f === 0 ? 0.12 : 0.22), q = [sd * u * (r0[0] * cr + r0[1] * cT * sr), -u * (-r0[0] * sr + r0[1] * cT * cr)], w = wT(t); ex += w * (t.x - q[0]); ey += w * (ty - q[1]); n += w; }
    var r2 = restTip(2, 0.22), yR = i.kt + i.kh * HP.yw[2] + u * r2[1] * cT * 0.98;
    var kt = Math.min(1, n), Xd = n ? ex / n * (0.75 + 0.15 * kt) + i.X * (0.25 - 0.15 * kt) : i.X, Yd = n ? ey / n * 0.85 + yR * 0.15 : yR + i.kw * 0.35;
    Xd += (S.mx || 0) * u * sd; Yd -= (S.my || 0) * u;   /* was die Finger zuletzt nicht erreichten, holt die Hand nach */
    var x0 = S.x; sp(S, 'x', Xd, i.fast ? 26 : 13, dt); sp(S, 'y', Yd, 10, dt);
    var vx = dt > 0 ? (S.x - x0) / dt / i.kw * sd : 0; sp(S, 'vx', Math.max(-12, Math.min(12, vx)), 9, dt);
    /* Kuppen: gedrueckte und nahende auf ihre Taste, freie in Ruhe mit Mitgehen der Nachbarn */
    var P = [], pr = [], F = S.F || (S.F = [{}, {}, {}, {}, {}]), prs = 0, mx = 0, my = 0, mn = 0;
    for (f = 0; f < 5; f++) { t = i.tg[f]; var o = F[f], g0, up = 0, on = t && t.on ? 1 : 0;
      if (t) { var yk = HP.yb[f]; if (!t.bl) { yk = HP.yw[f]; if (f) { var yn = (toWorld(g0x(f), restTip(f, 0.26)[1])[1] - i.kt) / i.kh; yk = Math.max(yk - 0.24, Math.min(yk, yn)); } }   /* weisse Taste: wie beim echten Spielen auch weiter hinten zwischen den schwarzen, statt den Finger zu verkruemmen */
        g0 = toLocal(t.x, i.kt + i.kh * yk); if (!t.on) up = 0.4 * Math.max(0, Math.min(1, 1 - (t.in - 0.05) / 0.25)); }
      else { var nb = Math.max(f > 1 && i.tg[f - 1] && i.tg[f - 1].on ? 1 : 0, f > 0 && f < 4 && i.tg[f + 1] && i.tg[f + 1].on ? 1 : 0); g0 = restTip(f, HP.c0[f] + (onA && f ? 0.25 : 0) + 0.05 * nb); g0 = [g0[0] - 0.012 * S.vx, g0[1]]; up = any && f ? 0.05 : 0; }
      sp(o, 'x', g0[0], on ? 42 : 20, dt); sp(o, 'y', g0[1], on ? 42 : 20, dt); sp(o, 'u', up, 26, dt); sp(o, 'p', on, on ? 40 : 14, dt); prs = Math.max(prs, o.p);
      P[f] = solve(f, o.x, o.y, o.u - 0.07 * o.p * (f ? 1 : 0.4)); pr[f] = Math.max(0, Math.min(1, o.p));
      if (t) { var rr = reach(f, P[f].c, P[f].up), wt = wT(t); mx += wt * (g0[0] - J0[f][0][0] - Math.sin(P[f].yaw) * rr); my += wt * (g0[1] - J0[f][0][1] - Math.cos(P[f].yaw) * rr); mn += wt; } }
    if (dt > 0) { var kI = Math.min(1, dt * 9); if (mn) { S.mx = Math.max(-0.8, Math.min(0.8, (S.mx || 0) + mx / mn * kI)); S.my = Math.max(-0.7, Math.min(0.7, (S.my || 0) + my / mn * kI)); } else { S.mx = (S.mx || 0) * (1 - kI * 0.5); S.my = (S.my || 0) * (1 - kI * 0.5); } }
    /* freie Finger weichen gedrueckten aus */
    for (f = 1; f < 4; f++) { var lack = 0.155 - (P[f + 1].yaw - P[f].yaw); if (lack > 0) { var a = i.tg[f] ? 0 : 1, b = i.tg[f + 1] ? 0 : 1; if (!a && !b) a = b = 0.5; P[f].yaw -= lack * a / (a + b); P[f + 1].yaw += lack * b / (a + b); } }
    var lf = 0; for (f = 0; f < 5; f++) if (i.tg[f] && !i.tg[f].on) lf = Math.max(lf, 1 - Math.abs(i.tg[f].in - 0.07) / 0.12); sp(S, 'dip', prs, 24, dt); sp(S, 'lft', Math.max(0, lf), 24, dt);   /* Ausholen kurz vor dem Ton, Einsinken beim Anschlag */
    return { P: P, pr: pr, x: S.x, y: S.y + i.kw * (0.2 * S.dip - 0.12 * S.lft), k: u, rot: rt, tilt: HP.tilt - 0.05 * S.dip, roll: Math.max(-0.14, Math.min(0.14, S.vx * 0.014)), mir: sd < 0 };
  }
  /* beide Haende in eine Flaeche rechnen und einsetzen (ein Bild vom Grafikchip je Bildschirmbild) */
  function paint(cx, L, dpr) {
    if (!L.length) return; var mw = 0, mh = 0, B = L.map(function (h) { var w = Math.ceil(h.k * 4.1 * dpr / 16) * 16, e = Math.ceil(h.k * 4.2 * dpr / 16) * 16; mw = Math.max(mw, w); mh = Math.max(mh, e); return h; });
    size(mw * L.length, mh);
    B.forEach(function (h, i) { h.w = mw; h.h = mh; h.at = i ? mw * i : 1e-9; var ox = h.x, oy = h.y; h.ox = mw * 0.5; h.oy = mh * 0.47; h.k *= dpr; var T = render(h); h.tips = T.map(function (t) { return [ox + (t[0] - h.ox) / dpr, oy + (t[1] - h.oy) / dpr]; }); h.bx = ox - h.ox / dpr; h.by = oy - h.oy / dpr; });
    B.forEach(function (h, i) { cx.drawImage(cv, mw * i, 0, mw, mh, h.bx, h.by, mw / dpr, mh / dpr); });
  }
  root.KTToon = { start: start, ready: function () { return Q.st === 2 && !!g; }, Q: Q, K: K, J0: J0, YAW0: YAW0, solve: solve, reach: reach, render: render, hand: hand, paint: paint, HP: HP, canvas: function () { return cv; }, DEF: DEF };
})(typeof window !== 'undefined' ? window : globalThis);
