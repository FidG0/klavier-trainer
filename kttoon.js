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
  var K = { len: [1.05, 1.12, 1.10, 1.12, 1.18], slim: -0.010, tilt: 0.30, ol: 1.15, troll: 0.55 };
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
  function pits(f, c, up) { if (f === 0) return [0.30 - up * 0.55, 0.28 + c * 0.55 - up * 0.3, 0.30 + c * 1.0 - up * 0.15]; return [0.02 + c * 0.55 - up, 0.16 + c * 1.35 - up * 0.22, 0.26 + c * 1.95 - up * 0.08]; }
  function reach(f, c, up) { var S = SEG[f]; return f === 0 ? S[0].L * Math.cos(0.30 - up * 0.55) + S[1].L * Math.cos(0.28 + c * 0.55 - up * 0.3) + S[2].L * Math.cos(0.30 + c - up * 0.15) :
    S[0].L * Math.cos(0.02 + c * 0.55 - up) + S[1].L * Math.cos(0.16 + c * 1.35 - up * 0.22) + S[2].L * Math.cos(0.26 + c * 1.95 - up * 0.08); }   /* dieselben Winkel wie pits, ohne Zwischenspeicher: laeuft beim Planen hunderttausendfach */
  function reachD(f, c, up) { var S = SEG[f]; return f === 0 ? -0.55 * S[1].L * Math.sin(0.28 + c * 0.55 - up * 0.3) - S[2].L * Math.sin(0.30 + c - up * 0.15) :
    -0.55 * S[0].L * Math.sin(0.02 + c * 0.55 - up) - 1.35 * S[1].L * Math.sin(0.16 + c * 1.35 - up * 0.22) - 1.95 * S[2].L * Math.sin(0.26 + c * 1.95 - up * 0.08); }
  var YAW0 = [-0.68, -0.11, 0.0, 0.09, 0.22], YMIN = [-1.35, -0.62, -0.38, -0.12, 0.02], YMAX = [-0.12, 0.30, 0.34, 0.50, 0.85];
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  /* Ziel (x, y in Handkoordinaten, y in Fingerrichtung) -> Fingerstellung {yaw, c, up} */
  function solve(f, x, y, up) { var dx = x - J0[f][0][0], dy = y - J0[f][0][1]; return solveR(f, Math.atan2(dx, dy), Math.sqrt(dx * dx + dy * dy), up || 0); }
  /* dasselbe aus Richtung und Laenge. Kruemmung zur Laenge mit Newton, zur Sicherheit immer zwischen lo und hi */
  function solveR(f, yaw, R, up) {
    var c = 0.4, lo = 0, hi = 1;
    for (var i = 0; i < 16; i++) {
      var v = reach(f, c, up) - R, dv = reachD(f, c, up), m; if (v > 0) lo = c; else hi = c;
      m = dv < -0.02 ? c - v / dv : (lo + hi) / 2; if (!(m > lo && m < hi)) m = m <= 0 && lo === 0 ? 0 : m >= 1 && hi === 1 ? 1 : (lo + hi) / 2;
      if (Math.abs(m - c) < 1e-5) { c = m; break; } c = m;
    }
    return { yaw: cl(yaw, YMIN[f], YMAX[f]), c: c, up: up, miss: R - reach(f, c, up) };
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
  var VS = 'attribute vec3 p;attribute vec3 n;attribute vec3 q;attribute vec4 b;attribute vec4 w;uniform vec4 B[48];uniform mat3 V;uniform vec4 S;uniform vec2 T;uniform float O,M,Z;uniform float E[5],HZ[5];uniform vec3 D;uniform float HA;varying float ve;varying float vf;varying vec3 vn;varying vec3 vq;varying vec3 vp;varying float vh;' +
    'void main(){vec3 r=vec3(0.),m=vec3(0.);float pb=0.;vec4 P=vec4(p,1.);for(int i=0;i<4;i++){float k=i==0?b.x:i==1?b.y:i==2?b.z:b.w;float g=i==0?w.x:i==1?w.y:i==2?w.z:w.w;int a=int(k+.5)*3;if(a==0)pb+=g;vec4 x=B[a],y=B[a+1],z=B[a+2];r+=g*vec3(dot(x,P),dot(y,P),dot(z,P));m+=g*vec3(dot(x.xyz,n),dot(y.xyz,n),dot(z.xyz,n));}' +
    'm=normalize(m);float fg=step(.5,b.x);r-=m*(Z-.028*step(b.x,3.5)+.022*smoothstep(1.3,2.9,q.x)*step(3.5,b.x))*fg;r.x+=(r.x-.06)*pb*(.17*smoothstep(-.15,-.95,r.y)+.95*max(0.,-r.y-.78));vp=r;vec3 rl=r;r=V*r;vh=mix(rl.y,r.y*1.05,.7);m=V*m;vec2 e=r.xy*S.xy+S.zw;vec2 mm=normalize(m.xy+1e-5);e+=mm*O*T*smoothstep(-.2,.35,length(m.xy));e.x*=M;vn=m;vq=q;float fi=floor((b.x-.5)/3.);vf=fi;ve=0.;float pl=HA;for(int i=0;i<5;i++)if(b.x>.5&&abs(fi-float(i))<.5){ve=E[i];pl=mix(HA,HZ[i],clamp((q.x-.15)*.6,0.,1.));}if(D.z>0.){float hh=max(0.,r.z-pl)+.05;e.x+=D.x*hh/M*S.x;e.y+=D.y*hh*S.y;}gl_Position=vec4(e,D.z>0.?.99:-r.z*.18+(O>0.?.012:0.),1.);}';
  var FS = '#extension GL_OES_standard_derivatives:enable\nprecision highp float;varying vec3 vn;varying vec3 vq;varying vec3 vp;varying float vh;varying float ve;varying float vf;uniform float O;uniform vec3 D;uniform vec3 C0,C1,C2,CL,CR,NC;uniform vec3 L;uniform vec4 G;uniform vec2 F;uniform float R;uniform vec3 X;uniform float W;uniform vec2 KN[4];' +
    'vec3 CI=vec3(.52,.33,.29);float ln(float d,float w){float a=fwidth(d);return 1.-smoothstep(w,w+a*1.3,abs(d));}' +
    'void main(){float a=smoothstep(F.x,F.y,vh);if(a<.004)discard;if(D.z>0.){gl_FragColor=vec4(0.02,0.,0.05,1.)*(D.z*a);gl_FragColor.a=D.z*a;return;}if(O>0.){gl_FragColor=vec4(CL*a,a);return;}' +
    'vec3 n=normalize(vn);float d=dot(n,L);float fd=fwidth(d)+.034;float s1=smoothstep(X.x-fd,X.x+fd,d),s2=smoothstep(X.y-fd,X.y+fd,d);vec3 c=mix(C2,C1,s2);c=mix(c,C0,s1);' +
    'float u=vq.x,x=vq.y,t=vq.z;if(t>-.1){float ar=1.-x*x;' +
    'float k1=ln(u-1.+.06*ar,.006)*smoothstep(.8,.35,abs(x)),k2=ln(u-1.12-.05*ar,.010)*smoothstep(.55,.2,abs(x)),k3=ln(u-2.+.06*ar,.006)*smoothstep(.75,.3,abs(x));c=mix(c,CI,.42*max(k1*smoothstep(.45,.15,abs(x+.12)),k3*.25));' +
    /* Nagel: helle Platte mit feiner Kante */
    'vec2 nq=vec2(x/.62,(u-2.80)/.27);float nd=pow(pow(abs(nq.x),2.6)+pow(abs(nq.y),2.6),.385);float na=fwidth(nd);if(t>.15){c=mix(c,NC,(1.-smoothstep(1.-na,1.,nd))*mix(.22,.7,step(vf,.5)));c=mix(c,CL,mix(.30,.5,step(vf,.5))*(1.-smoothstep(.0,na*1.4,abs(nd-1.)))*smoothstep(1.4,-.2,nq.y));}' +
    /* Stil B: kurze Tuschestriche auf den Knoecheln des Handrueckens, dazu ein weicher Halbschatten */
    '}for(int i=0;i<4;i++){vec2 o=vp.xy-KN[i];float l=smoothstep(.125,.03,abs(o.x+.02));if(vn.z>.2){float yy=o.y-.30+o.x*o.x*2.2-o.x*.22;c=mix(c,CI,.75*l*(1.-smoothstep(.008*l,.008*l+fwidth(yy)*1.2,abs(yy)))*step(.01,l));}}float rl=smoothstep(.42,.75,1.-n.z)*smoothstep(-.1,.5,dot(n.xy,L.xy));c=mix(c,CR,rl*R);float gl=ve*G.a*smoothstep(1.2,2.7,vq.x);c=mix(c,min(vec3(1.),G.rgb*.55+.55),gl*.42);c=mix(c,c*(.72+.5*G.rgb),W);gl_FragColor=vec4(c*a,a);}';
  var g = null, cv = null, pr = null, U = {}, nI = 0, Q = { st: 0 }, BM = new Float32Array(192);
  function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error('KTToon ' + g.getShaderInfoLog(o)); return o; }
  function init(buf) {
    cv = document.createElement('canvas'); cv.width = cv.height = 512; g = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, depth: true, preserveDrawingBuffer: false });
    if (!g) throw new Error('KTToon ohne WebGL'); g.getExtension('OES_standard_derivatives');
    pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error('KTToon Link ' + g.getProgramInfoLog(pr)); g.useProgram(pr);
    ['B', 'V', 'S', 'T', 'O', 'M', 'Z', 'C0', 'C1', 'C2', 'CL', 'CR', 'NC', 'L', 'G', 'F', 'R', 'X', 'W', 'E', 'D', 'KN', 'HZ', 'HA'].forEach(function (k) { U[k] = g.getUniformLocation(pr, k); });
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
  var DEF = { c0: [248, 223, 190], c1: [216, 177, 163], c2: [186, 143, 136], cl: [74, 48, 46], cr: [255, 248, 236], nc: [255, 226, 210] };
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
    var l = o.light || [-0.36, -0.46, 0.81], gc = o.gcol || [255, 255, 255]; g.uniform3f(U.L, mr * l[0], l[1], l[2]); g.uniform4f(U.G, gc[0] / 255, gc[1] / 255, gc[2] / 255, o.glow || 0); g.uniform1f(U.W, o.wash || 0);
    g.uniform1fv(U.E, o.pr || [0, 0, 0, 0, 0]); var hz = tips.map(function (t, f) { return mv(V, t)[2] - Math.max(0, o.P[f].up) * RHI[f] * 0.95; }); g.uniform1fv(U.HZ, hz); g.uniform1f(U.HA, (hz[1] + hz[2] + hz[3] + hz[4]) / 4);
    g.uniform2f(U.F, o.f0 == null ? -1.46 : o.f0, o.f1 == null ? -0.90 : o.f1); g.uniform1f(U.R, o.rim == null ? 0.5 : o.rim); g.uniform3f(U.X, 0.60, 0.20, 0); var kn = []; for (var f = 1; f < 5; f++) kn.push(J0[f][0][0], J0[f][0][1] - 0.02); g.uniform2fv(U.KN, kn);
    g.frontFace(o.mir ? g.CW : g.CCW); g.uniform3f(U.D, 0, 0, 0);
    g.cullFace(g.BACK); g.uniform1f(U.O, 0); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
    g.cullFace(g.FRONT); g.uniform1f(U.O, o.ol == null ? K.ol : o.ol); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
    if (o.sh) { g.enable(g.BLEND); g.blendFunc(g.ONE_MINUS_DST_ALPHA, g.ONE); g.cullFace(g.BACK); g.uniform1f(U.O, 0); g.uniform3f(U.D, o.sh[0], o.sh[1], o.sh[2]); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0); g.disable(g.BLEND); }
    return tips.map(function (t) { var q = mv(V, t); return [o.ox + mr * q[0] * o.k, o.oy - q[1] * o.k]; });
  }
  /* ---- Handfuehrung (22.12.): alle Noten sind vorher bekannt, darum wird die Bewegung als Bahn geplant statt mit Federn hinterhergezogen.
     Eine Beruehrung = Finger f auf Taste u von s bis e. Die Hand folgt einer glatten Bahn (kleinste Kruemmung) durch die Anschlaege, sie faehrt also rechtzeitig los.
     Ein gedrueckter Finger steht fest auf seiner Taste, dazwischen hebt er ab, zieht zurueck und schlaegt zu. Alles haengt nur von der Zeit ab: Springen und Wiederholen ergeben dasselbe Bild. */
  var HP = { u: 3.2, c0: [0.26, 0.47, 0.43, 0.47, 0.50], rot: 0.14, arm: 0.42, tilt: 0.30, lift: 0.36, back: 0.12, vor: 0.46, ab: 0.11, mit: 0.40, druck: 0.10, dip: 0.20, nick: 0.05, roll: 0.09, weich: 0.010, trav: 0.032, cap: 8, hold: 0.60, out: 3, los: 0.5, lam: 1000, lamY: 30000, hz: 60 };
  function restTip(f, c) { var r = reach(f, c, 0), y = YAW0[f]; return [J0[f][0][0] + Math.sin(y) * r, J0[f][0][1] + Math.cos(y) * r]; }
  var SPAN = [[0, 4.6, 6, 7.2, 8.4], [0, 0, 2.6, 4, 5.4], [0, 0, 0, 2.6, 4], [0, 0, 0, 0, 2.8]];   /* groesster Abstand zweier Finger in weissen Tasten */
  var CT, ST; function setTilt(v) { CT = Math.cos(v); ST = Math.sin(v); } setTilt(HP.tilt);
  /* echte Kuppe eines Fingers, so wie sie im Bild landet (vor der Drehung): [x, y / CT] */
  function tipAt(f, q, ro) { var p = pits(f, q.c, q.up), a = J0[f][0], x = a[0], y = a[1], z = a[2]; for (var s = 0; s < 3; s++) { var S = SEG[f][s], w = f === 0 ? q.yaw + [-0.18, 0.02, 0.22][s] * (1 - q.c * 0.3) : q.yaw + (S.yaw - SEG[f][0].yaw) * 0.5, h = S.L * Math.cos(p[s]); x += h * Math.sin(w); y += h * Math.cos(w); z -= S.L * Math.sin(p[s]); }
    var c = Math.cos(ro || 0), n = Math.sin(ro || 0), z2 = -n * x + c * z; return [c * x + n * z, (y * CT - z2 * ST) / CT]; }
  /* Zielpunkt so nachstellen, dass die sichtbare Kuppe genau auf q liegt; gibt den Punkt fuer solve und den Rest zurueck, der nicht zu erreichen ist */
  /* gerechnet wird mit Richtung und Laenge, beides auf das Moegliche begrenzt: so kippt kein Finger um, wenn die Taste noch weit weg liegt */
  var RLO = [0, 1, 2, 3, 4].map(function (f) { return reach(f, 1, 0); }), RHI = [0, 1, 2, 3, 4].map(function (f) { return reach(f, 0, 0); });
  function pol(f, x, y) { x -= J0[f][0][0]; y = Math.max(y - J0[f][0][1], f ? 0.35 : 0.12); return [cl(Math.atan2(x, y), YMIN[f], YMAX[f]), cl(Math.sqrt(x * x + y * y), RLO[f], RHI[f])]; }
  function solveP(f, p, up) { return solveR(f, p[0], p[1], up); }
  function pin(f, q, up, ro) { var x = 0, y = 0, ex = 0, ey = 0, ox = 9, oy = 9, st = 0, p; for (var k = 0; k < 10; k++) { p = pol(f, q[0] + x, q[1] + y); var t = tipAt(f, solveP(f, p, up), ro); ex = q[0] - t[0]; ey = q[1] - t[1]; if (k === 9 || Math.abs(ex) + Math.abs(ey) < 0.0006 || Math.abs(ex - ox) + Math.abs(ey - oy) < 0.0002 && ++st > 1) break; ox = ex; oy = ey; x = cl(x + 0.9 * ex, -0.35, 0.35); y = cl(y + 0.9 * ey, -0.35, 0.35); } return [p[0], p[1], ex, ey]; }
  var RT0 = [0, 1, 2, 3, 4].map(function (f) { var q = restTip(f, f === 0 ? 0.16 : 0.38); return tipAt(f, solve(f, q[0], q[1], 0), 0); });
  function ss(x) { x = cl(x, 0, 1); return x * x * x * (x * (6 * x - 15) + 10); }
  /* kleinste Quadrate mit Kruemmungsstrafe: (W + lam D2'D2) x = W a, fuenf Diagonalen, direkt geloest. B = mehrere rechte Seiten (schon mit w malgenommen) */
  function smooth(w, B, lam) {
    var n = w.length, d = new Float64Array(n), e = new Float64Array(n), f = new Float64Array(n), k, X = B;
    for (k = 0; k < n; k++) { var a0 = w[k] + 1e-7 + lam * ((k < n - 2 ? 1 : 0) + (k > 0 && k < n - 1 ? 4 : 0) + (k > 1 ? 1 : 0)), a1 = k < n - 1 ? -2 * lam * ((k < n - 2 ? 1 : 0) + (k > 0 ? 1 : 0)) : 0, a2 = k < n - 2 ? lam : 0;
      if (k > 0) { a0 -= e[k - 1] * e[k - 1] * d[k - 1]; a1 -= f[k - 1] * e[k - 1] * d[k - 1]; } if (k > 1) a0 -= f[k - 2] * f[k - 2] * d[k - 2]; d[k] = a0; e[k] = a1 / a0; f[k] = a2 / a0; }
    X.forEach(function (x) { for (k = 0; k < n; k++) x[k] -= (k > 0 ? e[k - 1] * x[k - 1] : 0) + (k > 1 ? f[k - 2] * x[k - 2] : 0); for (k = 0; k < n; k++) x[k] /= d[k]; for (k = n - 2; k >= 0; k--) x[k] -= e[k] * x[k + 1] + (k < n - 2 ? f[k] * x[k + 2] : 0); });
    return X;
  }
  /* N: Noten einer Hand [{ s, e, u Ort in weissen Tasten, bl, f Finger 0..4 }], sd 1 rechts -1 links, mid Koerpermitte, hr Tastenlaenge geteilt durch Tastenbreite */
  function plan(N, sd, mid, hr) { var G = planG(N, sd, mid, hr), q; do q = G.next(); while (!q.done); return q.value; }
  /* dasselbe in Haeppchen von wenigen Millisekunden (yield), damit lange Stuecke beim Oeffnen nicht haengen */
  function* planG(N, sd, mid, hr) {
    var C = [], F = [[], [], [], [], []], i, j, f, k, u = HP.u; setTilt(HP.tilt);
    /* Anschlagpunkte im natuerlichen Bogen der Hand: Daumen vorn, Mittelfinger am tiefsten in den Tasten. So muss die Hand zwischen den Fingern nicht vor und zurueck */
    var ry = RT0.map(function (q) { return q[1] * CT * u / hr; }), YWH = ry.map(function (v) { return cl(0.45 + ry[2] - v, 0.45, 0.82); }), YBL = ry.map(function (v) { return cl(0.31 + (ry[2] - v) * 0.5, 0.31, 0.52); });
    N.slice().sort(function (a, b) { return a.s - b.s; }).forEach(function (n) {
      var c = { s: n.s, e: Math.max(n.e, n.s + 0.06), u: n.u, bl: n.bl, f: n.f, y: n.bl ? YBL[n.f] : YWH[n.f], o: n.o };
      for (i = C.length - 1; i >= 0 && i > C.length - 14; i--) { var o = C[i]; if (o.e <= c.s) continue;
        if (o.f === c.f) { if (c.s - o.s < 0.03) { c = null; break; } o.e = Math.max(o.s + 0.04, Math.min(o.e, c.s - Math.min(0.09, (c.s - o.s) * 0.45))); continue; }
        var lo = Math.min(o.f, c.f), hi = Math.max(o.f, c.f), far = Math.abs(o.u - c.u) > SPAN[lo][hi], cross = lo > 0 && (o.u - c.u) * (o.f - c.f) * sd < 0;
        /* unspielbar weit oder ueberkreuzt: der aeltere Finger laesst los wie mit Pedal */
        if (far || cross) { if (c.s - o.s < 0.03) { c = null; break; } o.e = Math.max(o.s + 0.05, c.s - 0.03); } }
      if (c) C.push(c); else if (n.o) n.o._los = n.s + 0.1; });
    if (!C.length) return null;
    /* Weg der ganzen Hand zwischen zwei Toenen: ist er weit, wird frueher losgelassen, damit die Hand gleitet statt zu reissen */
    function an(c) { return c.u - sd * u * RT0[c.f][0]; }
    for (i = 0; i < C.length; i++) for (j = i - 1; j >= 0 && j > i - 10; j--) { var o = C[j], c = C[i], D = Math.abs(an(o) - an(c)) - 1.0; if (D <= 0 || c.s - o.s < 0.03 || o.f !== c.f && Math.abs(o.u - c.u) <= SPAN[Math.min(o.f, c.f)][Math.max(o.f, c.f)] && (o.u - c.u) * (o.f - c.f) * sd > 0) continue; var ne = 0.05 + D * HP.trav; if (c.s - o.e < ne) o.e = Math.max(o.s + Math.min(0.11, (c.s - o.s) * 0.5), c.s - ne); }
    C.forEach(function (c) { F[c.f].push(c); });
    /* kurz vor dem naechsten Ton desselben Fingers rechtzeitig weg, damit der Weg zu schaffen ist */
    F.forEach(function (L) { for (i = 0; i < L.length - 1; i++) { var a = L[i], b = L[i + 1], need = Math.min(0.17, 0.06 + 0.022 * Math.abs(a.u - b.u)); if (b.s - a.e < need) a.e = Math.max(a.s + Math.min(0.09, (b.s - a.s) * 0.5), b.s - need); } });
    var h = 1 / HP.hz, t0 = C[0].s - 2, t1 = 0; C.forEach(function (c) { t1 = Math.max(t1, c.e); }); t1 += 2; var n = Math.ceil((t1 - t0) / h) + 1;
    function K(t) { return cl(Math.round((t - t0) / h), 0, n - 1); }
    /* Drehung: Unterarm kommt aus der Koerpermitte, dazu dreht das Handgelenk zum spielenden Finger */
    var w = new Float64Array(n), r = new Float64Array(n);
    C.forEach(function (c) { var a = K(c.s - 0.03), b = K(c.e), v = -HP.rot + sd * HP.arm * cl((c.u - sd * u * RT0[c.f][0] - mid) / 13, -1, 1) + (c.f - 2) * 0.06; for (k = a; k <= b; k++) { var g = k * h + t0 - c.s < 0.2 ? 1 : 0.3; w[k] += g; r[k] += g * v; } });
    /* vor dem ersten und nach dem letzten Ton: Hand wartet ruhig ueber ihrer Stelle, statt die Bahn geradeaus zu verlaengern */
    var kA = K(C[0].s - 0.05), kZ = 0; C.forEach(function (c) { kZ = Math.max(kZ, K(c.e)); });
    function rand(W, A, f0, off) { var q0 = kA, q1 = kZ; while (q0 < n - 1 && !(W[q0] > 0)) q0++; while (q1 > 0 && !(W[q1] > 0)) q1--; var v0 = A[q0] / W[q0], v1 = A[q1] / W[q1]; for (k = 0; k < n; k++) { if (k < q0 - 24) A[k] = f0 * (v0 + off); else if (k > q1 + 24) A[k] = f0 * (v1 + off); } return [q0 - 24, q1 + 24]; }
    function randW(W, q, f0) { for (k = 0; k < n; k++) if (k < q[0] || k > q[1]) W[k] = f0; }
    randW(w, rand(w, r, 0.05, 0), 0.05);
    var rot = smooth(w, [r], 60000)[0], ax, ay, ao, W, res = C.map(function () { return [0, 0, 1]; });
    function hol(c, ci) { var mxx = 0, myy = 0, m = 0; [c.s, Math.min(c.e, c.s + 0.1), (c.s + c.e) / 2, c.e].forEach(function (t) { k = K(t); var cr = Math.cos(rot[k]), sr = Math.sin(rot[k]), A = (c.u - ax[k]) * sd / u, b = (ao[k] + (ay[k] - c.y) * hr) / u, q = pin(c.f, [A * cr - b * sr, (A * sr + b * cr) / CT], 0, 0), ex = q[2], ey = q[3] * CT; mxx += sd * u * (ex * cr + ey * sr); myy += -u * (-ex * sr + ey * cr); m++; });
        res[ci][2] = Math.min(HP.cap, res[ci][2] * (1 + 3 * Math.min(1, Math.hypot(mxx, myy) / m))); res[ci][0] = cl(res[ci][0] + mxx / m * 1.2, -3, 3); res[ci][1] = cl(res[ci][1] + myy / m * 0.4, -0.4, 0.4); }
    function drop(c) {   /* lange gehaltene Toene, die von der Bahn aus nicht mehr zu greifen sind, laesst der Finger los (Pedal), statt sich zu verrenken */
      for (var t = Math.max(c.s + 0.12, 0); t < c.e; t += 0.05) { k = K(t); var cr = Math.cos(rot[k]), sr = Math.sin(rot[k]), A = (c.u - ax[k]) * sd / u, b = (ao[k] + (ay[k] - c.y) * hr) / u, q = pin(c.f, [A * cr - b * sr, (A * sr + b * cr) / CT], 0, 0); if (Math.hypot(q[2], q[3]) * u > HP.los) { c.e = Math.max(c.s + 0.08, t - 0.04); break; } } }
    for (var it = 0; it < 7; it++) {
      W = new Float64Array(n); ax = new Float64Array(n); ay = new Float64Array(n); ao = new Float64Array(n);
      C.forEach(function (c, ci) { var a = K(c.s - 0.04), b = K(c.e), q = RT0[c.f], z = res[ci];
        for (k = a; k <= b; k++) { var cr = Math.cos(rot[k]), sr = Math.sin(rot[k]), dt = k * h + t0 - c.s, g = dt < 0.12 ? 1 : HP.hold + (1 - HP.hold) * Math.exp(-(dt - 0.12) / 0.10); g *= z[2] * (c.f === 0 || c.f === 4 ? HP.out : 1);   /* Daumen und kleiner Finger fuehren die Hand, die mittleren gleichen mit dem Winkel aus */
          W[k] += g; ax[k] += g * (c.u - sd * u * (q[0] * cr + q[1] * CT * sr) + z[0]); ay[k] += g * c.y; ao[k] += g * (u * (-q[0] * sr + q[1] * CT * cr) + z[1]); } });
      /* lange Pausen: Hand bleibt liegen und faehrt erst rechtzeitig los */
      var last = -1; for (k = 0; k < n; k++) if (W[k] > 0) { if (last >= 0 && k - last > 60) { var m0 = ax[last] / W[last], m1 = ay[last] / W[last], m2 = ao[last] / W[last]; for (j = last + 12; j < k - 42; j++) { W[j] = 0.004; ax[j] = 0.004 * m0; ay[j] = 0.004 * m1; ao[j] = 0.004 * (m2 + 0.25); } } last = k; }
      rand(W, ax, 0.02, 0); rand(W, ay, 0.02, 0); randW(W, rand(W, ao, 0.02, 0.30), 0.02);
      yield; var Wy = W.slice(); smooth(W, [ax], HP.lam); yield; smooth(Wy, [ay, ao], HP.lamY); yield; setTilt(HP.tilt);   /* zwischen den Haeppchen zeichnet pose() und stellt die Neigung um */
      /* Tiefe auf der Taste: die Hand bleibt ruhig, der Finger trifft dort, wo er von ihr aus natuerlich hinkommt (weiss vorn bis knapp zwischen die schwarzen, schwarz auf der Kuppe) */
      if (it < 5) C.forEach(function (c) { k = K(c.s + 0.03); var q = RT0[c.f], y = (ay[k] * hr + ao[k] - u * (-q[0] * Math.sin(rot[k]) + q[1] * CT * Math.cos(rot[k]))) / hr; c.y += (cl(y, c.bl ? 0.36 : c.f ? 0.60 : 0.72, c.bl ? 0.58 : 0.94) - c.y) * 0.6; });
      if (it === 6) break; if (it === 3) for (i = 0; i < C.length; i++) { drop(C[i]); if (i % 15 === 14) { yield; setTilt(HP.tilt); } }
      /* was ein Finger von dieser Bahn aus nicht erreicht, holt die Hand in der naechsten Runde nach */
      for (i = 0; i < C.length; i++) { hol(C[i], i); if (i % 15 === 14) { yield; setTilt(HP.tilt); } }
      yield; setTilt(HP.tilt);
    }
    for (i = 0; i < C.length; i++) { drop(C[i]); if (i % 15 === 14) { yield; setTilt(HP.tilt); } }
    /* Einsinken und Ausholen der ganzen Hand, Spannung der freien Finger */
    var dip = new Float32Array(n), ten = new Float32Array(n), rol = new Float32Array(n), rw = new Float32Array(n);
    C.forEach(function (c) { var a = K(c.s - 0.22), b = K(c.s + 0.45); for (k = a; k <= b; k++) { var t = k * h + t0 - c.s, v = t < -0.05 ? -0.55 * Math.sin(Math.PI * ss((t + 0.22) / 0.17) * 0.5) : t < 0.05 ? -0.55 + 1.55 * ss((t + 0.05) / 0.1) : 1 - ss((t - 0.05) / 0.4); if (Math.abs(v) > Math.abs(dip[k]) || v > 0 && dip[k] < 0 && t > -0.02) dip[k] = v; } for (k = K(c.s - 0.15); k <= K(c.e); k++) ten[k] = 1; for (k = K(c.s - 0.06); k <= K(Math.min(c.e, c.s + 0.5)); k++) { rol[k] += (c.f - 2) / 2; rw[k]++; } });
    for (k = 0; k < n; k++) if (rw[k]) rol[k] /= rw[k];
    [[dip, 2, 2], [ten, 9, 3], [rol, 4, 3]].forEach(function (q) { for (var z = 0; z < q[2]; z++) { var s = 0, A = q[0], o = new Float32Array(A), m = 2 * q[1] + 1; for (k = -q[1]; k < n; k++) { s += k + q[1] < n ? o[k + q[1]] : 0; s -= k - q[1] - 1 >= 0 ? o[k - q[1] - 1] : 0; if (k >= 0) A[k] = s / m; } } });
    C.forEach(function (c) { if (c.o) c.o._los = c.e; });   /* wann der Finger wirklich loslaesst, fuer das Tastenlicht */
    return { hr: hr, t0: t0, n: n, h: h, X: ax, Y: ay, O: ao, R: rot, dip: dip, ten: ten, rol: rol, F: F, sd: sd };
  }
  function lin(P, A, t) { var x = cl((t - P.t0) / P.h, 0, P.n - 1.001), k = x | 0; return A[k] + (A[k + 1] - A[k]) * (x - k); }
  function find(L, t) { var a = 0, b = L.length; while (a < b) { var m = (a + b) >> 1; if (L[m].s <= t) a = m + 1; else b = m; } return a - 1; }   /* letzte Beruehrung mit Beginn vor t */
  function env(L, t) { var j = find(L, t), v = 0, c = L[j]; if (c) v = 1 - ss((t - c.e) / 0.12); c = L[j + 1]; if (c) v = Math.max(v, ss((t - c.s + 0.05) / 0.055)); return v; }
  /* Heben vor dem Anschlag: ruhig hoch, oben kurz schweben, beschleunigt nach unten. z 0..1 */
  function swing(z, pk) { return z <= 0 || z >= 1 ? 0 : z < pk ? ss(z / pk) : 1 - Math.pow((z - pk) / (1 - pk), 2.2); }
  /* Stellung zu einer Zeit. Masse aus Messungen an Pianisten: Kuppe hebt sich etwa eine Tastenbreite (22 bis 26 mm), hoechster Punkt etwa einen Ton vor dem Anschlag,
     bewegt wird fast nur das Grundgelenk, Nachbarfinger gehen mit, freie Finger liegen auf den Tasten (PMC3121738, PMC3536780) */
  function pose(P, i, t) {
    var sd = P.sd, u = i.kw * HP.u, rt = lin(P, P.R, t) + 0.010 * Math.sin(t * 1.15 + 2 * sd), cr = Math.cos(rt), sr = Math.sin(rt), dip = lin(P, P.dip, t), ten = lin(P, P.ten, t), f, idle = 1 - ten;
    var X = lin(P, P.X, t), vx = (lin(P, P.X, t + 0.05) - lin(P, P.X, t - 0.05)) / 0.10 * sd;
    var x = i.SX(X), y = i.kt + i.kh * lin(P, P.Y, t) + i.kw * (lin(P, P.O, t) + HP.dip * dip + (0.035 + 0.035 * idle) * Math.sin(t * 1.9 + sd)), tl = HP.tilt - HP.nick * dip;
    var rl = cl(vx * 0.010, -0.12, 0.12) + HP.roll * lin(P, P.rol, t); setTilt(tl);
    function toLocal(a, b) { a = (a - x) * sd / u; b = -(b - y) / u; return [a * cr - b * sr, (a * sr + b * cr) / CT]; }
    var LF = [], O = [], pr = [], fr = [], E = [], TA = [];
    for (f = 0; f < 5; f++) {   /* 1. was jeder Finger selbst tut: E gedrueckt 0..1, LF Heben 0..1 */
      var L = P.F[f], j = find(L, t), c = L[j], d = L[j + 1], gap = c && d ? d.s - c.e : 9, l = 0;
      E[f] = env(L, t); TA[f] = [c, d, gap];
      if (d) { var Tl = Math.min(HP.vor, Math.max(0.06, gap)), dn = Math.min(HP.ab, Tl * 0.55); l = Math.min(1, 0.30 + 0.70 * Tl / HP.vor) * swing((t - d.s + Tl) / Tl, 1 - dn / Tl); }
      if (c && t > c.e) { var zz = (t - c.e) / Math.min(0.45, Math.max(0.10, gap)); if (zz < 1) l = Math.max(l, 0.30 * Math.pow(Math.sin(Math.PI * Math.pow(zz, 0.7)), 2)); }
      LF[f] = l;
    }
    for (f = 0; f < 5; f++) {
      var c = TA[f][0], d = TA[f][1], gap = TA[f][2], n1 = f > 1 ? f - 1 : -1, n2 = f > 0 && f < 4 ? f + 1 : -1, nl = Math.max(n1 > 0 ? LF[n1] : 0, n2 > 0 ? LF[n2] : 0), ne = Math.max(n1 > 0 ? E[n1] : 0, n2 > 0 ? E[n2] : 0);
      var free = 1 - E[f], up = HP.lift * (f ? 1 : 0.8) * Math.max(LF[f], HP.mit * nl * free) + free * (f ? 0.05 * ten : 0.03 * ten) - 0.03 * ne * free, eb = HP.druck * E[f] * (f ? 1 : 0.5);
      /* freie Haltung: ruhiger Bogen, liegt ueber den Tasten */
      var g = restTip(f, HP.c0[f] + (f ? 0.03 * ten + 0.03 * ne : 0.04 * ten) + 0.014 * idle * Math.sin(t * 1.3 + f * 0.9)); g[0] -= cl(0.008 * vx, -0.10, 0.10);
      var gp = pol(f, g[0], g[1]), px = gp[0], py = gp[1], q, a = 0, b = 0;
      if (c) a = 1 - ss((t - c.e) / Math.min(0.42, Math.max(0.07, gap * 0.8)));
      if (d) { var Tn = Math.min(0.42, Math.max(0.06, gap)); b = ss((t - d.s + Tn) / (Tn * 0.88)); }
      if (a > 0) { q = pin(f, toLocal(i.SX(c.u), i.kt + i.kh * c.y), -eb, rl); px += (q[0] - px) * a; py += (q[1] - py) * a; }
      if (b > 0) { q = pin(f, toLocal(i.SX(d.u), i.kt + i.kh * d.y), -eb, rl); px += (q[0] - px) * b; py += (q[1] - py) * b; }
      py -= LF[f] * HP.back * HP.lift * (1 - E[f]);
      O[f] = solveP(f, [cl(px, YMIN[f], YMAX[f]), Math.max(py, RLO[f])], up - eb); pr[f] = c && t < c.e + 0.12 ? E[f] : 0; if (d && t < d.s && (!c || t > c.e)) pr[f] = 0; fr[f] = 1.02 - Math.max(E[f], b * 0.8, a * 0.8);
    }
    /* freie Finger weichen gedrueckten aus */
    for (var z2 = 0; z2 < 2; z2++) for (f = 1; f < 4; f++) { var lack = 0.17 - (O[f + 1].yaw - O[f].yaw); if (lack > 0) { lack *= Math.min(1, 1.5 * Math.max(fr[f], fr[f + 1])); O[f].yaw -= lack * fr[f] / (fr[f] + fr[f + 1]); O[f + 1].yaw += lack * fr[f + 1] / (fr[f] + fr[f + 1]); } }
    /* Daumen und Zeigefinger behalten Luft; es weicht, wer gerade frei ist */
    var ld = 0.34 - (O[1].yaw - O[0].yaw); if (ld > 0) { ld *= Math.min(1, 1.5 * Math.max(fr[0], fr[1])); O[0].yaw -= ld * fr[0] / (fr[0] + fr[1]); O[1].yaw += ld * 0.6 * fr[1] / (fr[0] + fr[1]); }
    return { P: O, pr: pr, x: x, y: y, k: u, rot: rt, tilt: tl, roll: rl, mir: sd < 0 };
  }
  /* i: { t, kw Tastenbreite, kt Tastenoberkante, kh Tastenlaenge, SX(u) Bildschirm-x } -> Zeichenauftrag.
     Fuenf Stellungen rund um den Zeitpunkt gewichtet gemittelt: nimmt der Bewegung jede Kante, ohne nachzuhinken */
  var GW = [[-2, 0.09], [-1, 0.24], [1, 0.24], [2, 0.09]];
  function hand(P, i) {
    var o = pose(P, i, i.t), w0 = 0.34, q = o.P; if (!HP.weich) return o;
    var s = { x: o.x * w0, y: o.y * w0, rot: o.rot * w0, tilt: o.tilt * w0, roll: o.roll * w0 }; q.forEach(function (p) { p.yaw *= w0; p.c *= w0; p.up *= w0; });
    GW.forEach(function (g) { var m = pose(P, i, i.t + g[0] * HP.weich), w = g[1]; for (var k in s) s[k] += m[k] * w; m.P.forEach(function (p, f) { q[f].yaw += p.yaw * w; q[f].c += p.c * w; q[f].up += p.up * w; }); });
    for (var k in s) o[k] = s[k]; return o;
  }
  /* beide Haende in eine Flaeche rechnen und einsetzen (ein Bild vom Grafikchip je Bildschirmbild) */
  function paint(cx, L, dpr) {
    if (!L.length) return; var mw = 0, mh = 0, B = L.map(function (h) { var w = Math.ceil(h.k * 4.1 * dpr / 16) * 16, e = Math.ceil(h.k * 4.2 * dpr / 16) * 16; mw = Math.max(mw, w); mh = Math.max(mh, e); return h; });
    size(mw * L.length, mh);
    B.forEach(function (h, i) { h.w = mw; h.h = mh; h.at = i ? mw * i : 1e-9; var ox = h.x, oy = h.y; h.ox = mw * 0.5; h.oy = mh * 0.47; h.k *= dpr; var T = render(h); h.tips = T.map(function (t) { return [ox + (t[0] - h.ox) / dpr, oy + (t[1] - h.oy) / dpr]; }); h.bx = ox - h.ox / dpr; h.by = oy - h.oy / dpr; });
    B.forEach(function (h, i) { cx.drawImage(cv, mw * i, 0, mw, mh, h.bx, h.by, mw / dpr, mh / dpr); });
  }
  root.KTToon = { start: start, ready: function () { return Q.st === 2 && !!g; }, Q: Q, K: K, J0: J0, YAW0: YAW0, solve: solve, reach: reach, render: render, plan: plan, planG: planG, tipAt: tipAt, hand: hand, paint: paint, HP: HP, canvas: function () { return cv; }, DEF: DEF };
})(typeof window !== 'undefined' ? window : globalThis);
