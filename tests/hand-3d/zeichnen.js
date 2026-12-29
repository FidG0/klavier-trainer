  /* ---- Zeichnen: Haut in zwei flachen Tönen, feine Linie außen und an den Falten ---- */
  var g = null, cv = null, pr = null, U = {}, nI = 0, Q = { st: 0 }, BM = new Float32Array(192);
  var LK = { dpr: 3, haut: [245, 223, 192], schatten: [199, 161, 157], tief: [187, 149, 148], linie: [84, 52, 56], nagel: [255, 232, 218], kante: 0.36, weich: 0.020, ol: 0.6, slim: 0.010, licht: [-0.30, -0.35, 0.89], amb: 0.05, lit: 0.28, sx: 0.127, sy: -0.096, sa: 0.40, sw: 0.04, sf: 2.2, y0: -1.50, y1: -0.98, yk: 0.02, ymin: -1.74, falte: 0.8, rand: 1, ra: -0.30, rb: -0.08, dn: 1, durch: 0, dd: 0.45, da: -0.17, db: -0.07, du: 1.0, dk: 1, dl: 1.7, df: 0.7, dz: 0.002, dt: 0.12 };
  /* Hände in Notenfarbe (28.12., Marvin 22.12.: „leicht in den notenfarben angescheint“, 25.12.: „glänzen noch zu sehr“): Standard seit 29.12. leicht (Marvins Karte „A leicht, live schalten“), ?handfarbe=2 kräftig wie im Vorbildvideo.
     Rückfall ?handfarbe=0: die Hand ist Bildpunkt für Bildpunkt wie vorher. Matt heißt: nur Farbe, kein Weiß und keine Glanzpunkte. Je Stärke für warme Notenfarben und (k) für kalte:
     h Haut, s Schattentöne, l Linie, r Farbsaum an den Handrändern, f Schein an den spielenden Fingern. Kalte Farben mischen sich über Flieder in die Haut (nur der Saum ist reines Blau), sonst wirkt sie grau und die Finger wie blaue Handschuhe */
  var NF = [null,
    { w: { h: 0.20, s: 0.20, l: 0.30, r: 0.55, f: 0.42 }, k: { h: 0.17, s: 0.22, l: 0.40, r: 0.65, f: 0.46 } },
    { w: { h: 0.42, s: 0.46, l: 0.45, r: 0.80, f: 0.58 }, k: { h: 0.32, s: 0.42, l: 0.55, r: 0.85, f: 0.60 } }], nfS = 1;
  /* Farben und Stärken je Notenfarbe c, stufenlos zwischen warm und kalt (Themenwechsel blenden über, ein harter Schalter gäbe einen Farbsprung). Grün mischt sich über Gold und halb so stark, sonst wird die Haut kränklich */
  function nfW(c) {
    var q = NF[nfS], k = Math.max(0, Math.min(1, (c[2] - c[0]) / 90 + 0.5)), gr = Math.max(0, Math.min(1, (c[1] - Math.max(c[0], c[2])) / 60)), o = {}, n;
    for (n in q.w) o[n] = q.w[n] + (q.k[n] - q.w[n]) * k; o.h *= 1 - 0.45 * gr; o.s *= 1 - 0.35 * gr;
    var hc = mixF(mixF(c, [226, 150, 246], 0.60 * k * (1 - gr)), [250, 214, 120], 0.55 * gr);
    o.haut = mixF(LK.haut, hc, o.h); o.nagel = mixF(LK.nagel, hc, o.h * 0.8); var t = mixF(hc, [40 + 30 * k, 12 + 8 * k, 40 + 50 * k], 0.22);
    o.schatten = mixF(LK.schatten, t, o.s); o.tief = mixF(LK.tief, t, o.s); o.linie = mixF(LK.linie, mixF(c, [30, 8, 26], 0.55), o.l); o.licht = mixF(c, [255, 255, 255], 0.22); return o;
  }
  function mixF(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  /* Schlagschatten (26.12., Vorbild in weißen Tasten gemessen): weich (Rand 0,15 bis 0,2 Tasten), am Handrücken 0,37 rechts und 0,28 hoch, 34 % dunkler, im Sprung löst er sich auf rund das Vierfache.
     sw: Radius des Weichzeichners in Handeinheiten (0 = harter Schatten wie bis 6.6.54, auch ?schatten=hart), sf: so viel höher steht die ganze Hand im Flug.
     Handgelenk: deckend bis y1, bei hoch liegender Hand bis zur Tastenunterkante (yk darunter), dann Verlauf über y1 - y0. ymin: dort endet das Netz */
  /* Handrand beim untergesetzten Daumen (27.12., Runde 8): Das Netz ist mit weit abgespreiztem Daumen gebunden (Mittelhandknochen 73 Grad nach außen). Setzt der Daumen unter (bis 85 Grad Drehung
     um das Sattelgelenk, das innerhalb der Handfläche liegt), zieht er die Haut zwischen Daumen und Zeigefinger mit nach innen (Punkte am Rand hängen zu rund 45 % am Daumen: Kerbe),
     und die Außenseite seines Ballens schwenkt unter dem Handrücken nach außen (Beule). UT (0..1, aus der Daumenrichtung, LK.ra bis LK.rb: ab -0,30 beginnt es, ab -0,08 gilt es ganz;
     die Ruhelage -0,40 bleibt unberührt, mit -0,25 bis 0 stand die Beule beim Hervorkommen noch ein Bild lang) blendet deshalb zwei Dinge ein:
     Haut, die nur zum Teil am Daumen hängt, bleibt am Handrücken (gebundene Lage, höchstens bis zur Randlinie), und kein Punkt des Daumens steht über die Randlinie hinaus.
     Randlinie: Gerade vom Ansatz des Zeigefingers zum Handgelenk in der Handebene. RD misst in Blickrichtung, wie weit ein Punkt über ihr hinaussteht (größer 0 = außen). Alle zurückgeschobenen Punkte
     liegen damit von oben gesehen genau auf der Linie, auch bei gekippter und gerollter Hand (eine feste, schräge Wand zeigte von oben ihre Innenseite: dunkle Fransen am Rand). LK.rand 0 = aus (Stand bis Runde 7).
     Die Umrisslinie schiebt Punkte, die an der Randlinie liegen (kc), gerade nach außen statt entlang ihrer mitgedrehten Normale, sonst franst die Linie dort aus */
  var VS = '#version 300 es\nin vec3 p;in vec3 n;in vec3 q;in vec4 b;in vec4 w;uniform vec4 B[48];uniform mat3 V;uniform vec4 S;uniform vec2 T;uniform float O,M,Z,HF,UT;uniform vec3 D;uniform float ZK;out vec3 vn,vq,vr;out float vh,vf,vx;' +
    'float RD(vec3 a){vec2 c=a.xy-vec2(V[0].z,V[1].z)*(a.z/V[2].z);return -.535-.06*(clamp(c.y,-1.15,-.15)+.15)-c.x;}' +
    'void main(){vec3 r=vec3(0.),m=vec3(0.);float pb=0.,tb=0.;vec4 P=vec4(p,1.);P.x=.12+(P.x-.12)*(1.+mix(1.05*smoothstep(-.90,-1.36,P.y),.42*smoothstep(-.75,-1.50,P.y),smoothstep(-.1,.3,P.x)));for(int i=0;i<4;i++){float k=b[i],e=w[i];int a=int(k+.5)*3;if(a==0)pb+=e;else if(a<12)tb+=e;r+=e*vec3(dot(B[a],P),dot(B[a+1],P),dot(B[a+2],P));m+=e*vec3(dot(B[a].xyz,n),dot(B[a+1].xyz,n),dot(B[a+2].xyz,n));}' +
    'float ub=UT*step(.001,tb);if(ub>0.){float h=ub*(1.-smoothstep(.45,.85,tb));vec3 t=P.xyz;t.x+=max(0.,RD(t));r=mix(r,t,h);m=mix(m,n,h);}' +
    'm=normalize(m);float fb=max(0.,1.-pb-tb);r-=m*(Z*(1.-pb)-tb*(.014+.020*smoothstep(1.7,.7,q.x))-(.004-.004*smoothstep(.8,2.7,q.x))*fb);r.x-=pb*.05*(r.x-.12)*smoothstep(-.1,-.6,r.y);float kc=0.;if(ub>0.){float e=RD(r),gg=ub*smoothstep(0.,.08,tb)*smoothstep(.10,-.15,r.y);kc=gg*smoothstep(-.04,0.,e);r.x+=gg*max(0.,e);}vr=r;r=V*r;vh=r.y/.94;vx=r.x;m=V*m;vec2 nd=mix(m.xy,-vec2(V[0].x,V[0].y),kc);' +
    'vec2 e=r.xy;if(D.z>0.)e+=D.xy*(min(1.15,max(0.,r.z-ZK))+HF);vec2 c=e*S.xy+S.zw;c+=normalize(nd+1e-5)*O*T*smoothstep(-.2,.35,length(nd));c.x*=M;vn=m;vq=q;vf=floor((b.x-.5)/3.);gl_Position=vec4(c,D.z>0.?0.:-r.z*.18+(O>0.?.010:0.),1.);}';
  var FS = '#version 300 es\nprecision highp float;in vec3 vn,vq,vr;in float vh,vf,vx;uniform float O;uniform vec4 NR;uniform vec3 D,C0,C1,C2,CL,NC,L,N;uniform vec4 X;uniform vec2 F;uniform vec3 E[5];uniform vec4 A;uniform vec2 KN[4];uniform vec2 R;uniform vec4 NF;out vec4 o;' +
    'float ln(float d,float w){float a=fwidth(d);return 1.-smoothstep(w,w+a*1.2,abs(d));}' +
    'void main(){float a=smoothstep(F.x,F.y,vh);if(a<.004)discard;if(NR.w>0.&&D.z<=0.&&vf>=0.&&vf<.5){a*=1.-NR.w*smoothstep(-.05,.05,vx-NR.x-(vh*.94-NR.y)*NR.z)*smoothstep(-.02,.08,vh*.94-NR.y)*smoothstep(1.,1.4,vq.x);if(a<.004)discard;}if(D.z>0.){o=vec4(.10,.03,.09,1.)*D.z*a;return;}if(O>0.){o=vec4(CL*a,a);return;}' +
    'vec3 n=normalize(vn);float d=dot(n,L)+(vf>=0.&&vf<.5?.24*smoothstep(.2,1.,vq.x):0.);vec2 kq=vr.xy-KN[3]-vec2(.04,.02);d-=.30*exp(-dot(kq,kq)*22.);float fw=fwidth(d)+X.y;float s1=smoothstep(X.x-fw,X.x+fw,d),s2=smoothstep(X.x-.42-fw,X.x-.42+fw,d);vec3 c=mix(mix(C2,C1,s2),C0,s1);' +
    'float u=vq.x,x=vq.y,t=vq.z;if(t>-.1&&vf>=0.){float b=1.-x*x;' +
    /* Falten der Fingergelenke: kurze Striche */
    'float k=max(ln(u-1.+.05*b,.012)*smoothstep(.62,.30,abs(x)),ln(u-1.13-.04*b,.010)*smoothstep(.45,.15,abs(x+.1)));k=max(k,.7*ln(u-2.+.05*b,.010)*smoothstep(.5,.2,abs(x)));c=mix(c,CL,X.w*(vf<.5?.62:.30)*k);' +
    'vec2 nq=vec2(x/.52,(u-2.50)/.33);float nd=pow(pow(abs(nq.x),2.6)+pow(abs(nq.y),2.6),.385),na=fwidth(nd);if(t>.12){c=mix(c,NC*mix(vec3(.86,.78,.80),vec3(1.),s1),(1.-smoothstep(1.-na,1.,nd))*.75);c=mix(c,CL,.55*(1.-smoothstep(0.,na*1.3,abs(nd-1.))));}}' +
    /* Knöchel: kurzer Bogen je Finger */
    'for(int i=0;i<4;i++){vec2 q=vr.xy-KN[i];float l=smoothstep(.13,.02,abs(q.x));float y=q.y-.02+q.x*q.x*2.4;if(vn.z>.2)c=mix(c,CL,X.w*.60*l*(1.-smoothstep(.007*l,.007*l+fwidth(y)*1.2,abs(y)))*step(.01,l));}' +
    'float l=0.;for(int i=0;i<5;i++){vec2 q=(gl_FragCoord.xy-E[i].xy)*A.w;l+=E[i].z*(.8*exp(-dot(q,q)*3.)+.2*exp(-dot(q,q)*.4));}l=min(1.,l);c*=mix(vec3(1.),.52+.75*N,clamp(A.x+A.y*l,0.,1.));if(NF.w>0.){float rs=1.-smoothstep(.22,.62,n.z);c=mix(c,NF.rgb*(.80+.22*dot(c,vec3(.34))),clamp(NF.w*rs*(.75+.25*l)+A.z*l,0.,.9));}o=vec4(min(c,1.)*a,a);}';
  /* Weichzeichner für den Schlagschatten: der Schatten wird in eine Fläche mit einem Viertel der Kantenlänge gezeichnet und von dort mit 13 Proben übertragen */
  var VB = '#version 300 es\nvoid main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}';
  var FB = '#version 300 es\nprecision highp float;uniform sampler2D t;uniform vec4 R;out vec4 o;void main(){vec2 u=gl_FragCoord.xy*R.xy;vec4 s=texture(t,u)*.10;for(int i=0;i<12;i++){float a=float(i)*.5236,f=mod(float(i),2.);s+=texture(t,u+vec2(cos(a),sin(a))*R.zw*(1.-.5*f))*(.06+.03*f);}o=s;}';
  /* Daumen scheint durch (27.12., Runde 9, nur mit ?daumen=durch, LK.durch): Liegt der Daumen unter der Hand, wird sein verdeckter Teil ab dem Grundgelenk (u ab LK.du) nach Hand und Umrisslinie
     noch einmal gezeichnet, und zwar nur dort, wo er hinter der Hand liegt (Tiefenprüfung GREATER): Hautfarbe zum Schattenton gemischt (LK.df), feine Linie am Rand (aus der Blickrichtung der Fläche,
     LK.dk CSS-Pixel breit), Nagel und Falten wie sonst, Deckkraft LK.dd (?dd=0.35). Erster Durchgang ohne Farbe legt je Bildpunkt genau eine Schicht fest, der zweite malt sie (EQUAL), damit sich
     der gebeugte Daumen nicht doppelt überblendet. Gezeichnet werden nur die Dreiecke des Daumens (eigene Liste hinter den Dreiecken der Hand, nD Stück).
     Stärke: gd in paint, 0 solange die Kuppe frei neben dem Zeigefinger steht (Maß v wie in lauf.js: Abstand zur Mittellinie des Zeigefingers, LK.da bis LK.db: ab -0,17 beginnt es, ab -0,07 gilt es ganz;
     -0,17 ist die Grenze, ab der lauf.js und daumen.js den Daumen verdeckt nennen: solange sie ihn sichtbar nennen, ändert sich kein Bildpunkt. Mit -0,38 bis -0,20 zeichnete es im Minutenwalzer 30,0 s eine Linie am sichtbaren, eng anliegenden Daumen), dann wird nichts gezeichnet.
     Ohne Schalter bleiben beide Shader Zeichen für Zeichen wie vorher (VSD und FSD entstehen erst in init) */
  var nD = 0, nW = 0, GM = 'if(GP.x>-5.&&(vf<0.||vf>=.5))discard;float gm=smoothstep(GP.x,GP.x+.5,vq.x);if(gm<.01)discard;';
  function durchS(v, f) { function er(t, a, b) { if (t.indexOf(a) < 0) throw new Error('KTHand3d durch: ' + a); return t.replace(a, b); }
    return [er(er(v, 'uniform float ZK;', 'uniform float ZK,GZ;'), '(O>0.?.010:0.)', '(O>0.?.010:0.)-GZ'),
      er(er(er(er(er(er(f, 'if(NF.w>0.)', 'if(NF.w>0.&&GD<=0.)'), 'uniform vec2 R;', 'uniform vec2 R;uniform float GD;uniform vec3 GP;'), 'if(O>0.){o=vec4(CL*a,a);return;}', 'if(O>0.){if(GD>0.){' + GM + 'a*=gm*gm*min(1.,GD*GP.y)*smoothstep(-.75,-.45,normalize(vn).z);}o=vec4(CL*a,a);return;}'),
        'vec3 c=mix(mix(C2,C1,s2),C0,s1);', 'if(GD>0.){s1=1.-GP.z;s2=1.;}vec3 c=mix(mix(C2,C1,s2),C0,s1);'), 'if(vn.z>.2)c=mix(', 'if(vn.z>.2&&GD<=0.)c=mix('),
        'o=vec4(min(c,1.)*a,a);}', 'if(GD>0.){' + GM + 'float ga=gm*GD;o=vec4(min(c,1.)*ga,ga);return;}o=vec4(min(c,1.)*a,a);}')]; }
  var pb = null, fb = null, ft = null, fs = [0, 0], UB = {};
  function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error('KTHand3d ' + g.getShaderInfoLog(o)); return o; }
  function init(buf) {
    /* Android nimmt der App im Hintergrund den Grafikspeicher weg: beim Zurückkommen alles neu anlegen, sonst bliebe die Ersatzhand stehen */
    if (!cv) { cv = document.createElement('canvas'); cv.width = cv.height = 512; cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); g = null; }); cv.addEventListener('webglcontextrestored', function () { try { init(buf); if (Q.da) Q.da(); } catch (e) { Q.st = -1; Q.err = String(e); } }); }
    g = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, depth: true, preserveDrawingBuffer: false }); if (!g) throw new Error('KTHand3d ohne WebGL2');
    /* geht das Zeichenprogramm mit durchscheinendem Daumen auf einem Gerät nicht, zeichnet die Hand ohne ihn weiter (Q.durchErr nennt den Grund) */
    var mk = function (sd) { var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, sd[0])); g.attachShader(p, sh(g.FRAGMENT_SHADER, sd[1])); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error('KTHand3d Link ' + g.getProgramInfoLog(p)); return p; };
    try { pr = mk(LK.durch ? durchS(VS, FS) : [VS, FS]); } catch (e) { if (!LK.durch) throw e; LK.durch = 0; Q.durchErr = String(e); pr = mk([VS, FS]); }
    /* geht der Weichzeichner auf einem Gerät nicht, bleibt der harte Schatten */
    pb = null; fs = [0, 0]; try { var b2 = g.createProgram(); g.attachShader(b2, sh(g.VERTEX_SHADER, VB)); g.attachShader(b2, sh(g.FRAGMENT_SHADER, FB)); g.linkProgram(b2); if (g.getProgramParameter(b2, g.LINK_STATUS)) { pb = b2; UB.t = g.getUniformLocation(pb, 't'); UB.R = g.getUniformLocation(pb, 'R'); fb = g.createFramebuffer(); ft = g.createTexture(); } } catch (e) { pb = null; }
    g.useProgram(pr);
    ['B', 'V', 'S', 'T', 'O', 'M', 'Z', 'HF', 'UT', 'D', 'ZK', 'C0', 'C1', 'C2', 'CL', 'NC', 'L', 'N', 'X', 'F', 'E', 'A', 'KN', 'NR', 'NF'].concat(LK.durch ? ['GD', 'GP', 'GZ'] : []).forEach(function (k) { U[k] = g.getUniformLocation(pr, k); });
    var h = new DataView(buf), nv = h.getUint32(4, true), o = 16; nI = h.getUint32(8, true);
    function at(n, k, ty, norm, st, off) { var l = g.getAttribLocation(pr, n); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, k, ty, norm, st, off); }
    var pq = new Int16Array(buf.slice(o, o + nv * 12)), fl = new Float32Array(nv * 6); for (var i = 0; i < pq.length; i++) fl[i] = pq[i] / 8000;
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, fl, g.STATIC_DRAW); at('p', 3, g.FLOAT, false, 24, 0); at('q', 3, g.FLOAT, false, 24, 12);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, buf.slice(o + nv * 12, o + nv * 24), g.STATIC_DRAW); at('n', 3, g.BYTE, true, 4, 0); at('b', 4, g.UNSIGNED_BYTE, false, 4, nv * 4); at('w', 4, g.UNSIGNED_BYTE, true, 4, nv * 8);
    var ix = buf.slice(o + nv * 24, o + nv * 24 + nI * 2); nD = 0;
    if (LK.durch) { var bi = new Uint8Array(buf, o + nv * 16, nv * 4), wi = new Uint8Array(buf, o + nv * 20, nv * 4), ia = new Uint16Array(ix), ib = new Uint16Array(nI * 3), dm = function (v) { var k = bi[v * 4]; return k >= 1 && k <= 3; },
        dw = function (v) { for (var j = 0, e = 0; j < 4; j++) if (bi[v * 4 + j] >= 1 && bi[v * 4 + j] <= 3) e += wi[v * 4 + j]; return e > 38; }; ib.set(ia); nW = 0;
      for (i = 0; i < nI; i += 3) if (dm(ia[i]) && dm(ia[i + 1]) && dm(ia[i + 2])) { ib[nI + nD] = ia[i]; ib[nI + nD + 1] = ia[i + 1]; ib[nI + nD + 2] = ia[i + 2]; nD += 3; }
      /* weite Liste: jedes Dreieck, an dem der Daumen mit mindestens 15 % hängt (Ballen, Haut zum Zeigefinger), für Schritt 3 */
      for (i = 0; i < nI; i += 3) if (dw(ia[i]) || dw(ia[i + 1]) || dw(ia[i + 2])) { ib[nI + nD + nW] = ia[i]; ib[nI + nD + nW + 1] = ia[i + 1]; ib[nI + nD + nW + 2] = ia[i + 2]; nW += 3; } ix = ib.subarray(0, nI + nD + nW); }
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, ix, g.STATIC_DRAW); g.enable(g.CULL_FACE);
  }
  function start() { if (Q.st) return; Q.st = 1; fetch('ref/hand-3d.bin').then(function (r) { if (!r.ok) throw new Error('hand-3d ' + r.status); return r.arrayBuffer(); }).then(function (b) { init(b); Q.st = 2; if (Q.da) Q.da(); }).catch(function (e) { Q.st = -1; Q.err = String(e); console.error(Q.err); }); }
  /* wie weit die Daumenkuppe unter der Hand liegt, 0..1: v = Abstand zur Mittellinie des Zeigefingers (negativ = frei daneben, Ruhe rund -0,47; ab -0,17 verdeckt ihn der Finger) oder so weit jenseits seiner Linie.
     Rückgabe: Stärke und die Linie des Zeigefingers in der Bildebene (Knöchel x, y, Steigung). Mit der Linie blendet der Grundshader (NR) Daumenreste aus, die jenseits des Zeigefingers zwischen den Fingern
     hervorschauen (Nagelreste, LK.dn 0 = aus): nur oberhalb des Knöchels, nur ab dem Grundgelenk, nur solange der Daumen untergesetzt ist, nicht mit ?daumen=durch (dort gehört der Rest zum Schemen) */
  function durchG(h) { var J = joints(h).J, d = J[0][3], q = J[1], nah = 9, i, x, y, t;
    for (i = 0; i < 3; i++) { x = q[i + 1][0] - q[i][0]; y = q[i + 1][1] - q[i][1]; t = Math.max(0, Math.min(1, ((d[0] - q[i][0]) * x + (d[1] - q[i][1]) * y) / (x * x + y * y))); nah = Math.min(nah, Math.hypot(d[0] - q[i][0] - t * x, d[1] - q[i][1] - t * y)); }
    var sl = (q[3][0] - q[0][0]) / (q[3][1] - q[0][1]), v = Math.max(d[0] - (q[0][0] + (d[1] - q[0][1]) * sl), -nah), s = Math.max(0, Math.min(1, (v - LK.da) / (LK.db - LK.da))); return [s * s * (3 - 2 * s), q[0][0], q[0][1], sl, v]; }
  /* Runde 10 (27.12.): Der Schemen kommt und geht weich über die Zeit (LK.dt Sekunden, 0 = wie vorher), statt in zwei Bildern aufzublitzen. Nur mit ?daumen=durch: die Stärke ist das Mittel aus fünf Zeitpunkten
     (jetzt, je LK.dt / 4 und LK.dt / 2 davor und danach), sie hängt also weiter nur an der Zeit (Springen und Wiederholen geben dasselbe Bild). Liegt der Daumen klar frei neben der Hand (0,25 vor der Blende),
     wird nichts zusätzlich gerechnet und nichts gezeichnet. Die Zusatzrechnung lässt Neigung und Daumengrenze so zurück, wie sie nach dem einen Aufruf stehen. */
  function handD(P, i) {
    var o = hand(P, i); if (!LK.durch || !(LK.dt > 0) || !i || i.t == null) return o;
    var a = durchG(o); if (a[4] < LK.da - 0.25) return o;
    var c0 = CT, s0 = ST, y0 = YMAX[0], d0 = DMU, z = a[0], n, j = {}, k; for (k in i) j[k] = i[k];
    for (n = -2; n <= 2; n++) if (n) { j.t = i.t + n * LK.dt / 4; z += durchG(hand(P, j))[0]; }
    CT = c0; ST = s0; YMAX[0] = y0; DMU = d0; o.dgz = z / 5; return o;
  }
  function f3(u, c) { g.uniform3f(u, c[0] / 255, c[1] / 255, c[2] / 255); }
  function paint(cx, L, dpr) {
    if (!L.length || !g || g.isContextLost()) return false; dpr = Math.min(dpr, LK.dpr); var K0 = 0; L.forEach(function (h) { K0 = Math.max(K0, h.k * dpr); });
    var fl = Math.sqrt(1.8e6 / (L.length * K0 * K0 * 4.6 * 4.4)); if (fl < 1) { dpr *= fl; K0 *= fl; }   /* höchstens 1,8 Millionen Punkte: Handy bleibt voll scharf, ein Tablet braucht keine 200 MB */
    var mw = Math.ceil(K0 * 4.6 / 16) * 16, mh = Math.ceil(K0 * 4.4 / 16) * 16; if (cv.width < mw * L.length || cv.height < mh) { cv.width = mw * L.length; cv.height = mh; } var H = cv.height;
    var sw = LK.sw > 0 && pb ? 1 : 0; g.disable(g.SCISSOR_TEST); g.clearColor(0, 0, 0, 0);
    if (sw) { var tw = cv.width >> 2, th = cv.height >> 2; g.bindTexture(g.TEXTURE_2D, ft); g.bindFramebuffer(g.FRAMEBUFFER, fb);
      if (fs[0] !== tw || fs[1] !== th) { g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, tw, th, 0, g.RGBA, g.UNSIGNED_BYTE, null); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, ft, 0); fs = [tw, th]; if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) { pb = null; sw = 0; } }
      if (sw) g.clear(g.COLOR_BUFFER_BIT); g.bindFramebuffer(g.FRAMEBUFFER, null); }
    g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.enable(g.SCISSOR_TEST);
    f3(U.C0, LK.haut); f3(U.C1, LK.schatten); f3(U.C2, LK.tief); f3(U.CL, LK.linie); f3(U.NC, LK.nagel); g.uniform4f(U.X, LK.kante, LK.weich, 0, LK.falte); g.uniform1f(U.Z, LK.slim);
    var kn = []; for (var f = 1; f < 5; f++) kn.push(J0[f][0][0], J0[f][0][1]); g.uniform2fv(U.KN, kn);
    L.forEach(function (h, i) {
      var k = h.k * dpr, ox = mw * 0.5, oy = mh * 0.44, T = bones(h.P, BM), V = mul(rz(-(h.rot || 0)), mul(rx(h.tilt), ry(h.roll || 0))), mr = h.mir ? -1 : 1, l = LK.licht, c = h.col || [255, 255, 255], ll = [], zk = 0, vt = T.map(function (t) { return mv(V, t); });
      for (f = 1; f < 5; f++) zk = Math.min(zk, vt[f][2]);
      h.tips = vt.map(function (t) { return [ox + mr * t[0] * k, oy - t[1] * k]; }); for (f = 0; f < 5; f++) ll.push(mw * i + h.tips[f][0], mh - h.tips[f][1], h.fx ? h.gl[f] || 0 : 0);
      g.viewport(mw * i, 0, mw, mh); g.scissor(mw * i, 0, mw, mh); g.uniform4fv(U.B, BM); g.uniformMatrix3fv(U.V, false, [V[0], V[3], V[6], V[1], V[4], V[7], V[2], V[5], V[8]]);
      g.uniform4f(U.S, 2 * k / mw, 2 * k / mh, mr * (2 * ox / mw - 1), 1 - 2 * oy / mh); g.uniform2f(U.T, 2 * dpr / mw, 2 * dpr / mh); g.uniform1f(U.M, mr); l = mv(mul(V, tr(mul(rz(-(h.rot || 0)), rx(h.tilt)))), [mr * l[0], l[1], l[2]]); g.uniform3f(U.L, l[0], l[1], l[2]);   /* Licht rollt mit der Hand mit, sonst springt die Schattenkante über den Handrücken */
      f3(U.N, c); g.uniform3fv(U.E, ll); var nf = h.fx && nfS ? nfW(c) : null; if (nf) { f3(U.C0, nf.haut); f3(U.C1, nf.schatten); f3(U.C2, nf.tief); f3(U.CL, nf.linie); f3(U.NC, nf.nagel); g.uniform4f(U.NF, nf.licht[0] / 255, nf.licht[1] / 255, nf.licht[2] / 255, nf.r); }
      else if (nfS) { f3(U.C0, LK.haut); f3(U.C1, LK.schatten); f3(U.C2, LK.tief); f3(U.CL, LK.linie); f3(U.NC, LK.nagel); g.uniform4f(U.NF, 0, 0, 0, 0); }
      g.uniform4f(U.A, h.fx && !nf ? LK.amb : 0, h.fx && !nf ? LK.lit : 0, nf ? nf.f : 0, 1 / (k * 0.62)); g.uniform1f(U.ZK, zk); var ut = Math.max(0, Math.min(1, (h.P[0].yaw - LK.ra) / (LK.rb - LK.ra))); g.uniform1f(U.UT, LK.rand * ut * ut * (3 - 2 * ut));
      var dg = LK.durch || LK.dn ? durchG(h) : [0, 0, 0, 0]; g.uniform4f(U.NR, dg[1], dg[2], dg[3], LK.durch ? 0 : LK.dn * dg[0]);   /* Daumenreste jenseits des Zeigefingers blenden aus, solange der Daumen untergesetzt ist (nicht mit ?daumen=durch) */
      var vl = LK.y1 - LK.y0, yb = h.kb == null ? LK.y1 : Math.max(LK.ymin + vl, Math.min(LK.y1, -(h.kb - h.y) / h.k / 0.94 - LK.yk)); g.uniform2f(U.F, yb - vl, yb); g.frontFace(h.mir ? g.CW : g.CCW);
      var fg = h.flug || 0; g.disable(g.DEPTH_TEST); g.enable(g.BLEND); g.blendEquation(g.MAX); g.blendFunc(g.ONE, g.ONE); g.cullFace(g.BACK); g.uniform1f(U.O, 0);
      if (sw) { g.uniform1f(U.HF, LK.sf * fg); g.uniform3f(U.D, mr * LK.sx * (1 + 0.6 * fg), -LK.sy * (1 + 0.9 * fg), LK.sa);
        g.bindFramebuffer(g.FRAMEBUFFER, fb); g.viewport(mw * i >> 2, 0, mw >> 2, mh >> 2); g.scissor(mw * i >> 2, 0, mw >> 2, mh >> 2); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
        g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(mw * i, 0, mw, mh); g.scissor(mw * i, 0, mw, mh); g.blendEquation(g.FUNC_ADD); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
        var rr = LK.sw * k / 4 * (1 + 0.6 * fg); g.useProgram(pb); g.disable(g.CULL_FACE); g.uniform1i(UB.t, 0); g.uniform4f(UB.R, 1 / cv.width, 1 / cv.height, rr / fs[0], rr / fs[1]); g.drawArrays(g.TRIANGLES, 0, 3); g.enable(g.CULL_FACE); g.useProgram(pr);
      } else { g.uniform1f(U.HF, 0); g.uniform3f(U.D, mr * 0.21 * (1 + 0.9 * fg), 0.20 * (1 + 0.6 * fg), 0.24); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0); g.blendEquation(g.FUNC_ADD); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); }
      g.enable(g.DEPTH_TEST); g.uniform3f(U.D, 0, 0, 0); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
      g.cullFace(g.FRONT); g.uniform1f(U.O, LK.ol); g.drawElements(g.TRIANGLES, nI, g.UNSIGNED_SHORT, 0);
      if (LK.durch && nD) { var gd = LK.dd * (h.dgz != null ? h.dgz : dg[0]), io = nI * 2; h.gd = gd; if (gd > 0.004) { g.uniform1f(U.GD, gd); g.uniform3f(U.GP, LK.du, LK.dl, LK.df);
        /* 1 merken: Daumen von vorn, nur wo er hinter der Hand liegt, ohne Farbe; 2 füllen: genau diese Schicht */
        g.cullFace(g.BACK); g.uniform1f(U.O, 0); g.uniform1f(U.GZ, LK.dz); g.depthFunc(g.GREATER); g.colorMask(false, false, false, false); g.drawElements(g.TRIANGLES, nD, g.UNSIGNED_SHORT, io);
        g.colorMask(true, true, true, true); g.depthFunc(g.EQUAL); g.drawElements(g.TRIANGLES, nD, g.UNSIGNED_SHORT, io);
        /* 3 alle Bildpunkte des Daumens (auch Ballen und sichtbarer Teil, deshalb ohne die Blende ab LK.du) weit nach hinten stellen, 4 Umrisslinie (Rückseiten, nach außen geschoben): bleibt nur neben dem Daumen und hinter der Hand stehen */
        g.colorMask(false, false, false, false); g.depthFunc(g.ALWAYS); g.uniform1f(U.GZ, -0.7); g.uniform3f(U.GP, -9, LK.dl, LK.df); g.drawElements(g.TRIANGLES, nW, g.UNSIGNED_SHORT, io + nD * 2);
        g.uniform3f(U.GP, LK.du, LK.dl, LK.df); g.colorMask(true, true, true, true); g.depthFunc(g.GREATER); g.depthMask(false); g.cullFace(g.FRONT); g.uniform1f(U.O, LK.ol * LK.dk); g.uniform1f(U.GZ, LK.dz); g.drawElements(g.TRIANGLES, nD, g.UNSIGNED_SHORT, io);
        g.depthMask(true); g.depthFunc(g.LESS); g.uniform1f(U.GD, 0); g.uniform1f(U.GZ, 0); } }
      h.tips = h.tips.map(function (t) { return [h.x + (t[0] - ox) / dpr, h.y + (t[1] - oy) / dpr]; }); h.bx = h.x - ox / dpr; h.by = h.y - oy / dpr;
    });
    L.forEach(function (h, i) { cx.globalAlpha = h.alpha == null ? 1 : h.alpha; cx.drawImage(cv, mw * i, H - mh, mw, mh, h.bx, h.by, mw / dpr, mh / dpr); }); cx.globalAlpha = 1; return true;
  }
  root.KTHand3d = { start: start, ready: function () { return Q.st === 2 && !!g && !g.isContextLost(); }, Q: Q, HP: HP, LK: LK, K: K, J0: J0, SEG: SEG, YAW0: YAW0, plan: plan, planG: planG, tipAt: tipAt, solve: solve, hand: handD, pose: pose, paint: paint, joints: joints, reach: reach, canvas: function () { return cv; } };
  /* Seit 25.12. für alle an (Marvin per Karte 23:51 Berlin: „Ja, live schalten“). Rückfall auf die gemalte Hand für einen Aufruf: ?hand=alt.
     Ohne die räumliche Zeichnung (WebGL2) greift die Ersatzhand wie bisher. Der Rechenstrang bekommt dieselbe Wahl über seine Adresse */
  if (root.location && /[?&]schatten=hart\b/.test(root.location.search)) LK.sw = 0;
  if (root.location) { var mnf = /[?&]handfarbe=([012])\b/.exec(root.location.search); if (mnf) nfS = +mnf[1]; }
  /* Der verdeckte Daumen scheint durch die Hand. Standard seit 27.12.: an, Deckkraft 0,6 (Marvins Wahl am Film und Karte „Scheint durch, live schalten“), &dd=0.35 stellt die Deckkraft, Rückfall ?daumen=weg */
  if (root.location && !/[?&]daumen=weg\b/.test(root.location.search)) { LK.durch = 1; LK.dd = 0.6; var mdd = /[?&]dd=([0-9.]+)/.exec(root.location.search); if (mdd) LK.dd = Math.max(0, Math.min(1, +mdd[1])); }
  if (!(root.location && /[?&]hand=alt\b/.test(root.location.search))) root.KTHandWeich = root.KTHand3d;
