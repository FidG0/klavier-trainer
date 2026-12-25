  /* ---- Zeichnen: Haut in zwei flachen Tönen, feine Linie außen und an den Falten ---- */
  var g = null, cv = null, pr = null, U = {}, nI = 0, Q = { st: 0 }, BM = new Float32Array(192);
  var LK = { dpr: 3, haut: [250, 228, 197], schatten: [206, 168, 163], tief: [190, 150, 148], linie: [84, 52, 56], nagel: [255, 232, 218], kante: 0.22, weich: 0.032, ol: 0.6, slim: 0.010, licht: [-0.46, -0.50, 0.73], amb: 0.05, lit: 0.28, sx: 0.21, sy: -0.20, sa: 0.24, y0: -1.70, y1: -1.14, falte: 0.8 };
  var VS = '#version 300 es\nin vec3 p;in vec3 n;in vec3 q;in vec4 b;in vec4 w;uniform vec4 B[48];uniform mat3 V;uniform vec4 S;uniform vec2 T;uniform float O,M,Z;uniform vec3 D;uniform float ZK;out vec3 vn,vq,vr;out float vh,vf;' +
    'void main(){vec3 r=vec3(0.),m=vec3(0.);float pb=0.,tb=0.;vec4 P=vec4(p,1.);P.x=.12+(P.x-.12)*(1.+mix(1.05*smoothstep(-.90,-1.36,P.y),.42*smoothstep(-.75,-1.50,P.y),smoothstep(-.1,.3,P.x)));for(int i=0;i<4;i++){float k=b[i],e=w[i];int a=int(k+.5)*3;if(a==0)pb+=e;else if(a<12)tb+=e;r+=e*vec3(dot(B[a],P),dot(B[a+1],P),dot(B[a+2],P));m+=e*vec3(dot(B[a].xyz,n),dot(B[a+1].xyz,n),dot(B[a+2].xyz,n));}' +
    'm=normalize(m);float fb=max(0.,1.-pb-tb);r-=m*(Z*(1.-pb)-tb*(.028+.040*smoothstep(1.7,.7,q.x))-(.004-.004*smoothstep(.8,2.7,q.x))*fb);r.x-=pb*.05*(r.x-.12)*smoothstep(-.1,-.6,r.y);vr=r;r=V*r;vh=r.y/.94;m=V*m;' +
    'vec2 e=r.xy;if(D.z>0.)e+=D.xy*min(1.15,max(0.,r.z-ZK));vec2 c=e*S.xy+S.zw;c+=normalize(m.xy+1e-5)*O*T*smoothstep(-.2,.35,length(m.xy));c.x*=M;vn=m;vq=q;vf=floor((b.x-.5)/3.);gl_Position=vec4(c,D.z>0.?0.:-r.z*.18+(O>0.?.010:0.),1.);}';
  var FS = '#version 300 es\nprecision highp float;in vec3 vn,vq,vr;in float vh,vf;uniform float O;uniform vec3 D,C0,C1,C2,CL,NC,L,N;uniform vec4 X;uniform vec2 F;uniform vec3 E[5];uniform vec4 A;uniform vec2 KN[4];uniform vec2 R;out vec4 o;' +
    'float ln(float d,float w){float a=fwidth(d);return 1.-smoothstep(w,w+a*1.2,abs(d));}' +
    'void main(){float a=smoothstep(F.x,F.y,vh);if(a<.004)discard;if(D.z>0.){o=vec4(.10,.03,.09,1.)*D.z*a;return;}if(O>0.){o=vec4(CL*a,a);return;}' +
    'vec3 n=normalize(vn);float d=dot(n,L)+(vf>=0.&&vf<.5?.24*smoothstep(.2,1.,vq.x):0.);vec2 kq=vr.xy-KN[3]-vec2(.04,.02);d-=.30*exp(-dot(kq,kq)*22.);float fw=fwidth(d)+X.y;float s1=smoothstep(X.x-fw,X.x+fw,d),s2=smoothstep(X.x-.42-fw,X.x-.42+fw,d);vec3 c=mix(mix(C2,C1,s2),C0,s1);' +
    'float u=vq.x,x=vq.y,t=vq.z;if(t>-.1&&vf>=0.){float b=1.-x*x;' +
    /* Falten der Fingergelenke: kurze Striche */
    'float k=max(ln(u-1.+.05*b,.012)*smoothstep(.62,.30,abs(x)),ln(u-1.13-.04*b,.010)*smoothstep(.45,.15,abs(x+.1)));k=max(k,.7*ln(u-2.+.05*b,.010)*smoothstep(.5,.2,abs(x)));c=mix(c,CL,X.w*(vf<.5?.62:.30)*k);' +
    'vec2 nq=vec2(x/.52,(u-2.50)/.33);float nd=pow(pow(abs(nq.x),2.6)+pow(abs(nq.y),2.6),.385),na=fwidth(nd);if(t>.12){c=mix(c,NC*mix(vec3(.86,.78,.80),vec3(1.),s1),(1.-smoothstep(1.-na,1.,nd))*.75);c=mix(c,CL,.55*(1.-smoothstep(0.,na*1.3,abs(nd-1.))));}}' +
    /* Knöchel: kurzer Bogen je Finger */
    'for(int i=0;i<4;i++){vec2 q=vr.xy-KN[i];float l=smoothstep(.13,.02,abs(q.x));float y=q.y-.02+q.x*q.x*2.4;if(vn.z>.2)c=mix(c,CL,X.w*.60*l*(1.-smoothstep(.007*l,.007*l+fwidth(y)*1.2,abs(y)))*step(.01,l));}' +
    'float l=0.;for(int i=0;i<5;i++){vec2 q=(gl_FragCoord.xy-E[i].xy)*A.w;l+=E[i].z*(.8*exp(-dot(q,q)*3.)+.2*exp(-dot(q,q)*.4));}l=min(1.,l);c*=mix(vec3(1.),.52+.75*N,clamp(A.x+A.y*l,0.,1.));o=vec4(min(c,1.)*a,a);}';
  function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error('KTHand3d ' + g.getShaderInfoLog(o)); return o; }
  function init(buf) {
    /* Android nimmt der App im Hintergrund den Grafikspeicher weg: beim Zurückkommen alles neu anlegen, sonst bliebe die Ersatzhand stehen */
    if (!cv) { cv = document.createElement('canvas'); cv.width = cv.height = 512; cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); g = null; }); cv.addEventListener('webglcontextrestored', function () { try { init(buf); if (Q.da) Q.da(); } catch (e) { Q.st = -1; Q.err = String(e); } }); }
    g = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, depth: true, preserveDrawingBuffer: false }); if (!g) throw new Error('KTHand3d ohne WebGL2');
    pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error('KTHand3d Link ' + g.getProgramInfoLog(pr)); g.useProgram(pr);
    ['B', 'V', 'S', 'T', 'O', 'M', 'Z', 'D', 'ZK', 'C0', 'C1', 'C2', 'CL', 'NC', 'L', 'N', 'X', 'F', 'E', 'A', 'KN'].forEach(function (k) { U[k] = g.getUniformLocation(pr, k); });
    var h = new DataView(buf), nv = h.getUint32(4, true), o = 16; nI = h.getUint32(8, true);
    function at(n, k, ty, norm, st, off) { var l = g.getAttribLocation(pr, n); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, k, ty, norm, st, off); }
    var pq = new Int16Array(buf.slice(o, o + nv * 12)), fl = new Float32Array(nv * 6); for (var i = 0; i < pq.length; i++) fl[i] = pq[i] / 8000;
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, fl, g.STATIC_DRAW); at('p', 3, g.FLOAT, false, 24, 0); at('q', 3, g.FLOAT, false, 24, 12);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, buf.slice(o + nv * 12, o + nv * 24), g.STATIC_DRAW); at('n', 3, g.BYTE, true, 4, 0); at('b', 4, g.UNSIGNED_BYTE, false, 4, nv * 4); at('w', 4, g.UNSIGNED_BYTE, true, 4, nv * 8);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, buf.slice(o + nv * 24, o + nv * 24 + nI * 2), g.STATIC_DRAW); g.enable(g.CULL_FACE);
  }
  function start() { if (Q.st) return; Q.st = 1; fetch('ref/hand-3d.bin').then(function (r) { if (!r.ok) throw new Error('hand-3d ' + r.status); return r.arrayBuffer(); }).then(function (b) { init(b); Q.st = 2; if (Q.da) Q.da(); }).catch(function (e) { Q.st = -1; Q.err = String(e); console.error(Q.err); }); }
  function f3(u, c) { g.uniform3f(u, c[0] / 255, c[1] / 255, c[2] / 255); }
  function paint(cx, L, dpr) {
    if (!L.length || !g || g.isContextLost()) return false; dpr = Math.min(dpr, LK.dpr); var K0 = 0; L.forEach(function (h) { K0 = Math.max(K0, h.k * dpr); });
    var fl = Math.sqrt(1.8e6 / (L.length * K0 * K0 * 4.6 * 4.4)); if (fl < 1) { dpr *= fl; K0 *= fl; }   /* höchstens 1,8 Millionen Punkte: Handy bleibt voll scharf, ein Tablet braucht keine 200 MB */
    var mw = Math.ceil(K0 * 4.6 / 16) * 16, mh = Math.ceil(K0 * 4.4 / 16) * 16; if (cv.width < mw * L.length || cv.height < mh) { cv.width = mw * L.length; cv.height = mh; } var H = cv.height;
    g.disable(g.SCISSOR_TEST); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.enable(g.SCISSOR_TEST);
    f3(U.C0, LK.haut); f3(U.C1, LK.schatten); f3(U.C2, LK.tief); f3(U.CL, LK.linie); f3(U.NC, LK.nagel); g.uniform4f(U.X, LK.kante, LK.weich, 0, LK.falte); g.uniform1f(U.Z, LK.slim);
    var kn = []; for (var f = 1; f < 5; f++) kn.push(J0[f][0][0], J0[f][0][1]); g.uniform2fv(U.KN, kn);
    L.forEach(function (h, i) {
      var k = h.k * dpr, ox = mw * 0.5, oy = mh * 0.44, T = bones(h.P, BM), V = mul(rz(-(h.rot || 0)), mul(rx(h.tilt), ry(h.roll || 0))), mr = h.mir ? -1 : 1, l = LK.licht, c = h.col || [255, 255, 255], ll = [], zk = 0, vt = T.map(function (t) { return mv(V, t); });
      for (f = 1; f < 5; f++) zk = Math.min(zk, vt[f][2]);
      h.tips = vt.map(function (t) { return [ox + mr * t[0] * k, oy - t[1] * k]; }); for (f = 0; f < 5; f++) ll.push(mw * i + h.tips[f][0], mh - h.tips[f][1], h.fx ? h.gl[f] || 0 : 0);
      g.viewport(mw * i, 0, mw, mh); g.scissor(mw * i, 0, mw, mh); g.uniform4fv(U.B, BM); g.uniformMatrix3fv(U.V, false, [V[0], V[3], V[6], V[1], V[4], V[7], V[2], V[5], V[8]]);
      g.uniform4f(U.S, 2 * k / mw, 2 * k / mh, mr * (2 * ox / mw - 1), 1 - 2 * oy / mh); g.uniform2f(U.T, 2 * dpr / mw, 2 * dpr / mh); g.uniform1f(U.M, mr); l = mv(mul(V, tr(mul(rz(-(h.rot || 0)), rx(h.tilt)))), [mr * l[0], l[1], l[2]]); g.uniform3f(U.L, l[0], l[1], l[2]);   /* Licht rollt mit der Hand mit, sonst springt die Schattenkante über den Handrücken */
      f3(U.N, c); g.uniform3fv(U.E, ll); g.uniform4f(U.A, h.fx ? LK.amb : 0, h.fx ? LK.lit : 0, 0, 1 / (k * 0.62)); g.uniform1f(U.ZK, zk);
      var arm = h.kb == null ? 0 : Math.max(0, Math.min(0.12, (h.kb - h.y) / h.k - 0.78)); g.uniform2f(U.F, LK.y0 - arm, LK.y1 - arm); g.frontFace(h.mir ? g.CW : g.CCW);
      g.disable(g.DEPTH_TEST); g.enable(g.BLEND); g.blendEquation(g.MAX); g.blendFunc(g.ONE, g.ONE); g.cullFace(g.BACK); g.uniform1f(U.O, 0); g.uniform3f(U.D, mr * LK.sx * (1 + 0.9 * (h.flug || 0)), LK.sy * -1 * (1 + 0.6 * (h.flug || 0)), LK.sa); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0); g.blendEquation(g.FUNC_ADD); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      g.enable(g.DEPTH_TEST); g.uniform3f(U.D, 0, 0, 0); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
      g.cullFace(g.FRONT); g.uniform1f(U.O, LK.ol); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
      h.tips = h.tips.map(function (t) { return [h.x + (t[0] - ox) / dpr, h.y + (t[1] - oy) / dpr]; }); h.bx = h.x - ox / dpr; h.by = h.y - oy / dpr;
    });
    L.forEach(function (h, i) { cx.globalAlpha = h.alpha == null ? 1 : h.alpha; cx.drawImage(cv, mw * i, H - mh, mw, mh, h.bx, h.by, mw / dpr, mh / dpr); }); cx.globalAlpha = 1; return true;
  }
  root.KTHand3d = { start: start, ready: function () { return Q.st === 2 && !!g && !g.isContextLost(); }, Q: Q, HP: HP, LK: LK, K: K, J0: J0, SEG: SEG, YAW0: YAW0, plan: plan, planG: planG, tipAt: tipAt, solve: solve, hand: hand, pose: pose, paint: paint, joints: joints, reach: reach, canvas: function () { return cv; } };
  /* Seit 25.12. für alle an (Marvin per Karte 23:51 Berlin: „Ja, live schalten“). Rückfall auf die gemalte Hand für einen Aufruf: ?hand=alt.
     Ohne die räumliche Zeichnung (WebGL2) greift die Ersatzhand wie bisher. Der Rechenstrang bekommt dieselbe Wahl über seine Adresse */
  if (!(root.location && /[?&]hand=alt\b/.test(root.location.search))) root.KTHandWeich = root.KTHand3d;
