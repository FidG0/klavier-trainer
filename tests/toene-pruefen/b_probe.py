import cv2, json, numpy as np, sys
K=json.load(open('/tmp/beanie/keys.json')); kx={int(k):v for k,v in K['kx'].items()}; ww=K['ww']
NM=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']; nm=lambda p: NM[p%12]+str(p//12-1)
cap=cv2.VideoCapture('/mnt/user-data/uploads/7084bf34-Chezile_-_Beanie_Piano_Cover.mp4')
SPD=97.3; YL=330
def runs(fr,y):
    g=fr.max(axis=2)[y-2:y+3].mean(axis=0)>90; d=np.diff(np.concatenate([[0],g.astype(np.int8),[0]]))
    return list(zip(np.where(d==1)[0],np.where(d==-1)[0]))
def probe(t_list,p,dur):
    tv=t_list-0.11; out=[]
    for frac in (0.15,0.5):     # position along the note: near start and middle
        tt=tv+min(dur*frac,1.0)  # time at which that part of the bar lands
        y=250; kf=int(round((tt-(YL-y)/SPD)*60))
        cap.set(cv2.CAP_PROP_POS_FRAMES,kf); r,f=cap.read()
        rr=[(a,b) for a,b in runs(f,y) if b>kx[p]-35 and a<kx[p]+35]
        out.append([(nm(min(kx,key=lambda m:abs(kx[m]-(a+b)/2))),round((a+b)/2-kx[p],1),int(b-a)) for a,b in rr])
    return out
for arg in json.loads(sys.argv[1]):
    t,p,dur=arg
    print(f'{nm(p):5s} {t:7.2f} ({dur:.2f}s):', probe(t,p,dur))
