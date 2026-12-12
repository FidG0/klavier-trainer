# Erzeugt start/lichtfaeden.svg (Lichtfäden des Startbilds). Aufruf: python3 tests/startbild/lichtfaeden.py start/lichtfaeden.svg /dev/null 5
# Runde 56b (Koordinator: Fäden wie gekräuselte Haare; Zuschnitt: lange, ruhige, weit geschwungene Bögen mit höchstens ein bis zwei Richtungswechseln): obere Familien LT, RT, TC als je ein kubischer Bézierbogen ohne Wendepunkt (ein Richtungswechsel, keine Haken an den Enden), ohne Wellen (Schwankung 3 statt 16 bis 18, Mittellinienrauschen aus)
# Runde 56 (Prüfer r61/A4): obere Familien LT, RT, TC als wenige feine Lichtfäden mit Verjüngung, Hof und leisem Rauch (Funktion faeden), weiter gefächert; schleier bleibt ungenutzt im Skript
# Runde 55b (Rückmeldung: Schleier wirkten wie gleich breite Schläuche): Rauchschleier mit Verjüngung an beiden Enden, wechselnder Breite und Deckkraft, Bruchstellen, nur stellenweise sattem Kern, feinen hellen Kanten und leicht verrauschter Mittellinie (Funktion schleier)
# Runde 55 (Prüfer r60/A7: oben weiter dünne Drahtfäden, oberes Drittel satt-hell 2,8 gegen 8,3 %): die oberen Familien LT, RT und TC sind jetzt weiche Lichtschleier (breite, stark weichgezeichnete Bahn mit sattem, schmalerem Kern, Funktion schleier), keine Linien mehr
# Runde 54 (Prüfer: Lichtfäden wie Drahtbündel, oben zu hell, zu wenig satte Farbe): je Familie nur 2 bis 3 breitere, weichere Lichtbahnen statt 6 bis 8 dünner Linien; die oberen Seitenfamilien LT und RT laufen im oberen Achtel aus (Maske m3), Schleier leiser
# Runde 52 (Prüfer r58: Fäden enden hart bei etwa 300/500 und 806/524 im Bildmaß, oben zu hell): Anfänge von TC und RT weich ausgeblendet (Masken k3, k4), TC-Schleier .26 auf .18; die feinen Fäden der oberen Familien (LT, RT, TC) auf gut die Hälfte, damit sie weniger wie Drähte wirken
# Runde 51: Familie TC (blau-violetter Lichtwirbel oben Mitte über dem Ring), Schleier der Seitenfäden schwächer
import math, random, sys
def bez(pts, t):
    # Catmull-Rom durch die Stützpunkte
    n=len(pts)-1; s=min(n-1e-9, t*n); i=int(s); u=s-i
    p0=pts[max(i-1,0)]; p1=pts[i]; p2=pts[i+1]; p3=pts[min(i+2,n)]
    return tuple(0.5*((2*p1[k])+(-p0[k]+p2[k])*u+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*u*u+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*u*u*u) for k in (0,1))
def bz(pts, t):
    # Runde 56b: ein einziger Bézierbogen über alle Kontrollpunkte (ruhig, ohne Knicke), für die oberen Familien
    q=list(pts)
    while len(q)>1: q=[(a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t) for a,b in zip(q,q[1:])]
    return q[0]
def fam(pts, n, fan, wob, rng, side, bez=bez):
    out=[]
    for i in range(n):
        o=(i-(n-1)/2)/max(1,(n-1)/2); ph=rng.uniform(0,6.28); fr=rng.uniform(1.6,3.2); amp=wob*rng.uniform(.5,1.3)
        P=[]
        for k in range(41):
            t=k/40; x,y=bez(pts,t)
            # Normale
            x2,y2=bez(pts,min(1,t+0.01)); x1,y1=bez(pts,max(0,t-0.01)); dx,dy=x2-x1,y2-y1; l=math.hypot(dx,dy) or 1; nx,ny=-dy/l,dx/l
            off=o*fan*(0.25+t*t)+amp*(0.3+t)*math.sin(ph+t*fr*6.28)
            P.append((x+nx*off, y+ny*off))
        d='M'+' L'.join('%.0f %.0f'%p for p in P)
        out.append((d, rng.uniform(4.0,7.5), rng.uniform(.55,.9)))
    return out
rng=random.Random(int(sys.argv[3]) if len(sys.argv)>3 else 5)
L=fam([(170,1520),(96,1280),(104,1040),(170,860),(250,720),(330,630),(390,600)],3,40,16,rng,-1)
LT=fam([(330,610),(140,480),(100,240),(230,30)],2,90,3,rng,-1,bz)
R=fam([(910,1520),(986,1280),(978,1040),(910,860),(830,700),(770,560),(740,470)],3,40,16,rng,1)
TC=fam([(330,440),(370,250),(560,110),(900,70)],3,100,3,rng,1,bz)
LO=fam([(110,860),(150,700),(240,560),(360,480),(470,470)],5,36,14,rng,-1)
RT=fam([(760,470),(930,330),(1010,180),(1060,-20)],2,90,3,rng,1,bz)
g='''<linearGradient id='a' gradientUnits='userSpaceOnUse' x1='0' y1='1520' x2='0' y2='120'><stop offset='0' stop-color='#FF9A2E'/><stop offset='.28' stop-color='#FF4FA8'/><stop offset='.55' stop-color='#B050FF'/><stop offset='1' stop-color='#7A5CFF'/></linearGradient>
<linearGradient id='b' gradientUnits='userSpaceOnUse' x1='0' y1='1520' x2='0' y2='60'><stop offset='0' stop-color='#3FA6FF'/><stop offset='.45' stop-color='#4C7BFF'/><stop offset='.8' stop-color='#8A62FF'/><stop offset='1' stop-color='#6E7CFF'/></linearGradient>
<linearGradient id='c' gradientUnits='userSpaceOnUse' x1='0' y1='430' x2='0' y2='-20'><stop offset='0' stop-color='#9A5CFF'/><stop offset='.45' stop-color='#5A6CFF'/><stop offset='1' stop-color='#3A8CFF'/></linearGradient><linearGradient id='o' gradientUnits='userSpaceOnUse' x1='0' y1='860' x2='0' y2='470'><stop offset='0' stop-color='#FF8A2A'/><stop offset='.5' stop-color='#FF4F9A'/><stop offset='1' stop-color='#B050FF'/></linearGradient>
<linearGradient id='m1' gradientUnits='userSpaceOnUse' x1='0' y1='1540' x2='0' y2='560'><stop offset='0' stop-color='#000'/><stop offset='.12' stop-color='#fff'/><stop offset='.85' stop-color='#fff'/><stop offset='1' stop-color='#000'/></linearGradient>
<linearGradient id='m2' gradientUnits='userSpaceOnUse' x1='0' y1='640' x2='0' y2='0'><stop offset='0' stop-color='#000'/><stop offset='.15' stop-color='#fff'/><stop offset='.88' stop-color='#fff'/><stop offset='1' stop-color='#000'/></linearGradient><linearGradient id='m3' gradientUnits='userSpaceOnUse' x1='0' y1='640' x2='0' y2='0'><stop offset='0' stop-color='#000'/><stop offset='.15' stop-color='#fff'/><stop offset='.5' stop-color='#fff'/><stop offset='.8' stop-color='#777'/><stop offset='1' stop-color='#000'/></linearGradient>
<mask id='k1' maskUnits='userSpaceOnUse' x='0' y='0' width='1080' height='1920'><rect width='1080' height='1920' fill='url(#m1)'/></mask>
<mask id='k2' maskUnits='userSpaceOnUse' x='0' y='0' width='1080' height='1920'><rect width='1080' height='1920' fill='url(#m3)'/></mask><radialGradient id='e3' gradientUnits='userSpaceOnUse' cx='330' cy='445' r='190'><stop offset='0' stop-color='#000' stop-opacity='1'/><stop offset='.45' stop-color='#000' stop-opacity='.85'/><stop offset='1' stop-color='#000' stop-opacity='0'/></radialGradient><radialGradient id='e4' gradientUnits='userSpaceOnUse' cx='762' cy='472' r='170'><stop offset='0' stop-color='#000' stop-opacity='1'/><stop offset='.45' stop-color='#000' stop-opacity='.85'/><stop offset='1' stop-color='#000' stop-opacity='0'/></radialGradient><mask id='k3' maskUnits='userSpaceOnUse' x='0' y='0' width='1080' height='1920'><rect width='1080' height='1920' fill='url(#m2)'/><rect width='1080' height='1920' fill='url(#e3)'/></mask><mask id='k4' maskUnits='userSpaceOnUse' x='0' y='0' width='1080' height='1920'><rect width='1080' height='1920' fill='url(#m3)'/><rect width='1080' height='1920' fill='url(#e4)'/></mask>
<filter id='f' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='13' result='g'/><feMerge><feMergeNode in='g'/><feMergeNode in='g'/><feMergeNode in='SourceGraphic'/></feMerge></filter>
<filter id='h' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='28'/></filter>
<filter id='v' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='VB'/></filter>
<filter id='w' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='WB'/></filter>
<filter id='t' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='FB' result='g'/><feMerge><feMergeNode in='g'/><feMergeNode in='g'/><feMergeNode in='SourceGraphic'/></feMerge></filter>
<filter id='t2' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='1' result='g'/><feMerge><feMergeNode in='g'/><feMergeNode in='SourceGraphic'/></feMerge></filter>
<filter id='s2' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='SB'/></filter>
<filter id='e' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='2' result='g'/><feMerge><feMergeNode in='g'/><feMergeNode in='SourceGraphic'/></feMerge></filter>'''
HW=64
KANTEN=0   # Koordinator Runde 54: feine helle Kanten aus, sie wirkten gekritzelt; der Rauch bleibt weich
VW,VB,KW,WB,VO,KO,RV=54,13,33,5,.8,1.0,10
g=g.replace('VB',str(VB)).replace('WB',str(WB))
def schleier(strs, grad, mask, edge):
    # Rauchschleier (Runde 55b): je Bahn kurze Abschnitte ohne Überlappung (stumpfe Enden, unter der Weichzeichnung unsichtbar),
    # Breite und Deckkraft folgen einer Hüllkurve (beide Enden laufen spitz und weich aus) und einem weichen Rauschen,
    # an Bruchstellen fast durchsichtig; der satte Kern nur stellenweise; feine helle Kanten an einzelnen kurzen Stücken; die Mittellinie ist zusätzlich leicht verrauscht
    vr=random.Random(sum(map(ord,grad+mask))*7+11)
    def nz(fs):
        a=[(vr.uniform(*f), vr.uniform(0,6.28)) for f in fs]
        return lambda t: 0.5+0.5*(0.6*math.sin(6.28*a[0][0]*t+a[0][1])+0.4*math.sin(6.28*a[1][0]*t+a[1][1]))
    seg=lambda a,b: 'M%.0f %.0f L%.0f %.0f'%(a[0],a[1],b[0],b[1])
    V=''; K=''; Ka=''
    for d,w,o in strs:
        P0=[tuple(map(float,q.split())) for q in d[1:].split(' L')]
        P=[]
        for k in range(len(P0)-1):
            for u in (0,.5): P.append((P0[k][0]+(P0[k+1][0]-P0[k][0])*u,P0[k][1]+(P0[k+1][1]-P0[k][1])*u))
        P.append(P0[-1])
        n=len(P)-1; nw=nz([(1.3,2.6),(3.2,5.8)]); no=nz([(1.0,2.2),(2.8,4.6)]); nb=nz([(1.6,3.0),(4.0,6.5)]); nk=nz([(1.4,2.8),(3.5,6.0)]); nd=nz([(3.0,5.0),(6.0,9.0)])
        Q=[]
        for k,(x,y) in enumerate(P):
            a=P[max(k-1,0)]; b=P[min(k+1,n)]; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy) or 1; nx,ny=-dy/l,dx/l
            off=RV*(nd(k/n)-0.5)*2; Q.append((x+nx*off,y+ny*off,nx,ny))
        for k in range(n):
            t=(k+.5)/n; e=math.sin(math.pi*t)**0.6
            br=nb(t); tear=0.12 if br<0.2 else (0.12+0.88*(br-0.2)/0.12 if br<0.32 else 1.0)
            wv=VW*(0.3+0.7*e)*(0.65+0.55*nw(t)); ov=VO*o*e*(0.4+0.6*no(t))*tear
            V+="<path d='%s' stroke-width='%.0f' opacity='%.2f'/>"%(seg(Q[k],Q[k+1]),wv,ov)
            kc=max(0.0,min(1.0,(nk(t)-0.33)/0.3)); ok=min(1.0,KO*e*kc*tear)
            if ok>0.03: K+="<path d='%s' stroke-width='%.0f' opacity='%.2f'/>"%(seg(Q[k],Q[k+1]),KW*(0.45+0.55*e)*(0.7+0.4*nw(t)),ok)
        # feine helle Kanten: zwei kurze Stücke am Rand der Bahn
        for r_ in range(KANTEN):
            k0=vr.randint(int(n*.2),int(n*.6)); m=vr.randint(9,15); sd=vr.choice((-1,1))
            pts=[]
            for k in range(k0,min(n,k0+m)+1):
                t=k/n; e=math.sin(math.pi*t)**0.9; wv=VW*(0.3+0.7*e)*(0.65+0.55*nw(t))*0.42
                x,y,nx,ny=Q[k]; pts.append((x+nx*wv*sd,y+ny*wv*sd))
            Ka+="<path d='M%s' stroke-width='2.4' opacity='.4'/>"%' L'.join('%.0f %.0f'%q for q in pts)
    return ("<g mask='url(#%s)' fill='none' stroke-linecap='butt' stroke-linejoin='round'>"%mask
        +"<g stroke='url(#%s)' filter='url(#v)'>%s</g>"%(grad,V)
        +"<g stroke='url(#%s)' filter='url(#w)'>%s</g>"%(grad,K)
        +"<g stroke='%s' stroke-linecap='round' filter='url(#e)'>%s</g>"%(edge,Ka)+'</g>')
FW,FB,HWF,HO,SW,SB,SO,RV2=12,2.2,34,.2,110,30,.05,0
def faeden(strs, grad, mask, hi):
    # Runde 56 (Prüfer r61/A4: Schleier als dicke verwischte Würste, Halbwertsbreite 18 bis 27 pt; Zuschnitt: wenige feine helle Lichtfäden von 5 bis 6 pt,
    # die sich verjüngen und auslaufen, in einem sehr weichen, schwachen Rauch): je Bahn ein feiner Faden (Abschnitte ohne Überlappung, Breite und Helligkeit
    # folgen Hüllkurve und Rauschen, beide Enden spitz), an hellen Stellen eine noch feinere helle Innenlinie, ein schwacher weicher Hof und ganz leiser Rauch dahinter
    vr=random.Random(sum(map(ord,grad+mask))*7+11)
    def nz(fs):
        a=[(vr.uniform(*f), vr.uniform(0,6.28)) for f in fs]
        return lambda t: 0.5+0.5*(0.6*math.sin(6.28*a[0][0]*t+a[0][1])+0.4*math.sin(6.28*a[1][0]*t+a[1][1]))
    seg=lambda a,b: 'M%.0f %.0f L%.0f %.0f'%(a[0],a[1],b[0],b[1])
    F=''; I=''; Hh=''; S=''
    for j,(d,w,o) in enumerate(strs):
        P0=[tuple(map(float,q.split())) for q in d[1:].split(' L')]
        P=[]
        for k in range(len(P0)-1):
            for u in (0,.5): P.append((P0[k][0]+(P0[k+1][0]-P0[k][0])*u,P0[k][1]+(P0[k+1][1]-P0[k][1])*u))
        P.append(P0[-1])
        n=len(P)-1; nb=nz([(0.9,1.8),(2.4,4.2)]); nd=nz([(2.0,3.5),(5.0,8.0)])
        # Fäden unterschiedlich lang: Anfang und Ende je Faden verschoben
        t0=vr.uniform(0,.18); t1=vr.uniform(.8,1.0); hell=vr.uniform(.85,1.0)
        Q=[]
        for k,(x,y) in enumerate(P):
            a=P[max(k-1,0)]; b=P[min(k+1,n)]; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy) or 1; nx,ny=-dy/l,dx/l
            off=RV2*(nd(k/n)-0.5)*2; Q.append((x+nx*off,y+ny*off))
        for k in range(n):
            t=(k+.5)/n
            if t<t0 or t>t1: continue
            u=(t-t0)/(t1-t0); e=math.sin(math.pi*u)**0.7; b_=hell*(0.45+0.55*nb(t))
            F+="<path d='%s' stroke-width='%.1f' opacity='%.2f'/>"%(seg(Q[k],Q[k+1]),FW*(0.2+0.8*e),min(1,e*b_))
            if b_>0.62: I+="<path d='%s' stroke-width='%.1f' opacity='%.2f'/>"%(seg(Q[k],Q[k+1]),3.2*(0.3+0.7*e),min(1,e*(b_-0.62)/0.3))
            Hh+="<path d='%s' stroke-width='%.0f' opacity='%.2f'/>"%(seg(Q[k],Q[k+1]),HWF*(0.4+0.6*e),HO*e*b_)
            S+="<path d='%s' stroke-width='%.0f' opacity='%.2f'/>"%(seg(Q[k],Q[k+1]),SW*(0.5+0.5*e),SO*e)
    return ("<g mask='url(#%s)' fill='none' stroke-linecap='butt' stroke-linejoin='round'>"%mask
        +"<g stroke='url(#%s)' filter='url(#s2)'>%s</g>"%(grad,S)
        +"<g stroke='url(#%s)' filter='url(#v)'>%s</g>"%(grad,Hh)
        +"<g stroke='url(#%s)' filter='url(#t)'>%s</g>"%(grad,F)
        +"<g stroke='%s' filter='url(#t2)'>%s</g>"%(hi,I)+'</g>')
def grp(strs, grad, mask, haze, k=1.0):
    s="<g mask='url(#%s)'>"%mask
    s+="<g fill='none' stroke='url(#%s)' stroke-linecap='round' filter='url(#h)' opacity='%.2f'>"%(grad,haze)
    for d,w,o in strs: s+="<path d='%s' stroke-width='%d'/>"%(d,HW)
    s+="</g><g fill='none' stroke='url(#%s)' stroke-linecap='round' filter='url(#f)'>"%grad
    for d,w,o in strs: s+="<path d='%s' stroke-width='%.1f' opacity='%.2f'/>"%(d,w,o*k)
    return s+"</g></g>"
g=g.replace('FB',str(FB)).replace('SB',str(SB))
svg="<svg xmlns='http://www.w3.org/2000/svg' width='1080' height='1920' viewBox='0 0 1080 1920'><defs>"+g+"</defs>"+grp(L,'a','k1',.08)+faeden(LT,'a','k2','#E9DCFF')+grp(R,'b','k1',.08)+faeden(RT,'b','k4','#DCE8FF')+faeden(TC,'c','k3','#DDE2FF')+"</svg>"
svg=svg.replace('\n','')
open(sys.argv[1],'w').write(svg)
enc=svg.replace('%','%25').replace('#','%23').replace('<','%3C').replace('>','%3E')
open(sys.argv[2],'w').write('url("data:image/svg+xml,'+enc+'")')
print(len(enc))
