# Runde 58: Klaviatur des Startbilds in Aufsicht schräg von oben (Ein-Punkt-Perspektive), als kleine SVG im Maß des Grundbilds
# start/splash.webp (1080x1920, gleiche Lage über center bottom/cover), liegt als eigene Ebene #spkb über dem Grundbild.
# Aufruf: python3 tests/startbild/tasten.py ausgabe.svg  (schreibt zusätzlich ausgabe.svg.uri, den Wert für background in #spkb, index.html)
import sys
XV,YV=540,60            # Fluchtpunkt
YB,YF,LIP=1522,1792,26  # Hinterkante, Vorderkante der Oberfläche, Höhe der Vorderkante (Tastendicke)
WK,X0,N=80,-180,18      # Breite einer weißen Taste an der Vorderkante, linker Rand, Anzahl
LX=(361,729)            # Lichtsäulen (31 und 70 % der Bildschirmbreite) im Maß des Grundbilds
def px(xf,y): return XV+(xf-XV)*(y-YV)/(YF-YV)
def P(pts): return ' '.join('%.0f,%.0f'%p for p in pts)
C=dict(W0='#3a3550',W1='#36324c',W2='#4a4562',W3='#3a3650',W4='#2a2638',VG=.5,FA=1,FD=100,L0='#1c1926',L1='#0a0810',LC=.25,O='#ff7a1e',B='#2f86ff',SO=.15,SB=.15,LO=.8,LB=.8,GL=.3)
C.update(eval(sys.argv[2]) if len(sys.argv)>2 else {})
g=[]
g.append("<rect x='0' y='%d' width='1080' height='%d' fill='#0b0913'/>"%(YB-12,YF+LIP+4-(YB-12)))
# Oberfläche aller weißen Tasten als eine Fläche, darüber Farblicht links orange und rechts blau, dann Fugen
L,R=X0,X0+N*WK
surf=[(px(L,YB),YB),(px(R,YB),YB),(R,YF),(L,YF)]
g.append("<polygon points='%s' fill='url(#w)'/>"%P(surf))
for k in ('vg','so','sb','lo','lb'): g.append("<polygon points='%s' fill='url(#%s)'/>"%(P(surf),k))
# Flammenlicht an der Hinterkante: links orange, rechts blau, nach vorn auslaufend
g.append("<polygon points='%s' fill='url(#fh)' mask='url(#fm)'/>"%P(surf))
# Vorderkante (Tastendicke)
g.append("<rect x='0' y='%d' width='1080' height='%d' fill='url(#l)'/>"%(YF,LIP))
g.append("<rect x='0' y='%d' width='1080' height='%d' fill='url(#lc)'/>"%(YF,LIP))
g.append("<rect x='0' y='%d' width='1080' height='2' fill='#fff' opacity='%.2f'/>"%(YF,C['GL']))
for i in range(N+1):
    x=X0+i*WK
    g.append("<polygon points='%s' fill='#151020'/>"%P([(px(x-2.2,YB),YB),(px(x+2.2,YB),YB),(x+2.6,YF+LIP),(x-2.6,YF+LIP)]))
# schwarze Tasten: Grundriss, Schatten nach vorn, Seitenfläche zur Mitte, Vorderfläche, Oberseite mit heller Kante
H,BW,FR=16,44,0.60
YK=YB+FR*(YF-YB)
for i in range(N-1):
    n=(i+4)%7
    if n in (2,6): continue
    c=X0+(i+1)*WK; a,b=c-BW/2,c+BW/2
    base=[(px(a,YB),YB),(px(b,YB),YB),(px(b,YK),YK),(px(a,YK),YK)]
    ta,tb=a+3,b-3
    top=[(px(ta,YB),YB-H),(px(tb,YB),YB-H),(px(tb,YK-6),YK-6-H),(px(ta,YK-6),YK-6-H)]
    sh=[(px(a,YK-4),YK-4),(px(b,YK-4),YK-4),(px(b+6,YK+30),YK+30),(px(a-6,YK+30),YK+30)]
    g.append("<polygon points='%s' fill='#06040a'/>"%P(base))
    side=[top[1],top[2],base[2],base[1]] if c<XV else [top[0],top[3],base[3],base[0]]
    g.append("<polygon points='%s' fill='#2a2440'/>"%P(side))
    g.append("<polygon points='%s' fill='url(#bf)'/>"%P([top[3],top[2],base[2],base[3]]))
    g.append("<polygon points='%s' fill='url(#bt)'/>"%P(top))
    g.append("<polyline points='%s' fill='none' stroke='#9a90c4' stroke-width='1.6' opacity='.7'/>"%P([top[0],top[3],top[2]] if c>=XV else [top[1],top[2],top[3]]))
d=("<defs><linearGradient id='w' gradientUnits='userSpaceOnUse' x1='0' y1='%d' x2='0' y2='%d'><stop offset='0' stop-color='%s'/><stop offset='.4' stop-color='%s'/><stop offset='.75' stop-color='%s'/><stop offset='.92' stop-color='%s'/><stop offset='1' stop-color='%s'/></linearGradient>"%(YB,YF,C['W0'],C['W1'],C['W2'],C['W3'],C['W4'])
 +"<radialGradient id='lo' gradientUnits='userSpaceOnUse' cx='%d' cy='%d' r='230'><stop offset='0' stop-color='%s' stop-opacity='%.2f'/><stop offset='.5' stop-color='%s' stop-opacity='%.2f'/><stop offset='1' stop-color='%s' stop-opacity='0'/></radialGradient>"%(LX[0],YF-60,C['O'],C['LO'],C['O'],C['LO']*.45,C['O'])
 +"<radialGradient id='lb' gradientUnits='userSpaceOnUse' cx='%d' cy='%d' r='230'><stop offset='0' stop-color='%s' stop-opacity='%.2f'/><stop offset='.5' stop-color='%s' stop-opacity='%.2f'/><stop offset='1' stop-color='%s' stop-opacity='0'/></radialGradient>"%(LX[1],YF-60,C['B'],C['LB'],C['B'],C['LB']*.45,C['B'])
 +"<linearGradient id='vg' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='1080' y2='0'><stop offset='.06' stop-color='#000' stop-opacity='%.2f'/><stop offset='.3' stop-color='#000' stop-opacity='0'/><stop offset='.7' stop-color='#000' stop-opacity='0'/><stop offset='.94' stop-color='#000' stop-opacity='%.2f'/></linearGradient>"%(C['VG'],C['VG'])
 +"<linearGradient id='fh' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='1080' y2='0'><stop offset='.3' stop-color='%s'/><stop offset='.5' stop-color='#b45cff'/><stop offset='.7' stop-color='%s'/></linearGradient>"%(C['O'],C['B'])
 +"<linearGradient id='fv' gradientUnits='userSpaceOnUse' x1='0' y1='%d' x2='0' y2='%d'><stop offset='0' stop-color='#fff' stop-opacity='%.2f'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></linearGradient><mask id='fm' maskUnits='userSpaceOnUse' x='0' y='0' width='1080' height='1920'><rect x='0' y='%d' width='1080' height='%d' fill='url(#fv)'/></mask>"%(YB,YB+C['FD'],C['FA'],YB,C['FD']+2)
 +"<linearGradient id='fo' gradientUnits='userSpaceOnUse' x1='0' y1='%d' x2='0' y2='%d'><stop offset='0' stop-color='%s' stop-opacity='%.2f'/><stop offset='1' stop-color='%s' stop-opacity='0'/></linearGradient>"%(YB,YB+C['FD'],C['O'],C['FA'],C['O'])
 +"<linearGradient id='fb' gradientUnits='userSpaceOnUse' x1='0' y1='%d' x2='0' y2='%d'><stop offset='0' stop-color='%s' stop-opacity='%.2f'/><stop offset='1' stop-color='%s' stop-opacity='0'/></linearGradient>"%(YB,YB+C['FD'],C['B'],C['FA'],C['B'])
 +"<linearGradient id='so' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='1080' y2='0'><stop offset='0' stop-color='%s' stop-opacity='%.2f'/><stop offset='.3' stop-color='%s' stop-opacity='%.2f'/><stop offset='.5' stop-color='%s' stop-opacity='0'/></linearGradient>"%(C['O'],C['SO'],C['O'],C['SO']*.8,C['O'])
 +"<linearGradient id='sb' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='1080' y2='0'><stop offset='.5' stop-color='%s' stop-opacity='0'/><stop offset='.7' stop-color='%s' stop-opacity='%.2f'/><stop offset='1' stop-color='%s' stop-opacity='%.2f'/></linearGradient>"%(C['B'],C['B'],C['SB']*.8,C['B'],C['SB'])
 +"<linearGradient id='l' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='%s'/><stop offset='1' stop-color='%s'/></linearGradient>"%(C['L0'],C['L1'])
 +"<linearGradient id='lc' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='1080' y2='0'><stop offset='0' stop-color='%s' stop-opacity='%.2f'/><stop offset='.42' stop-color='%s' stop-opacity='%.2f'/><stop offset='.58' stop-color='%s' stop-opacity='%.2f'/><stop offset='1' stop-color='%s' stop-opacity='%.2f'/></linearGradient>"%(C['O'],C['LC'],C['O'],C['LC']*.3,C['B'],C['LC']*.3,C['B'],C['LC'])
 +"<linearGradient id='bt' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0c0a14'/><stop offset='.7' stop-color='#1e1a2c'/><stop offset='1' stop-color='#3a3452'/></linearGradient>"
 +"<linearGradient id='bf' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#4c4668'/><stop offset='1' stop-color='#15121f'/></linearGradient></defs>")
svg="<svg xmlns='http://www.w3.org/2000/svg' width='1080' height='1920' viewBox='0 0 1080 1920'>"+d+''.join(g)+"</svg>"
open(sys.argv[1],'w').write(svg)
enc=svg.replace('%','%25').replace('#','%23').replace('<','%3C').replace('>','%3E').replace('"',"'")
open(sys.argv[1]+'.uri','w').write('url("data:image/svg+xml,'+enc+'")')
print(len(svg),len(enc))
