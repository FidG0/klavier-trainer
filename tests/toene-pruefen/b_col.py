import cv2, json, numpy as np, sys
K=json.load(open('/tmp/beanie/keys.json')); kx={int(k):v for k,v in K['kx'].items()}
NM=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']; nm=lambda p: NM[p%12]+str(p//12-1)
cap=cv2.VideoCapture('/mnt/user-data/uploads/7084bf34-Chezile_-_Beanie_Piano_Cover.mp4')
SPD=97.3; YL=330
def col_notes(tv,p,dx=0):
    kf=int(round(tv*60)); cap.set(cv2.CAP_PROP_POS_FRAMES,kf); r,f=cap.read()
    x=int(kx[p]+dx); g=f[:, x-3:x+4].max(axis=2).mean(axis=1)
    on=g>90; out=[]; y=320
    while y>20:
        if on[y]:
            b=y
            while y>20 and on[y]: y-=1
            out.append((round(tv+(YL-b)/SPD+0.11,2), round((b-y)/SPD,2)))   # list-time start, duration
        y-=1
    return out
for t,p,dx in json.loads(sys.argv[1]):
    print(nm(p), t, 'dx',dx, col_notes(t-0.11-0.3,p,dx))
