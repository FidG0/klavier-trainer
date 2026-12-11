# Erzeugt start/lichtfaeden.svg (Lichtfäden des Startbilds). Aufruf: python3 tests/startbild/lichtfaeden.py start/lichtfaeden.svg /dev/null 5
# Runde 54 (Prüfer: Lichtfäden wie Drahtbündel, oben zu hell, zu wenig satte Farbe): je Familie nur 2 bis 3 breitere, weichere Lichtbahnen statt 6 bis 8 dünner Linien; die oberen Seitenfamilien LT und RT laufen im oberen Achtel aus (Maske m3), Schleier leiser
# Runde 52 (Prüfer r58: Fäden enden hart bei etwa 300/500 und 806/524 im Bildmaß, oben zu hell): Anfänge von TC und RT weich ausgeblendet (Masken k3, k4), TC-Schleier .26 auf .18; die feinen Fäden der oberen Familien (LT, RT, TC) auf gut die Hälfte, damit sie weniger wie Drähte wirken
# Runde 51: Familie TC (blau-violetter Lichtwirbel oben Mitte über dem Ring), Schleier der Seitenfäden schwächer
import math, random, sys
def bez(pts, t):
    # Catmull-Rom durch die Stützpunkte
    n=len(pts)-1; s=min(n-1e-9, t*n); i=int(s); u=s-i
    p0=pts[max(i-1,0)]; p1=pts[i]; p2=pts[i+1]; p3=pts[min(i+2,n)]
    return tuple(0.5*((2*p1[k])+(-p0[k]+p2[k])*u+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*u*u+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*u*u*u) for k in (0,1))
def fam(pts, n, fan, wob, rng, side):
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
LT=fam([(330,610),(230,520),(150,400),(130,260),(190,120),(300,50)],2,40,18,rng,-1)
R=fam([(910,1520),(986,1280),(978,1040),(910,860),(830,700),(770,560),(740,470)],3,40,16,rng,1)
TC=fam([(330,440),(400,330),(500,250),(620,215),(720,150),(770,60),(760,-30)],3,50,24,rng,1)
LO=fam([(110,860),(150,700),(240,560),(360,480),(470,470)],5,36,14,rng,-1)
RT=fam([(760,470),(850,380),(940,290),(965,170),(910,70),(800,30)],2,40,18,rng,1)
g='''<linearGradient id='a' gradientUnits='userSpaceOnUse' x1='0' y1='1520' x2='0' y2='120'><stop offset='0' stop-color='#FF9A2E'/><stop offset='.28' stop-color='#FF4FA8'/><stop offset='.55' stop-color='#B050FF'/><stop offset='1' stop-color='#7A5CFF'/></linearGradient>
<linearGradient id='b' gradientUnits='userSpaceOnUse' x1='0' y1='1520' x2='0' y2='60'><stop offset='0' stop-color='#3FA6FF'/><stop offset='.45' stop-color='#4C7BFF'/><stop offset='.8' stop-color='#8A62FF'/><stop offset='1' stop-color='#6E7CFF'/></linearGradient>
<linearGradient id='c' gradientUnits='userSpaceOnUse' x1='0' y1='430' x2='0' y2='-20'><stop offset='0' stop-color='#9A5CFF'/><stop offset='.45' stop-color='#5A6CFF'/><stop offset='1' stop-color='#3A8CFF'/></linearGradient><linearGradient id='o' gradientUnits='userSpaceOnUse' x1='0' y1='860' x2='0' y2='470'><stop offset='0' stop-color='#FF8A2A'/><stop offset='.5' stop-color='#FF4F9A'/><stop offset='1' stop-color='#B050FF'/></linearGradient>
<linearGradient id='m1' gradientUnits='userSpaceOnUse' x1='0' y1='1540' x2='0' y2='560'><stop offset='0' stop-color='#000'/><stop offset='.12' stop-color='#fff'/><stop offset='.85' stop-color='#fff'/><stop offset='1' stop-color='#000'/></linearGradient>
<linearGradient id='m2' gradientUnits='userSpaceOnUse' x1='0' y1='640' x2='0' y2='0'><stop offset='0' stop-color='#000'/><stop offset='.15' stop-color='#fff'/><stop offset='.88' stop-color='#fff'/><stop offset='1' stop-color='#000'/></linearGradient><linearGradient id='m3' gradientUnits='userSpaceOnUse' x1='0' y1='640' x2='0' y2='0'><stop offset='0' stop-color='#000'/><stop offset='.15' stop-color='#fff'/><stop offset='.5' stop-color='#fff'/><stop offset='.8' stop-color='#777'/><stop offset='1' stop-color='#000'/></linearGradient>
<mask id='k1' maskUnits='userSpaceOnUse' x='0' y='0' width='1080' height='1920'><rect width='1080' height='1920' fill='url(#m1)'/></mask>
<mask id='k2' maskUnits='userSpaceOnUse' x='0' y='0' width='1080' height='1920'><rect width='1080' height='1920' fill='url(#m3)'/></mask><radialGradient id='e3' gradientUnits='userSpaceOnUse' cx='330' cy='445' r='190'><stop offset='0' stop-color='#000' stop-opacity='1'/><stop offset='.45' stop-color='#000' stop-opacity='.85'/><stop offset='1' stop-color='#000' stop-opacity='0'/></radialGradient><radialGradient id='e4' gradientUnits='userSpaceOnUse' cx='762' cy='472' r='170'><stop offset='0' stop-color='#000' stop-opacity='1'/><stop offset='.45' stop-color='#000' stop-opacity='.85'/><stop offset='1' stop-color='#000' stop-opacity='0'/></radialGradient><mask id='k3' maskUnits='userSpaceOnUse' x='0' y='0' width='1080' height='1920'><rect width='1080' height='1920' fill='url(#m2)'/><rect width='1080' height='1920' fill='url(#e3)'/></mask><mask id='k4' maskUnits='userSpaceOnUse' x='0' y='0' width='1080' height='1920'><rect width='1080' height='1920' fill='url(#m3)'/><rect width='1080' height='1920' fill='url(#e4)'/></mask>
<filter id='f' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='13' result='g'/><feMerge><feMergeNode in='g'/><feMergeNode in='g'/><feMergeNode in='SourceGraphic'/></feMerge></filter>
<filter id='h' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='28'/></filter>'''
HW=64
def grp(strs, grad, mask, haze, k=1.0):
    s="<g mask='url(#%s)'>"%mask
    s+="<g fill='none' stroke='url(#%s)' stroke-linecap='round' filter='url(#h)' opacity='%.2f'>"%(grad,haze)
    for d,w,o in strs: s+="<path d='%s' stroke-width='%d'/>"%(d,HW)
    s+="</g><g fill='none' stroke='url(#%s)' stroke-linecap='round' filter='url(#f)'>"%grad
    for d,w,o in strs: s+="<path d='%s' stroke-width='%.1f' opacity='%.2f'/>"%(d,w,o*k)
    return s+"</g></g>"
svg="<svg xmlns='http://www.w3.org/2000/svg' width='1080' height='1920' viewBox='0 0 1080 1920'><defs>"+g+"</defs>"+grp(L,'a','k1',.08)+grp(LT,'a','k2',.05,.85)+grp(R,'b','k1',.08)+grp(RT,'b','k4',.05,.85)+grp(TC,'c','k3',.08,1.0)+"</svg>"
svg=svg.replace('\n','')
open(sys.argv[1],'w').write(svg)
enc=svg.replace('%','%25').replace('#','%23').replace('<','%3C').replace('>','%3E')
open(sys.argv[2],'w').write('url("data:image/svg+xml,'+enc+'")')
print(len(enc))
