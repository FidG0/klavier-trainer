/* Klavier Trainer, Paket C (12.12.2026): Hand auf der Grafikkarte.
   Die Hand wird aus ihren Teilen direkt im Grafikchip zusammengesetzt: Finger als Ketten aus Gliedern (Kapseln mit Gelenkbreiten aus dem Foto),
   Handfläche und Schwimmhaut als Vielecke, Bündchen als eigenes Teil. Für jeden Bildpunkt rechnet der Grafikchip den Abstand zum Umriss,
   daraus eine Wölbung (Höhe) und damit echtes Licht: Lichtseite, Schattenseite, Glanz auf Knöcheln und Nägeln, Mulden zwischen den Fingern,
   Kontur, farbige Kante und Leuchten in einem einzigen Durchgang. Gleiche Knochen, Lage und Farben wie die gezeichnete Referenzhand (kthand.js),
   aber ohne die vielen Weichzeichner-Durchgänge auf dem Prozessor. Ohne WebGL2 bleibt alles wie bisher (gezeichnete Hand). */
(function () {
'use strict';
var MAXN = 14, MAXP = 72, MAXW = 20, MAXC = 24;
var VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS = [
'#version 300 es',
'precision highp float;',
'uniform vec4 uN[' + (5 * MAXN) + '];',   /* Fingerkette: x, y, halbe Breite, Stelle s */
'uniform int uCnt[5];',
'uniform vec2 uPalm[' + MAXP + ']; uniform int uPalmN;',
'uniform vec2 uWeb[' + MAXW + ']; uniform int uWebN;',
'uniform vec2 uCuff[' + MAXC + ']; uniform int uCuffN; uniform vec4 uCuffI; uniform vec4 uCuR; uniform vec2 uSq; uniform vec4 uCu2; uniform vec3 uWr; uniform vec4 uCu3; uniform vec4 uCu4;',   /* Bündchen: Mitte x, Oberkante y, Länge, an */
'uniform vec2 uU[5]; uniform vec4 uTilt[5]; uniform vec4 uCut[5]; uniform vec4 uFI[5]; uniform vec2 uK[5]; uniform vec4 uTint[5];',
'uniform vec3 cKn, cBase, cWr, cWr2, cLight, cShade, cFing, cTip, cLine, cDk, cDkc, cHi, cEsc, cRim, cArm, cCol;',
'uniform float uLs, uOw, uGlow, uGa, uRim, uSc, uMask, uRimOn, uAA, uWy, uWarm;',
'uniform float uPr[5]; uniform vec4 uSty; uniform vec4 uSty2; uniform vec4 uSty3; uniform vec4 uSty4;',   /* 13.12. Hände 2: gedrückte Finger (0..1) und Stilschalter x Anschlag, y Saum nur Lichtseite, z warme Tönung, w Beugung */
'uniform vec3 uThen; uniform vec2 uOrg; uniform vec2 uFade; uniform vec4 uVP; uniform float uPt;',
'out vec4 o;',
'float cro(vec2 a, vec2 b){return a.x*b.y-a.y*b.x;}',
'float sdUC(vec2 p, vec2 pa, vec2 pb, float ra, float rb){',
'  p-=pa; pb-=pa; float h=max(dot(pb,pb),1e-3); vec2 q=vec2(dot(p,vec2(pb.y,-pb.x)),dot(p,pb))/h; q.x=abs(q.x);',
'  float b=ra-rb; b=clamp(b,-sqrt(h)*0.98,sqrt(h)*0.98); vec2 c=vec2(sqrt(h-b*b),b); float k=cro(c,q), m=dot(c,q), n=dot(q,q);',
'  if(k<0.) return sqrt(h*n)-ra; else if(k>c.x) return sqrt(h*(n+1.-2.*q.y))-rb; return m-ra;}',
'float sdPoly(vec2 p, int which){',
'  int N = which==0?uPalmN:(which==1?uWebN:uCuffN);',
'  vec2 v0 = which==0?uPalm[0]:(which==1?uWeb[0]:uCuff[0]);',
'  float d=dot(p-v0,p-v0), s=1.;',
'  vec2 vj = which==0?uPalm[N-1]:(which==1?uWeb[N-1]:uCuff[N-1]);',
'  for(int i=0;i<' + MAXP + ';i++){ if(i>=N) break; vec2 vi = which==0?uPalm[i]:(which==1?uWeb[i]:uCuff[i]);',
'    vec2 e=vj-vi, w=p-vi, b=w-e*clamp(dot(w,e)/max(dot(e,e),1e-4),0.,1.); d=min(d,dot(b,b));',
'    bvec3 c=bvec3(p.y>=vi.y,p.y<vj.y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s*=-1.; vj=vi; }',
'  return s*sqrt(d);}',
'float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}',
'float smax(float a,float b,float k){return -smin(-a,-b,k);}',
'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}',
'vec3 sc3(vec3 c){return c/255.;}',
'float HP(vec2 p, float dP){',
'  float e=max(0.,-dP); float pal=1.-exp(-e/11.); float h=20.*pal;',
'  vec2 dq0=(p-vec2(262.,330.))/vec2(130.,160.); h+=13.*exp(-dot(dq0,dq0))*pal;',
'  vec2 dth=(p-uThen.xy)/uThen.z; h+=10.*exp(-dot(dth,dth)*1.4)*pal;',
'  for(int i=1;i<5;i++){ vec2 K=uK[i]; float r=uFI[i].w*0.55; vec2 q=p-K-uU[i]*4.; h+=4.*(1.+uSty3.x*0.6)*exp(-dot(q,q)/(r*r*1.8))*pal;',
'    vec2 W=vec2(262.+(K.x-262.)*0.45,400.), ab=W-K; float t=clamp(dot(q,ab)/dot(ab,ab),0.,1.); vec2 dq=q-ab*t; h+=2.2*(1.+uSty3.x*1.4)*exp(-dot(dq,dq)/(50.*(1.-uSty3.x*0.35)))*smoothstep(0.,0.15,t)*(1.-t)*pal; }',
'  return h;}',
'float FH(vec2 p, out float dFo, out float dTo){',
'  float hF=0., dF=1e5; dTo=1e5;',
'  for(int c=0;c<5;c++){ int n=uCnt[c]; float dc=1e5, br=1., bs=0.;',
'    for(int i=0;i<' + (MAXN - 1) + ';i++){ if(i>=n-1) break; vec4 A=uN[c*' + MAXN + '+i], B=uN[c*' + MAXN + '+i+1];',
'      float d=sdUC(p,A.xy,B.xy,A.z,B.z); if(d<dc){ dc=d; vec2 ab=B.xy-A.xy; float t=clamp(dot(p-A.xy,ab)/max(dot(ab,ab),1e-3),0.,1.); br=mix(A.z,B.z,t); bs=mix(A.w,B.w,t);} }',
'    float e=max(0.,-dc); float hc=sqrt(max(0.,e*(2.*br-e)))*0.9; if(c==0) hc*=mix(0.,0.9,smoothstep(0.1,0.85,bs));',
'    if(c==0) dTo=dc; hF=max(hF,hc); dF=min(dF,dc); }',
'  dFo=dF; return hF;}',
'float HT(vec2 p){ float dF, dT; float hF=FH(p,dF,dT); return smax(HP(p,smin(sdPoly(p,0),dT,16.)),hF,17.); }',
'void main(){',
'  vec2 fp=vec2(gl_FragCoord.x-uVP.x, uVP.w-(gl_FragCoord.y-uVP.y));',   /* Bildpunkt im Ausschnitt, oben links 0 */
'  vec2 p=uOrg+fp/uSc;',
'  float py0=p.y; if(uSq.y<0.999&&p.y>uSq.x) p.y=uSq.x+(p.y-uSq.x)/uSq.y;',   /* Fotokoordinaten der Hand */
'  float px=1./uSc;',
/* ---- Finger: Abstand, Höhe, Stelle längs und quer zum Finger ---- */
'  float dF=1e5, hF=0., fs=0., fv=0., fr=1.; int fi=-1; float dTop=1e5; float lineIn=0.;',
'  float dFi[5];',
'  for(int c=0;c<5;c++){',
'    int n=uCnt[c]; float dc=1e5, bs=0., bv=0., br=1.;',
'    for(int i=0;i<' + (MAXN - 1) + ';i++){ if(i>=n-1) break; vec4 A=uN[c*' + MAXN + '+i], B=uN[c*' + MAXN + '+i+1];',
'      float d=sdUC(p,A.xy,B.xy,A.z,B.z); if(d<dc){ dc=d; vec2 ab=B.xy-A.xy; float t=clamp(dot(p-A.xy,ab)/max(dot(ab,ab),1e-3),0.,1.); bs=mix(A.w,B.w,t); br=mix(A.z,B.z,t); vec2 nn=normalize(vec2(-ab.y,ab.x)); bv=dot(p-A.xy-ab*t,nn)/max(br,1.);} }',
'    dFi[c]=dc;',
'    float e=max(0.,-dc); float hc=sqrt(max(0.,e*(2.*br-e)))*0.9; if(c==0) hc*=mix(0.,0.9,smoothstep(0.1,0.85,bs));',
'    if(dc<0.) hF=max(hF,hc);',
'    if(dc<0. && fi<=0){ fi=c; fs=bs; fv=bv; fr=br; }',   /* Zeigefinger liegt oben (Reihenfolge wie gezeichnet) */
'    dF=min(dF,dc);',
'  }',
/* ---- Handfläche, Schwimmhaut, Hand gesamt ---- */
'  float dPalm=sdPoly(p,0), dWeb=sdPoly(p,1), dP=min(dPalm,dWeb);',
'  float d=smin(dP,dF,7.);',
'  float crease=clamp((min(dP,dF)-d)/3.5,0.,1.)*smoothstep(-7.,-1.,d);',   /* Prüfrunde 2: nur an der Außenkante, innen entstanden V-Nähte */   /* Mulden zwischen Fingern und Handfläche */
/* Fugen zwischen Fingern: wo ein Finger an einem anderen anliegt, außerhalb der Handfläche */
'  float gapL=0.;',
'  for(int c=1;c<5;c++){ for(int k=0;k<5;k++){ if(k==c || (k>0 && k<c)) continue; float on=step(dFi[k],0.)*smoothstep(-2.,3.,dP); gapL=max(gapL, on*(1.-smoothstep(uOw*0.7,uOw*1.3,abs(dFi[c]-uOw*0.5)))*step(0.,dFi[c]+uOw*0.2)); } }',
'  if(uMask>.5){ float a=1.-smoothstep(uOw-px,uOw+px,d); o=vec4(a); return; }',
'  float pal=1.-exp(-max(0.,-smin(dPalm,dFi[0],16.))/11.);',
'  float dPH=smin(dPalm,dFi[0],16.);',
'  float h=smax(HP(p,dPH),hF,17.);',
'  vec2 gr=vec2(0.);',
'  if(d<uOw+px){ float ep=0.8*px; gr=vec2(HT(p+vec2(ep,0.))-h,HT(p+vec2(0.,ep))-h)/ep; }',
'  vec3 n=normalize(vec3(-gr,1.));',
'  float tiltS=0.;',
'  if(fi>=0 && dF<=dP+2.){ vec4 cu=uCut[fi], tl=uTilt[fi]; float tt = fs<cu.y?tl.x:(fs<cu.z?tl.y:tl.z); tiltS=tt*smoothstep(-0.05,0.08,fs); n=normalize(n+vec3(uU[fi]*sin(tiltS)*0.9,0.)); }',
'  vec3 L=normalize(vec3(uLs*0.45,-0.55,0.9));',
'  float dif=dot(n,L);',
/* Grundfarbe: Handrücken senkrechter Verlauf, Finger kräftiger getönt, Kuppe heller */
'  float gy=clamp((p.y-205.)/271.,0.,1.);',
'  vec3 alb= gy<0.42?mix(sc3(cKn),sc3(cBase),gy/0.42):(gy<0.86?mix(sc3(cBase),sc3(cWr),(gy-0.42)/0.44):mix(sc3(cWr),sc3(cWr2),(gy-0.86)/0.14));',
'  float isF = (fi>=0)?smoothstep(2.+10.*K2.w,-6.-12.*K2.w,dF-dP):0.;',
'  if(fi>=0){ float s=fs; float a= s<0.3?mix(0.,0.5,clamp(s/0.3,0.,1.)):(s<0.72?mix(0.5,0.45,(s-0.3)/0.42):mix(0.45,0.85,(s-0.72)/0.28)); vec3 fc= s<0.72?sc3(cFing):mix(sc3(cFing),sc3(cTip),(s-0.72)/0.28); alb=mix(alb,fc,min(1.,a*(1.+uSty3.w))*isF*(fi==0?0.8:1.)); }',
/* Licht: weiche Schattenseite in warmem Schattenton, Lichtseite heller, Glanz */
'  float w=clamp((dif+0.55)/1.55,0.,1.);',
'  vec3 shc=mix(sc3(cDkc),sc3(cShade),0.35);',
'  float al=dot(alb,vec3(0.3,0.59,0.11)); alb=max(vec3(0.),mix(vec3(al),alb,1.18));',
'  vec3 col=mix(mix(shc,alb,0.3), alb*1.02, smoothstep(0.2,0.85,w));',
'  float lat=clamp((p.x-262.)*uLs/150.,-1.,1.); col*=1.+(0.1+0.08*uSty3.y)*lat-0.02; col=mix(col,mix(sc3(cShade),sc3(cDkc),0.4),(0.5+0.2*uSty3.y)*smoothstep(0.15,-0.9,lat));',
'  col=mix(col, mix(sc3(cLight),sc3(cHi),0.5), smoothstep(0.80,1.0,w)*0.42);',
'  col*=1.-0.16*smoothstep(0.3,1.,gy)*(1.-isF);',   /* Prüfrunde 3: zum Handgelenk etwa 16 % dunkler */
/* Prüfrunde 2: vier weiche Stufen wie im Referenzbild (Schatten #C67440 bis Licht #FCD199), Knöchel heller mit kleinen Lichtpunkten */
'  float v=clamp(w*0.6+0.4*(lat*0.5+0.5),0.,1.); float vq=floor(v*3.); float vs=(vq+smoothstep(0.38,0.62,fract(v*3.)))/3.;',
'  vec3 stc= vs<0.34?mix(mix(sc3(cShade),sc3(cDkc),0.25),mix(sc3(cShade),alb,0.5),vs/0.34):(vs<0.67?mix(mix(sc3(cShade),alb,0.5),alb,(vs-0.34)/0.33):mix(alb,mix(alb,sc3(cLight),0.6),(vs-0.67)/0.33));',
'  col=mix(col,stc*(0.96+0.08*w),0.6);',
'  for(int i=1;i<5;i++){ vec2 q=(p-uK[i]-uU[i]*2.)/(uFI[i].w*0.42); float kq=exp(-dot(q,q)*2.); col=mix(col,mix(alb,sc3(cLight),0.5)*1.04,0.28*(1.+uSty3.x)*kq*pal*smoothstep(0.3,0.7,w)); vec2 q2=(p-uK[i]-uU[i]*2.-vec2(-uLs*2.,-2.))/(uPt*1.3); col=mix(col,sc3(cHi),0.3*exp(-dot(q2,q2))*pal); }',
'#if H3_SEH',
'  if(K2.y>0.){ for(int i=1;i<5;i++){ vec2 K=uK[i]+uU[i]*2.; vec2 W=uWr.xy+vec2((float(i)-2.5)*uWr.z*0.16,0.); vec2 ab=K-W; float t=clamp(dot(p-W,ab)/max(dot(ab,ab),1.),0.,1.); vec2 nr=normalize(vec2(-ab.y,ab.x)); float sd=dot(p-W-ab*t,nr); float tw=uPt*(1.2+0.5*t); float fo=mix(smoothstep(0.12,0.55,t),smoothstep(0.38,0.72,t),K3.y)*(1.-smoothstep(0.86,1.,t))*pal;',
'      float rl=exp(-pow((sd+uLs*tw*0.45)/tw,2.)); float rs=exp(-pow((sd-uLs*tw*0.9)/tw,2.)); col=mix(col,mix(alb,sc3(cLight),0.6)*1.05,0.34*K2.y*rl*fo); col=mix(col,mix(sc3(cShade),sc3(cDkc),0.3),0.22*K2.y*rs*fo);',
'      vec2 q3=(p-K-vec2(-uLs*1.5,-1.))/(uFI[i].w*0.22); col=mix(col,mix(sc3(cLight),sc3(cHi),0.6),0.4*K2.y*exp(-dot(q3,q3)*1.5)*pal); vec2 q4=(p-K-vec2(uLs*uFI[i].w*0.25,uFI[i].w*0.18))/(uFI[i].w*0.28); col=mix(col,mix(sc3(cShade),sc3(cDkc),0.3),0.2*K2.y*exp(-dot(q4,q4)*1.5)*pal); } }',   /* Hände 3: Sehnenfächer und Knöchelbuckel (Themenbilder 3 und 5) */
'#endif',
'  vec3 R=reflect(-L,n); float spec=pow(max(0.,R.z),40.)*0.06;',
'  col+=sc3(cHi)*spec*(0.55+0.45*isF);',
/* Mulden und Fugen */
'  col*=1.-0.38*crease;',
'  for(int i=1;i<4;i++){ vec2 Ka=uK[i], Kb=uK[i+1]; vec2 m=(Ka+Kb)*0.5+vec2(0.,length(Kb-Ka)*0.42); vec2 q=(p-m)/vec2(length(Kb-Ka)*0.42,length(Kb-Ka)*0.95); col=mix(col,sc3(cDkc),(0.4+0.12*uSty3.z)*exp(-dot(q,q)*2.2)*pal); }',
/* Gelenkfalten und Nägel im Fingerrahmen */
'  if(fi>=0 && isF>0.5){',
'    vec4 FI=uFI[fi]; float La=FI.x, tw=FI.y, sEnd=FI.z; vec4 cu=uCut[fi];',
'    float sl=fs*La, vl=fv*fr;',
'    for(int j=0;j<2;j++){ float js=(j==0?cu.y:cu.z); if(fi==0 && j==1) break; float jl=js*La; float str=j==0?1.:0.8;',
'      for(int k=0;k<=0;k++){ float off=float(k)*(j==0?0.24:0.12)*fr; float bow=0.3*fr*(1.-(vl*vl)/(fr*fr+1e-3)); float dd=abs(sl-(jl+off+bow*0.25));',
'        float ln=(uSty3.z>.5?smoothstep(2.6,0.6,dd):smoothstep(1.6,0.4,dd))*smoothstep(fr*0.85,fr*0.45,abs(vl)); col=mix(col,sc3(cDk)*0.6,(uSty3.z>.5?0.12:0.2)*ln*str);',
'        float hl=smoothstep(1.4,0.3,abs(sl-(jl+off+bow*0.25)-2.2))*smoothstep(fr*0.8,fr*0.4,abs(vl)); col=mix(col,sc3(cHi),0.12*hl*str); } }',
'    { float sT0=1.-tw*0.47*0.3/La; vec2 tq2=vec2((sl-(sT0*La-tw*0.55))/(tw*0.7),(vl+uLs*tw*0.1)/(tw*0.45)); col=mix(col,mix(sc3(cLight),vec3(1.,0.86,0.56),0.5),0.8*exp(-dot(tq2,tq2)*1.2)); }',   /* Kuppenlicht (Prüfrunde 3) */
'    if(fi>0){ float jl=cu.y*La; float cw=smoothstep(fr*0.95,fr*0.3,abs(vl));',
'      float cap=exp(-pow((sl-(jl-tw*0.25))/(tw*0.38),2.)); col=mix(col,mix(alb,sc3(cLight),0.7)*1.06,0.55*cap*cw);',   /* Prüfrunde 5: angedeutete Beugung im Mittelgelenk: heller Knöchelbuckel, dahinter ein weiches Schattenband; 13.12.: kräftiger (Beugung über Licht statt Länge) */
'      float bnd=exp(-pow((sl-(jl+tw*0.42))/(tw*0.42),2.)); col=mix(col,mix(sc3(cShade),sc3(cDkc),0.35),0.45*bnd*(0.6+0.4*cw)*(1.-0.8*min(1.,max(K3.x,K3.y)))); }',
'    float bend=0.;',
'    { float pf=uPr[fi]*uSty.x; bend=clamp(max(uSty.w*(fi>0?1.:0.4), pf*0.9),0.,1.);',
'      float jd=cu.z*La, jp=cu.y*La; float cwd=smoothstep(fr*1.0,fr*0.2,abs(vl)); float sdv=clamp(-vl*uLs/max(fr,1.),-1.,1.);',
'      if(fi>0){',
'        float up=smoothstep(jp-tw*1.4,jp-tw*0.1,sl)*(1.-smoothstep(jp-tw*0.1,jp+tw*0.35,sl)); col=mix(col,mix(alb,sc3(cLight),0.55)*1.05,0.32*bend*up*(0.5+0.5*cwd));',   /* Grundglied steigt zum Mittelgelenk: heller */
'        float kn=exp(-pow((sl-(jp-tw*0.05))/(tw*0.26),2.))*smoothstep(fr*0.9,fr*0.1,abs(vl+uLs*fr*0.15)); col=mix(col,mix(alb,sc3(cHi),0.6)*1.1,0.55*bend*kn);',   /* Knöchel am Mittelgelenk glänzt */
'        float mid=smoothstep(jp+tw*0.15,jp+tw*0.55,sl); float shd=mix(0.24,0.08,clamp(sdv*0.5+0.5,0.,1.)); if(uSty3.z>.5) col*=1.-0.7*shd*bend*mid; else col=mix(col,mix(sc3(cShade),sc3(cDkc),0.3),shd*bend*mid*(uSty2.w>.5?0.5:1.));',   /* Mittel- und Endglied fallen zur Taste ab: im Schatten */
'        for(int k=0;k<3;k++){ float ko=jp+tw*(-0.02+0.13*float(k)); float bw=0.22*fr*(vl*vl)/(fr*fr+1e-3); float wl=smoothstep(px*1.1+0.3,0.,abs(sl-ko-bw))*smoothstep(fr*0.6,fr*0.1,abs(vl)); col=mix(col,sc3(cDk)*0.75,0.16*wl*bend*(1.-uSty3.z)); }',   /* Knöchelfalten */
'        float dc2=exp(-pow((sl-(jd-tw*0.02))/(tw*0.16),2.))*cwd; col=mix(col,sc3(cDkc)*0.9,0.28*bend*dc2*(1.-0.6*uSty3.z));',   /* Falte am Endgelenk */
'        float dtl=smoothstep(jd+tw*0.1,jd+tw*0.5,sl)*(1.-smoothstep(sEnd*La-tw*0.5,sEnd*La,sl)); col=mix(col,mix(alb,sc3(cLight),0.4),0.18*bend*dtl*smoothstep(0.,0.6,sdv));',   /* Endglied: Lichtkante */
'      }',
'      float tipE=smoothstep(sEnd*La-tw*0.9,sEnd*La-tw*0.1,sl)*cwd; col=mix(col,mix(sc3(cLight),mix(sc3(cCol),vec3(1.),0.55),0.5),0.45*pf*tipE);',   /* gedrückte Kuppe hell in Notenfarbe */
'    }',
'#if H3_BEUG',
'    if(K3.x>0.&&fi>0){ float b=K3.x*(1.-smoothstep(0.,0.3,uPr[fi]*uSty.x)); float jp=cu.y*La, jd=cu.z*La; float cwd=smoothstep(fr*1.05,fr*0.15,abs(vl)); float sdv=clamp(-vl*uLs/max(fr,1.),-1.,1.);',
'      float up=smoothstep(jp-tw*1.6,jp-tw*0.2,sl)*(1.-smoothstep(jp-tw*0.2,jp+tw*0.2,sl)); col=mix(col,mix(col,sc3(cLight),0.5)*1.03,0.35*b*up*cwd);',   /* Grundglied steigt zum Mittelgelenk */
'      vec2 kq=vec2((sl-(jp-tw*0.05))/(tw*0.32),(vl+uLs*fr*0.18)/(fr*0.55)); col=mix(col,mix(sc3(cLight),sc3(cHi),0.5),0.45*b*exp(-dot(kq,kq)*1.4));',   /* Knöchelkuppe */
'      float mid=smoothstep(jp+tw*0.05,jp+tw*0.9,sl); float dk=mix(0.26,0.1,clamp(sdv*0.5+0.5,0.,1.)); { float kd=dk*b*mid*(1.-0.4*smoothstep(jd,sEnd*La,sl)); col*=1.-kd*0.85; col=mix(col,col*col*1.15,min(1.,kd*0.7)); }',   /* Mittel- und Endglied fallen ab: nur dunkler, kein Farbton */
'      { float bw=0.25*fr*(vl*vl)/(fr*fr+1e-3); float wl=exp(-pow((sl-(jp+tw*0.16)+bw)/(px*2.2+tw*0.06),2.))*smoothstep(fr*0.7,fr*0.2,abs(vl)); col*=1.-0.1*b*wl; }',   /* eine weiche Falte auf dem Knöchel (Prüfer: dünne Linien wirkten gepunktet) */
'      float dlq=exp(-pow((sl-jd)/(px*2.+tw*0.07),2.))*smoothstep(fr*0.6,fr*0.1,abs(vl)); col*=1.-0.1*b*dlq;',
'      float tipE=smoothstep(sEnd*La-tw*0.8,sEnd*La-tw*0.15,sl); col=mix(col,mix(col,sc3(cLight),0.6),0.25*b*tipE*smoothstep(0.,0.8,sdv)); }',   /* Hände 3: Beugung über Form und Licht (Themenbilder 3 und 5) */
'#endif',
'    float nl=min(La*0.2,tw*0.88)*(uSty4.x>.5?0.78:1.)*(fi>0?1.-0.35*min(1.,K3.x):1.), nw=tw*(uSty4.x>.5?0.5:0.6), sT=1.-tw*0.47*0.3/La, nc=(sT-nl/La*0.5)*La;',
'    vec2 nq=vec2((sl-nc)/(nl*0.5),(vl-uLs*tw*0.03)/(nw*0.5)); float ne=length(nq);',
'    if(ne<1.15&&uCu4.x>0.){ float k=uCu4.x; float nin=smoothstep(1.,0.62,ne); float ax=clamp(nq.x*0.5+0.5,0.,1.); vec3 pk=mix(col,vec3(0.97,0.78,0.74),0.55); vec3 fe=mix(col,vec3(1.,0.95,0.9),0.75); vec3 nf=mix(pk,fe,smoothstep(0.55,0.95,ax));',
'      col=mix(col,nf,(0.22+0.3*bend)*k*nin);',
'      col=mix(col,sc3(cDk)*0.7,0.16*k*smoothstep(0.75,1.,ne)*smoothstep(1.12,0.98,ne)*smoothstep(0.35,-0.2,nq.x));',
'      float g=exp(-pow((nq.x-0.15)*1.6,2.)*3.-pow(nq.y-uLs*0.35,2.)*18.); col=mix(col,vec3(1.,0.98,0.95),0.32*k*g); }',
'    else if(ne<1.15){ float nin=smoothstep(1.,0.88,ne); vec3 nc0=mix(sc3(cLight),vec3(0.96,0.84,0.8),0.5); col=mix(col,mix(nc0,vec3(1.,0.93,0.9),clamp(nq.x*0.5+0.5,0.,1.)),(0.3+0.35*bend)*(1.-0.45*uSty3.z)*nin);',
'      col=mix(col,sc3(cDk)*0.6,(0.18+0.3*bend)*smoothstep(0.85,1.,ne)*smoothstep(1.15,1.,ne));',
'      float g=exp(-dot(nq-vec2(0.2,uLs*0.3),nq-vec2(0.2,uLs*0.3))*14.); col=mix(col,vec3(1.,0.98,0.95),0.3*g); }',
'  }',
/* Hautkörnung, fest */
'  float gn=noise(fp*0.5)-0.5; col*=1.+gn*0.05*uSty2.y;',
/* Tastenlicht: Finger über einer klingenden Taste nehmen deren Farbe an */
'  float tq=0.;',
'  for(int i=0;i<5;i++){ vec4 T=uTint[i]; if(T.w<=0.) continue; float r=length(p-T.xy)/(T.z*1.25); float a=r<0.35?mix(0.95,0.6,r/0.35):mix(0.6,0.,clamp((r-0.35)/0.65,0.,1.)); a*=T.w; tq=tq+a*(1.-tq); }',
'  vec3 cc=sc3(cCol); float cs=max(cc.r,max(cc.g,cc.b)); vec3 csat=clamp((cc-cs*0.55)/(1.-0.55),0.,1.)*cs;',
'  float warm=clamp((cc.r-cc.b)*1.6+0.35,0.,1.); float lc=max(dot(col,vec3(0.3,0.59,0.11)),1e-3), lq=max(dot(cc,vec3(0.3,0.59,0.11)),1e-3);',
'  if(uSty2.w>.5&&warm<0.5){ col=mix(col,col*0.92+cc*0.22,tq*0.6); col+=cc*tq*0.08*(0.5+0.5*n.z); col=min(col,vec3(1.)); }',
'  else if(uSty.z>.5){ vec3 cl=clamp(mix(cc,csat,0.4)*lc/lq*1.08,0.,1.); vec3 tcol=mix(mix(col,cl,0.55),mix(cc,csat,0.4)*(0.9+0.25*w),warm); col=mix(col,tcol,tq*mix(0.34,0.6,warm)*(uSty2.w>.5?(uSty3.z>.5?0.35:0.6):1.)); col+=cc*tq*mix(0.10,0.16,warm)*(0.5+0.5*n.z); col=min(col,vec3(1.)); }',   /* 13.12.: kalte Tastenfarben behalten die Helligkeit der Haut (kein Lila-Grau) */
'  else { col=mix(col, mix(cc,csat,0.4)*(0.9+0.25*w), tq*0.6); col+=cc*tq*0.16*(0.5+0.5*n.z); col=min(col,vec3(1.)); }',
/* Saum innen: Licht- und Schattenseite, satte Farbkante */
'  float e=-d; vec2 nxy=length(gr)>1e-4?normalize(gr):vec2(0.);',
'  float side=dot(-nxy,normalize(vec2(uLs,-0.4)));',   /* Rand zeigt zur Lichtseite */
'  float rimB=exp(-e/(uRim*0.5));',
'  vec3 rimC = uRimOn>.5?sc3(cRim):sc3(cLight);',
'  float rimS=((uSty.y>.5&&uRimOn>.5)?smoothstep(0.35,0.9,side):smoothstep(0.,0.7,side))*(1.-K2.w*smoothstep(0.,0.4,crease)); float rimB2=(uSty.y>.5&&uRimOn>.5)?exp(-e/(uRim*0.32)):rimB;',
'  if(uSty2.z>.5&&uRimOn>.5) rimC=mix(rimC,sc3(cLight),uSty4.y>.5?0.:uSty4.x>.5?0.2:(uSty3.z>.5?0.35:(uSty2.w>.5?0.75:0.45)));',
'  col=mix(col,mix(rimC,sc3(cHi),0.3+0.15*uCu4.y),min(1.,(uRimOn>.5?(uSty4.x>.5?0.8:(uSty2.z>.5?(uSty2.w>.5?0.4:0.55):0.85)):0.35)*(1.+0.6*uCu4.y))*rimB2*rimS);',
'  col=mix(col,sc3(cDkc)*0.85,0.5*exp(-e/(uRim*0.75))*smoothstep(0.,0.8,-side));',
'  float lsd=(uSty.y>.5&&uRimOn>.5)?smoothstep(0.3,0.85,side):smoothstep(0.05,0.5,side);',
'  vec3 escC=(uSty2.w>.5&&uRimOn>.5&&uSty4.y<.5)?mix(sc3(cEsc),sc3(cLight),0.6):sc3(cEsc);',
'  col=mix(col,escC,min(1.,(uSty2.z>.5&&uRimOn>.5?0.45:0.8)*(1.+0.5*uCu4.y))*smoothstep(uPt*2.8*(1.+0.3*uCu4.y),uPt*1.6,e)*lsd);',
'  col=mix(col,mix(sc3(cEsc),sc3(cCol),uRimOn>.5?0.15:0.4),0.7*smoothstep(uPt*1.3,uPt*0.5,e)*lsd);',   /* Prüfrunde 7: Saum als Verlauf, außen satter (Spielhand 10x #E98B39 > #FEBF68 > #FED393) */
'  col=mix(col,mix(sc3(cEsc),sc3(cCol),0.35),(uSty2.w>.5||(uSty.y>.5&&uRimOn>.5)?0.:0.5)*smoothstep(uPt*1.9,uPt*1.,e)*smoothstep(0.05,0.5,-side));',   /* Prüfrunde 5: schmaler, satterer Saum auch auf der Schattenseite (Spielhand 10x) */   /* Lichtsaum 2 pt (Spezifikation 8.1, Prüfrunde 2) */
/* Fugen zwischen anliegenden Fingern */
'  if(uSty4.x>.5) col=mix(col,min(vec3(1.),mix(cc,vec3(1.),0.35)*1.1),0.75*tq*exp(-e/(uRim*0.7)));',
'#if H3_SAUM',
'  if(K2.x>0.){ float sg=mix(0.45+0.55*smoothstep(-0.6,0.8,side),0.15+0.85*smoothstep(-0.2,0.8,side),KR.w); col=mix(col,min(vec3(1.),mix(cc,vec3(1.),0.3)*1.08),K2.x*0.7*sg*smoothstep(uPt*1.4,uPt*0.3,e)*(1.-smoothstep(0.,0.4,crease))); }',   /* Hände 3: Lichtsaum in Notenfarbe innen an der Kante */   /* Taste leuchtet den Rand des spielenden Fingers an */
'#endif',
'  col=mix(col,sc3(cLine),0.85*gapL);',
'  float skin=1.-smoothstep(-px,px,d);',
/* Kontur außen (eine Linie um die ganze Hand) */
'  float owS=uOw*mix(1.,0.62,smoothstep(0.25,0.95,lat));',   /* Kontur auf der Lichtseite der Hand dünner (Prüfrunde 7) */
'  float lin=1.-smoothstep(owS-px,owS+px,d);',
'  vec4 res=vec4(mix(sc3(cLine),sc3(cCol)*0.75,K2.x*0.55*smoothstep(-0.2,0.8,side)),1.)*lin;',
/* Leuchten außen: dunkler Schatten leicht nach unten, Schein in der Handfarbe, satter Farbsaum */
'  if(d>0.){',
'    float dd=max(0.,d-uOw);',
'    float dS=max(0.,smin(dP,dF,7.));',
'    vec4 g=vec4(0.);',
'    float sh=0.25*exp(-dd/(uPt*3.));',   /* Prüfrunde 2: Schattenhof höchstens 6 pt, 25 % */
'    g=vec4(vec3(12.,6.,20.)/255.*sh,sh);',
'    float gc=uGa*0.3*exp(-dd/(uPt*4.))*(uRimOn>.5?uSty2.x:1.);',
'    vec4 gl=vec4(sc3(cCol)*gc,gc*0.85); gl=min(gl,vec4(1.));',
'    g=gl+g*(1.-gl.a);',
'    float tqo=0.; for(int i=0;i<5;i++){ vec4 T=uTint[i]; if(T.w<=0.) continue; float r=length(p-T.xy)/T.z; tqo=max(tqo,T.w*(1.-smoothstep(0.,0.55,r))); }',
'    vec4 tg=vec4(sc3(cCol),1.)*tqo*0.9*exp(-dd/(uGlow*0.55)); g=tg+g*(1.-tg.a);',
'    if(uSty.x>.5){ for(int c=0;c<5;c++){ float pf=uPr[c]; if(pf<=0.) continue; int n=uCnt[c]; vec4 T=uN[c*' + MAXN + '+n-1]; vec4 T0=uN[c*' + MAXN + '+n-2]; vec2 ax=normalize(T.xy-T0.xy); vec2 q=p-T.xy-ax*T.z*0.55; vec2 ql=vec2(dot(q,ax),dot(q,vec2(-ax.y,ax.x)))/vec2(T.z*1.1,T.z*1.9); float k=exp(-dot(ql,ql)*1.6)*pf; vec4 hot=vec4(mix(sc3(cCol),vec3(1.),0.45)*k,k*0.9); g=hot+g*(1.-hot.a); } }',   /* Anschlag: heller Kontaktpunkt vor der Kuppe */
'#if H3_GLOWO',
'    if(K2.x>0.){ float m1=1e5,m2=1e5; for(int c=0;c<5;c++){ float q=dFi[c]; if(q<m1){m2=m1;m1=q;} else if(q<m2) m2=q; } float gp=1.-smoothstep(uPt*2.,uPt*6.,m2); float sg=mix(0.4+0.6*smoothstep(-0.5,0.6,lat),0.12+0.88*smoothstep(-0.3,0.7,lat),KR.w)*(1.-0.85*gp*KR.w); float kb=K2.x*sg*(0.55*exp(-dd/(uPt*1.2))+0.35*exp(-dd/(uPt*4.5))); vec4 bl=vec4(min(vec3(1.),mix(sc3(cCol),vec3(1.),0.2))*kb,kb*0.9); g=bl+g*(1.-bl.a); }',   /* Hände 3: Leuchtsaum außen (2 bis 3 pt) mit weichem Schein */
'#endif',
'    res=res+g*(1.-res.a);',
'  }',
/* Kontaktschatten unter den Kuppen (unter der Haut, sichtbar als Hof) */
'  vec4 sk=vec4(col,1.)*skin;',
'  res=sk+res*(1.-sk.a);',
/* Bündchen: dunkles Strickbündchen über dem Handgelenk */
'  if(uCuffI.w>.5){ float dc=sdPoly(p,2); float ca=1.-smoothstep(-px,px,dc);',
'    float yy=(p.y-uCuffI.y)/uCuffI.z; float fade=1.-smoothstep(0.45,1.,yy);',
'    float rib=0.5+0.5*sin((p.x-uCuffI.x)*6.2832/(uPt*3.4)); vec3 kc=sc3(cArm)*(0.74+0.44*rib)*(1.-0.25*smoothstep(0.,0.7,yy));',
'    float top=exp(-max(0.,p.y-(uCuffI.y-14.))/12.)*smoothstep(-1.,1.,-dc);',
'    kc=mix(kc,mix(sc3(cArm),sc3(cCol),0.25)*1.25,0.3*top);',
'#if H3_WULST',
'    if(KR.x>0.){ float ry=p.y-uCuffI.y; float roll=smoothstep(-2.,4.,ry)*(1.-smoothstep(10.,18.,ry)); float rsh=smoothstep(14.,20.,ry)*(1.-smoothstep(20.,30.,ry)); kc=mix(kc,kc*1.55+sc3(cCol)*0.06,roll*KR.x); kc*=1.-0.35*rsh*KR.x; }',
'#endif',
'#if H3_SEITE',
'    if(KR.z>0.){ float sd=smoothstep(uPt*3.,0.,abs(dc+uPt*1.2))*(1.-smoothstep(0.2,0.9,yy)); kc=mix(kc,mix(sc3(cCol),sc3(cLight),0.35),sd*KR.z); }',
'#endif',
'    float tl=smoothstep(uPt*1.6,uPt*0.6,abs(dc+uOw*1.1+uPt*0.8))*step(p.y,uCuffI.y+6.); kc=mix(kc,mix(sc3(cCol),sc3(cLight),0.3),0.42*tl*(1.-0.6*K2.z));',   /* Lichtkante oben am Bündchen (Themenbilder), gedämpft */
'#if H3_CUFF',
'    if(K2.z>0.){ float ins=smoothstep(0.,uPt*9.,-dc); kc=mix(kc,sc3(cArm)*(0.86+0.14*rib),0.5*K2.z); kc*=mix(1.,0.55+0.55*ins,K2.z); float lx=clamp((p.x-uCuffI.x)*uLs/40.,-1.,1.); kc*=1.+0.18*K2.z*lx; float rf=smoothstep(uPt*2.6,uPt*0.8,abs(dc+uPt*1.6))*step(p.y,uCuffI.y+8.)*smoothstep(-0.4,0.6,lx); kc=mix(kc,mix(sc3(cCol),sc3(cLight),0.45),0.7*K2.z*rf); float ry2=p.y-uCuffI.y; float rb=smoothstep(-1.,3.,ry2)*(1.-smoothstep(8.,14.,ry2)); float rsb=smoothstep(12.,16.,ry2)*(1.-smoothstep(18.,28.,ry2)); kc=mix(kc,sc3(cArm)*1.9+sc3(cLight)*0.05,0.6*K2.z*rb*(0.55+0.45*lx)); kc*=1.-0.4*K2.z*rsb; }',   /* Hände 3: Bündchen rund (dunkle Ränder, Licht zur Mitte), Reflex nur oben auf der Lichtseite */
'#endif',
'    float cl=(1.-smoothstep(uOw*1.1-px,uOw*1.1+px,abs(dc)))*(1.-smoothstep(0.35,0.9,yy))*(1.-0.7*K2.z);',
'    vec4 cv=vec4(kc,1.)*ca*fade; cv=vec4(sc3(cLine),1.)*cl*0.4*fade+cv*(1.-cl*0.4*fade);',
'    float shd=exp(-max(0.,-(p.y-(uCuffI.y-12.)))/(9.+6.*K2.z))*(1.-ca)*skin*(0.28+0.22*K2.z)*step(p.y,uCuffI.y+20.);',
'    res.rgb*=1.-shd;',
'    res=cv+res*(1.-cv.a); }',
'  float fd=1.-smoothstep(uFade.x,uFade.y,py0); res*=fd;',
'  o=res;',
'}'
].join('\n');

var G = null;
/* 13.12. Hände 2: Stilschalter, Werte nach sechs blinden Prüfrunden (Präludium C-Dur, Glut und Kristall).
   0 Anschlag an, 1 Kristall-Saum nur Lichtseite, 2 warme Tönung, 3 Beugung freier Finger, 4 Kürzung gedrückter Finger (ganz), 5 Verkürzung hinter dem Mittelgelenk (frei),
   6 Zusatzverkürzung gedrückt, 7 Konturbreite, 8 Daumenlänge, 9 Außenschein bei kalter Kante, 10 Hautkörnung, 11 Tastenlicht an der Kuppe, 12 ruhigere kalte Kante,
   13 Fingerbreite, 14 Größe des Tastenlichts, 15 Fixes Runde 3 (kein dunkler Hof, kalte Tönung als Licht), 16 Knöchel und Sehnen, 17 gemalter Querverlauf,
   18 Fixes Runde 4 (Daumen-Anschlag, weiche Falten, ruhige Nägel), 19 Fingertönung. Mit KTHandGL.sty([...]) ohne Neuladen umschaltbar (Vergleichsbilder). */
/* Bündchen-Stil (13.12., Hände 3): 0 Oberkante höher (Bildpunkte im Handbild), 1 Breite je Gelenkbreite, 2 Wulst, 3 farbige Seitenkante,
   5 Drehpunkt der Stauchung über der Knöchellinie, 6 Leuchtsaum in Notenfarbe, 7 Sehnen und Knöchelbuckel, 8 Bündchen mit Volumen, 9 ruhige Tönung und kein Saum in der Schwimmhaut, 10 Leuchtsaum nur zur Lichtseite und nicht in den Fingerlücken,
   11 Beugung über Kontur und Licht (blind zweimal verloren, aus), 12 größter Winkel des freien Daumens in Grad (0 = aus), 13 Anteil der Drehung, 14 ruhigere Gelenke und kürzere Sehnen (blind verloren, aus), 15 natürlichere Nägel (weicher Rand, Nagelhaut, helle freie Kante), 16 kräftigere Lichtkante */
var CU = [22, 1.35, 0, 0, 0.9, 0.001, 1.2, 1.2, 1, 1, 1, 0, 24, 1, 0, 1.6, 2];   /* 13.12. Hände 3, Marvins Wahl „die empfohlene Hand“ (blind Runde 4 und 5 vorn). 15/16 Nägel und Lichtkante: blind Runde 11 bei beiden Prüfern vorn (74,5/77 gegen 65/66). Alte Hand: [0, 1.4, 0, 0, 1, 0, 0, 0, 0, 0, 0] */
var STY = [1, 1, 1, 0, 0.05, 1, 0.35, 0.9, 1, 0.3, 0, 1, 1, 1.12, 0.8, 1, 1.2, 1, 1, 0.3, 1, 1];   /* 13.12. Hände 3: 16 Knöchel und Sehnen 0.5 > 1.2 */
function sh(gl, t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error((t === gl.VERTEX_SHADER ? 'VS: ' : 'FS: ') + (gl.getShaderInfoLog(x) || 'ohne Meldung')); return x; }
/* 13.12. Leistung 6.6.3: Marvins Handytest zeigte, dass die Grafikchip-Hand auf dem Handy ausstieg und die alte Prozessor-Hand (Rechenstrang) übernahm
   (44 statt 56 bis 60 Bilder/s). Darum: (1) Teile von Hände 3, die laut CU aus sind, werden gar nicht erst in den Shader übersetzt (gleiches Aussehen, kürzerer Shader);
   (2) scheitert Übersetzen oder Binden, kommt eine schlankere Stufe statt der Prozessor-Hand: Stufe 1 ohne die beiden Schleifen pro Bildpunkt (Sehnen, Leuchtsaum außen),
   Stufe 2 wie 6.6.2 ohne Hände-3-Teile im Shader; (3) nach verlorenem Kontext neu aufbauen statt für immer aus. Der Leistungstest zeigt Stufe, Grund und Fehlermeldung. */
function fsFor(lv) {
  var on = function (v) { return v ? 1 : 0; }, all = lv < 2, loops = lv < 1;
  var d = ['#define K2 ' + (all ? 'uCu2' : 'vec4(0.)'), '#define K3 ' + (all && (CU[11] || CU[14]) ? 'uCu3' : 'vec4(0.)'), '#define KR ' + (all ? 'uCuR' : 'vec4(0.)'),
    '#define H3_SEH ' + on(loops && CU[7] > 0), '#define H3_GLOWO ' + on(loops && CU[6] > 0), '#define H3_SAUM ' + on(all && CU[6] > 0), '#define H3_BEUG ' + on(all && CU[11] > 0),
    '#define H3_WULST ' + on(all && CU[2] > 0), '#define H3_SEITE ' + on(all && CU[3] > 0), '#define H3_CUFF ' + on(all && CU[8] > 0)];
  var i = FS.indexOf('\n'); return FS.slice(0, i + 1) + d.join('\n') + '\n' + FS.slice(i + 1);
}
function reset() { if (G && G.gl) { G.dead = true; try { var lx = G.gl.getExtension('WEBGL_lose_context'); if (lx) lx.loseContext(); } catch (e) {} } G = null; }
var DG = { lost: 0, tries: 0, errs: [], lv: -1, cms: 0, ren: '', mfu: 0 }, FLV = +((typeof location !== 'undefined' && location.search.match(/[?&]hgl=([0-2])/)) || [0, 0])[1];   /* ?hgl=1 oder 2: schlankere Stufe erzwingen (Vergleich auf dem Handy) */
function init() {
  if (G && !G.ok && G.lostT && DG.lost <= 3 && performance.now() - G.lostT > 1500) G = null;   /* Kontext verloren: nach kurzer Pause neu aufbauen, höchstens dreimal */
  if (G) return G.ok ? G : null;
  G = { ok: false }; DG.tries++;
  try {
    var cv = document.createElement('canvas'); cv.width = 64; cv.height = 64;
    var gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false });
    if (!gl) { G.why = 'kein WebGL2'; DG.errs.push(G.why); return null; }
    try { var ri = gl.getExtension('WEBGL_debug_renderer_info'); DG.ren = String(gl.getParameter(ri ? ri.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || ''); DG.mfu = gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS) || 0; } catch (e) {}
    var pr = null, vs = sh(gl, gl.VERTEX_SHADER, VS), t0 = performance.now();
    for (var lv = FLV; lv < 3 && !pr; lv++) {
      try {
        var p1 = gl.createProgram(); gl.attachShader(p1, vs); gl.attachShader(p1, sh(gl, gl.FRAGMENT_SHADER, fsFor(lv))); gl.linkProgram(p1);
        if (!gl.getProgramParameter(p1, gl.LINK_STATUS)) throw new Error('Binden: ' + (gl.getProgramInfoLog(p1) || 'ohne Meldung'));
        pr = p1; DG.lv = lv;
      } catch (e1) { DG.errs.push('Stufe ' + lv + ': ' + String(e1 && e1.message || e1).replace(/\s+/g, ' ').slice(0, 160)); if (gl.isContextLost()) throw new Error('Kontext beim Übersetzen verloren'); }
    }
    DG.cms = performance.now() - t0;
    if (!pr) throw new Error('kein Shader übersetzbar');
    var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var la = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(pr);
    var U = {}, n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) { var inf = gl.getActiveUniform(pr, i), nm = inf.name.replace(/\[0\]$/, ''); U[nm] = gl.getUniformLocation(pr, nm); }
    var me = { ok: true, cv: cv, gl: gl, pr: pr, U: U, N: new Float32Array(5 * MAXN * 4), P: new Float32Array(MAXP * 2), W: new Float32Array(MAXW * 2), C: new Float32Array(MAXC * 2), ms: 0, n: 0 };
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (me.dead) return; DG.lost++; DG.errs.push('Kontext verloren'); if (G === me) { G = { ok: false, why: 'Kontext verloren', lostT: performance.now() }; } });
    G = me;
    return G;
  } catch (e) { G = { ok: false, why: String(e && e.message || e) }; if (G.why.indexOf('Kontext') >= 0) G.lostT = performance.now(); DG.errs.push(G.why.slice(0, 160)); if (typeof console !== 'undefined') console.warn('KTHandGL', G.why); return null; }
}
function c3(gl, U, k, c) { if (U[k]) gl.uniform3f(U[k], c[0], c[1], c[2]); }
/* Ausschnitt der Hand im Handbild (Bildpunkte), damit nur dort gerechnet wird */
function bbox(geo, cuff, m, tr, W0, H0) {
  var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, add = function (x, y, r) { if (x - r < x0) x0 = x - r; if (x + r > x1) x1 = x + r; if (y - r < y0) y0 = y - r; if (y + r > y1) y1 = y + r; };
  geo.palm.forEach(function (p) { add(p[0], p[1], 0); });
  geo.ch.forEach(function (c) { c.n.forEach(function (q) { add(q[0], q[1], q[2]); }); });
  if (cuff) cuff.forEach(function (p) { add(p[0], p[1], 0); });
  var X0 = Math.max(0, Math.floor(tr(x0 - m, 0)[0])), Y0 = Math.max(0, Math.floor(tr(0, y0 - m)[1])), X1 = Math.min(W0, Math.ceil(tr(x1 + m, 0)[0])), Y1 = Math.min(H0, Math.ceil(tr(0, y1 + m)[1]));
  return [X0, Y0, Math.max(1, X1 - X0), Math.max(1, Y1 - Y0)];
}
/* Hand rendern. q: { pose, O (wie drawRef), W0, H0 (Größe des Handbilds), sc, org: Fotopunkt bei Bildpunkt 0,0, tint: [[x,y,r,pr] in Fotopunkten], mask }
   Ergebnis: { cv, sx, sy, sw, sh } (Ausschnitt der Grafikfläche) und bx, by (Lage im Handbild) */
/* 13.12. Hände 3: freier Daumen höchstens CU[12] Grad von der Handachse (Prüfer: 70 statt 40 bis 50 Grad), Schwimmhaut dreht anteilig mit */
function thumbIn(geo, q) {
  var c = geo.ch[0], n = c.n, L = n.length; if (L < 2 || !geo.wrist) return geo;
  if ((q.tint || []).some(function (t) { return t[3] > 0.3 && n.some(function (e) { return Math.hypot(e[0] - t[0], e[1] - t[1]) < t[2] * 2; }); })) return geo;
  var near = function (sv) { var bi = 0; n.forEach(function (e, i) { if (Math.abs(e[3] - sv) < Math.abs(n[bi][3] - sv)) bi = i; }); return n[bi]; };
  var W = [(geo.wrist.a[0] + geo.wrist.b[0]) / 2, geo.wrist.y], M = geo.ch[2].K, ax = [M[0] - W[0], M[1] - W[1]], B = near(0), Pm = near(0.35), T = n[L - 1], d = [T[0] - Pm[0], T[1] - Pm[1]];
  var ang = Math.atan2(ax[0] * d[1] - ax[1] * d[0], ax[0] * d[0] + ax[1] * d[1]), mx = CU[12] * Math.PI / 180; if (Math.abs(ang) <= mx) return geo;
  var del = -(ang - Math.sign(ang) * mx) * (CU[13] || 1), rot = function (p, a) { var cs = Math.cos(a), sn = Math.sin(a), x = p[0] - B[0], y = p[1] - B[1]; return [B[0] + x * cs - y * sn, B[1] + x * sn + y * cs]; };
  var g2 = Object.assign({}, geo), c2 = Object.assign({}, c), sm = function (s) { var t = Math.min(1, Math.max(0, (s - B[3]) / 0.3)); return t * t * (3 - 2 * t); };
  c2.n = n.map(function (e) { var r = rot(e, del * sm(e[3])); return [r[0], r[1], e[2], e[3]]; });
  if (c.K) c2.K = rot(c.K, del); if (c.u) { var cs = Math.cos(del), sn = Math.sin(del); c2.u = [c.u[0] * cs - c.u[1] * sn, c.u[0] * sn + c.u[1] * cs]; }
  g2.ch = geo.ch.slice(); g2.ch[0] = c2;
  var dch = function (p, ch) { var m = 1e9; ch.n.forEach(function (e) { m = Math.min(m, Math.hypot(e[0] - p[0], e[1] - p[1])); }); return m; };
  if (geo.web) g2.web = geo.web.map(function (w) { var dT = dch(w, c), dI = dch(w, geo.ch[1]), k = dI / ((dT + dI) || 1); return rot(w, del * k * k); });
  return g2;
}
function render(q) {
  var g = init(); if (!g || !g.ok) return null;
  var t0 = performance.now(), gl = g.gl, U = g.U, O = q.O, KT = window.KTHand;
  var geo = q.geo || KT.geomRef(q.pose, O); if (CU[12]) geo = thumbIn(geo, q); var pr = q.pal || KT.palRef(O.pal, O.col, true), P = pr.P;
  var sc = q.sc, org = q.org, tr = function (x, y) { return [(x - org[0]) * sc, (y - org[1]) * sc]; };
  /* Bündchen wie drawRef0 (Runde 40): breiter als das Gelenk, schräg nach außen unten */
  var cuff = null, ci = [0, 0, 1, 0];
  if (O.cuff) {
    var ca = geo.wrist.a, cb = geo.wrist.b, wyc = geo.wrist.y, Wc = (cb[0] - ca[0]) * CU[1] * (1 - (q.wt0 != null ? q.wt0 : (O.wt || 0))) / (1 - (O.wt || 0)), cxm = (ca[0] + cb[0]) * 0.5 + 8, yt = wyc - 20 - CU[0], Lc = Math.max(40, (O.arm || 120) + 10) / Math.min(1, CU[4] || 1), uxc = 0.3;
    var p1 = [cxm - Wc * 0.5, yt + 8], p2 = [cxm + Wc * 0.5, yt - 2], p3 = [cxm + Wc * 0.5 + 46 + uxc * Lc, yt + Lc], p4 = [cxm - Wc * 0.5 - 14 + uxc * Lc, yt + Lc];
    var qd = function (a, c, b, n, out) { for (var k = 1; k <= n; k++) { var s = k / n, u = 1 - s; out.push([u * u * a[0] + 2 * u * s * c[0] + s * s * b[0], u * u * a[1] + 2 * u * s * c[1] + s * s * b[1]]); } };
    cuff = [[p1[0], p1[1] + 14]];
    qd(cuff[0], [p1[0] - 2, p1[1] - 2], [p1[0] + 16, p1[1] - 6], 3, cuff);
    qd([p1[0] + 16, p1[1] - 6], [cxm, yt - 16], [p2[0] - 16, p2[1] - 6], 6, cuff);
    qd([p2[0] - 16, p2[1] - 6], [p2[0] + 4, p2[1] - 2], [p2[0] + 6, p2[1] + 14], 3, cuff);
    cuff.push(p3, p4);
    ci = [cxm, yt, Lc, 1];
  }
  var glowU = O.glow / sc, rimU = O.rim / sc;
  var m = q.mask ? (O.ow + 4) : glowU * 1.6 + 10;
  var bb = bbox(geo, cuff, m, tr, q.W0, q.H0);
  var cv = g.cv; if (cv.width < bb[2] || cv.height < bb[3]) { cv.width = Math.max(cv.width, Math.ceil(bb[2] / 64) * 64); cv.height = Math.max(cv.height, Math.ceil(bb[3] / 64) * 64); }
  var vy = cv.height - bb[3];
  gl.viewport(0, vy, bb[2], bb[3]); gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  /* Finger */
  var PR = [0, 0, 0, 0, 0], TB = [];
  (q.tint || []).forEach(function (t) { TB.push(-1); var best = -1, bd = 1e9; geo.ch.forEach(function (c, i) { c.n.forEach(function (e) { var dx = e[0] - t[0], dy = e[1] - t[1], dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; best = i; } }); }); if (best >= 0 && Math.sqrt(bd) < t[2] * 2) { PR[best] = Math.max(PR[best], Math.min(1, t[3])); TB[TB.length - 1] = best; } });
  var N = g.N; N.fill(0); var cnt = [0, 0, 0, 0, 0], uu = [], tl = [], cut = [], fi = [], kk = [];
  geo.ch.forEach(function (c, i) {
    var n = Math.min(MAXN, c.n.length); cnt[i] = n;
    /* Prüfrunde 3: Gelenke leicht verdickt, dazwischen etwas schlanker, damit die Finger nicht wie Lineale wirken */
    var jc1 = c.cut[1] || 0.5, jc2 = c.cut.length > 3 ? c.cut[2] : 2, gj = function (s) { if (i === 0) return 1; var a = (s - jc1) / 0.07, b = (s - jc2) / 0.06; var bb3 = CU[11] || 0, md = s > jc1 && s < jc2 ? Math.sin(Math.PI * (s - jc1) / ((jc2 - jc1) || 1)) : 0; return 0.975 + (0.06 + 0.14 * bb3) * Math.exp(-a * a) + (0.045 + 0.05 * bb3) * Math.exp(-b * b) - 0.07 * bb3 * md - (s > jc2 ? 0.04 * bb3 : 0); };
    /* Prüfrunde 4: kleiner Finger 52 bis 62 % statt 78 % des Mittelfingers und zu breit; Ring- und Zeigefinger 89 statt 96/100 %. Nur sichtbar verlängert, die Richtung bleibt (Kuppe bleibt über ihrer Taste) */
    var lm = [STY[8] || 1, 1.04, 1, 1.05, 1.2][i] * (q.lm || 1) * (1 - (STY[0] ? STY[4] * PR[i] : 0)), wq = i === 4 ? 0.88 : 1, n0 = c.n[0], n1 = c.n[1], fr0 = (0 - n1[3]) / ((n1[3] - n0[3]) || 1), Kc = [n1[0] + (n1[0] - n0[0]) * fr0, n1[1] + (n1[1] - n0[1]) * fr0];   /* Fingeransatz (Stelle 0) */
    /* 13.12. Hände 2: Beugung von oben als Verkürzung hinter dem Mittelgelenk (STY[5] < 1), gedrückte Finger stärker; die Glieder vor dem Mittelgelenk bleiben */
    var kz = i > 0 ? Math.max(0.4, Math.min(1 - 0.1 * (CU[11] || 0), STY[5] || 1) - (STY[0] ? (STY[6] || 0) * PR[i] : 0)) : (STY[18] ? 1 - (STY[6] || 0) * 0.5 * PR[0] : 1), pip = null;
    for (var j = 0; j < n; j++) { var o = (i * MAXN + j) * 4, sj = c.n[j][3], ml = sj > 0 ? lm : 1, xx = Kc[0] + (c.n[j][0] - Kc[0]) * ml, yy = Kc[1] + (c.n[j][1] - Kc[1]) * ml;
      if (kz < 1 && sj > jc1) { if (!pip) { var jp0 = j > 0 ? j - 1 : 0, a0 = c.n[jp0], s0 = a0[3], f0 = (jc1 - s0) / ((sj - s0) || 1); pip = [Kc[0] + (a0[0] + (c.n[j][0] - a0[0]) * f0 - Kc[0]) * lm, Kc[1] + (a0[1] + (c.n[j][1] - a0[1]) * f0 - Kc[1]) * lm]; } xx = pip[0] + (xx - pip[0]) * kz; yy = pip[1] + (yy - pip[1]) * kz; }
      N[o] = xx; N[o + 1] = yy; N[o + 2] = c.n[j][2] * gj(sj) * wq * (i > 0 ? (STY[13] || 1) : 1); N[o + 3] = sj; }
    uu.push(c.u[0], c.u[1]); var t = c.tilt; tl.push(t[0] || 0, t[1] || 0, t[2] || 0, 0);
    cut.push(c.cut[0] || 0, c.cut[1] || 0.5, c.cut.length > 3 ? c.cut[2] : 2, c.sEnd); fi.push(c.La * [1, 1.04, 1, 1.05, 1.2][i], c.tw * (i === 4 ? 0.88 : 1), c.sEnd, c.w0); kk.push(c.K[0], c.K[1]);
  });
  var ymin = CU[5] ? (geo.ch[1].K[1] + geo.ch[2].K[1] + geo.ch[3].K[1] + geo.ch[4].K[1]) / 4 + CU[5] : 1e9; if (!CU[5]) for (var qi = MAXN; qi < 5 * MAXN; qi++) if (N[qi * 4 + 2] > 0) ymin = Math.min(ymin, N[qi * 4 + 1]); if (U.uSq) gl.uniform2f(U.uSq, ymin, CU[4] == null ? 1 : CU[4]);
  var th = geo.ch[0].n, tn = th[Math.min(3, th.length - 1)]; gl.uniform3f(U.uThen, tn[0], tn[1], tn[2] * 1.15);
  gl.uniform4fv(U.uN, N); gl.uniform1iv(U.uCnt, cnt); gl.uniform2fv(U.uU, uu); gl.uniform4fv(U.uTilt, tl); gl.uniform4fv(U.uCut, cut); gl.uniform4fv(U.uFI, fi); gl.uniform2fv(U.uK, kk);
  /* Prüfrunde 3 (Finger zu Handfläche 0,61 statt 0,79): die Fugen zwischen den Fingern reichen tiefer in die Handfläche, die Kuppen bleiben auf ihren Tasten */
  var KX = geo.ch.slice(1).map(function (c) { return c.K; }).sort(function (a, b) { return a[0] - b[0]; }), dvl = q.dv != null ? q.dv : 16;
  var palmV = geo.palm.map(function (p) {
    for (var k = 0; k < KX.length - 1; k++) { var a = KX[k], b = KX[k + 1]; if (p[0] <= a[0] || p[0] >= b[0]) continue;
      var t = (p[0] - a[0]) / (b[0] - a[0]), yl = a[1] + (b[1] - a[1]) * t; if (p[1] > yl + 14) return p;
      var wv = Math.pow(Math.sin(Math.PI * t), 3); return [p[0], p[1] + dvl * wv]; }
    return p; });
  var PP = g.P; PP.fill(0); var np = Math.min(MAXP, palmV.length), stp = palmV.length / np;
  for (var i = 0; i < np; i++) { var pp = palmV[Math.floor(i * stp)]; PP[i * 2] = pp[0]; PP[i * 2 + 1] = pp[1]; }
  gl.uniform2fv(U.uPalm, PP); gl.uniform1i(U.uPalmN, np);
  var WW = g.W; WW.fill(0); var nw = Math.min(MAXW, geo.web.length); for (i = 0; i < nw; i++) { WW[i * 2] = geo.web[i][0]; WW[i * 2 + 1] = geo.web[i][1]; }
  gl.uniform2fv(U.uWeb, WW); gl.uniform1i(U.uWebN, nw);
  var CC = g.C; CC.fill(0); var nc = cuff ? Math.min(MAXC, cuff.length) : 3; if (cuff) for (i = 0; i < nc; i++) { CC[i * 2] = cuff[i][0]; CC[i * 2 + 1] = cuff[i][1]; }
  gl.uniform2fv(U.uCuff, CC); gl.uniform1i(U.uCuffN, nc); gl.uniform4f(U.uCuffI, ci[0], ci[1], ci[2], ci[3]); if (U.uCuR) gl.uniform4f(U.uCuR, CU[2], 0, CU[3], CU[10] || 0); if (U.uCu3) gl.uniform4f(U.uCu3, CU[11] || 0, CU[14] || 0, 0, 0); if (U.uCu4) gl.uniform4f(U.uCu4, CU[15] || 0, CU[16] || 0, 0, 0); if (U.uCu2) gl.uniform4f(U.uCu2, CU[6] || 0, CU[7] || 0, CU[8] || 0, CU[9] || 0); if (U.uWr) { var gw = geo.wrist; if (gw) gl.uniform3f(U.uWr, (gw.a[0] + gw.b[0]) * 0.5, gw.y, gw.b[0] - gw.a[0]); else gl.uniform3f(U.uWr, 262, 470, 120); }
  var TT = new Float32Array(20); (q.tint || []).slice(0, 5).forEach(function (t, k) { var tx = t[0], ty = t[1], b = TB[k];
    if (STY[11] && b >= 0) { var nb = cnt[b], o1 = (b * MAXN + nb - 1) * 4, o0 = (b * MAXN + nb - 2) * 4, ax = N[o1] - N[o0], ay = N[o1 + 1] - N[o0 + 1], al = Math.hypot(ax, ay) || 1; var tk = STY[15] ? -0.2 : 0.7; tx = N[o1] - ax / al * N[o1 + 2] * tk; ty = N[o1 + 1] - ay / al * N[o1 + 2] * tk; }   /* 13.12.: Tastenlicht an der gezeichneten Kuppe, nicht mitten im Finger */
    TT[k * 4] = tx; TT[k * 4 + 1] = ty; TT[k * 4 + 2] = t[2] * (b >= 0 ? (STY[14] || 1) : 1); TT[k * 4 + 3] = t[3]; });
  gl.uniform4fv(U.uTint, TT); gl.uniform1fv(U.uPr, PR); var kl = STY[21] && P.rim;   /* Kristall-Kante (kalte Handfarbe) genau wie live: Prüfer wollten sie in jeder Abschlussrunde zurück */
  gl.uniform4f(U.uSty, STY[0], kl ? 0 : STY[1], STY[2], STY[3]); gl.uniform4f(U.uSty2, kl ? 1 : STY[9], STY[10], kl ? 0 : (STY[12] || 0), STY[15] || 0); gl.uniform4f(U.uSty3, STY[16] || 0, STY[17] || 0, STY[18] || 0, STY[19] || 0); gl.uniform4f(U.uSty4, STY[20] || 0, kl ? 1 : 0, 0, 0);
  c3(gl, U, 'cKn', P.knuckle); c3(gl, U, 'cBase', P.base); c3(gl, U, 'cWr', P.wrist); c3(gl, U, 'cWr2', P.wrist2); c3(gl, U, 'cLight', P.light); c3(gl, U, 'cShade', P.shade);
  c3(gl, U, 'cFing', P.finger); c3(gl, U, 'cTip', P.tip); c3(gl, U, 'cLine', P.line); c3(gl, U, 'cDk', pr.dk); c3(gl, U, 'cDkc', pr.dkc); c3(gl, U, 'cHi', pr.hi); c3(gl, U, 'cEsc', pr.esc);
  c3(gl, U, 'cRim', P.rim || P.light); c3(gl, U, 'cArm', P.armFill); c3(gl, U, 'cCol', O.col);
  gl.uniform1f(U.uRimOn, P.rim ? 1 : 0);
  gl.uniform1f(U.uLs, O.mir ? 1 : -1); gl.uniform1f(U.uOw, O.ow * 1.6 * (STY[7] || 1)); gl.uniform1f(U.uGlow, glowU); gl.uniform1f(U.uGa, O.ga); gl.uniform1f(U.uRim, rimU); gl.uniform1f(U.uSc, sc); gl.uniform1f(U.uPt, q.ppt || 2.2 / sc);
  gl.uniform1f(U.uMask, q.mask ? 1 : 0);
  gl.uniform2f(U.uOrg, org[0] + bb[0] / sc, org[1] + bb[1] / sc);
  gl.uniform2f(U.uFade, O.fade ? O.fade[0] : 1e5, O.fade ? O.fade[1] : 2e5);
  gl.uniform4f(U.uVP, 0, vy, bb[2], bb[3]);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  g.n++; g.ms += performance.now() - t0;
  return { cv: cv, sx: 0, sy: 0, sw: bb[2], sh: bb[3], bx: bb[0], by: bb[1] };
}
window.KTHandGL = { sty: function (v) { if (v) STY = v; return STY; }, cu: function (v) { if (v) { CU = v; reset(); } return CU; }, lv: function (n) { if (n != null && n !== FLV) { FLV = n; reset(); } return FLV; },   /* 13.12.: neuer Bündchen-Stil übersetzt den Shader neu (aus geschaltete Teile fehlen darin) */
  diag: function () { var g = G || {}; return { ok: !!g.ok, why: g.why || '', lv: DG.lv, errs: DG.errs.slice(-4), lost: DG.lost, tries: DG.tries, cms: DG.cms, ren: DG.ren, mfu: DG.mfu, n: g.n || 0, ms: g.ms || 0 }; }, render: render, ok: function () { return !!init(); }, why: function () { return G && G.why || ''; }, stat: function () { return G ? { n: G.n, ms: G.ms } : null; } };
})();
