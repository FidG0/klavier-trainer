import cv2, json, numpy as np, sys
K=json.load(open('/tmp/aria/keys.json')); kx={int(k):v for k,v in K['kx'].items()}; ww=K['ww']
isB=lambda m: m%12 in {1,3,6,8,10}
cap=cv2.VideoCapture('/mnt/user-data/uploads/47382.mp4')
cases=json.loads(sys.argv[1])
NM=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']; nm=lambda p: NM[p%12]+str(p//12-1)
# vertical profile along key column in a frame where the junction is at row ~180 (landing 332, 4px/frame)
for lab,p,tl in cases:
    best=None
    x=kx[p]; bw=(0.55 if isB(p) else 0.85)*ww
    cols=[int(x+o*bw) for o in (-0.36,-0.18,0,0.18,0.36)]
    res=[]
    for kf in range(round(tl*30)-45, round(tl*30)-20):
        cap.set(cv2.CAP_PROP_POS_FRAMES,kf); r,f=cap.read(); g=f.max(axis=2).astype(int)
        y=int(332-(tl*30-kf)*4)   # expected junction row
        if y<20 or y>320: continue
        win=g[y-10:y+11][:,cols]          # 21 rows x 5 cols
        dark=(win<90)
        fullrow=dark.all(axis=1).any()    # some row dark across all 5 columns
        partial=dark.any(axis=1).sum()
        center=win[:,2]
        res.append((kf,y,bool(fullrow),int(partial),int(center.min()),int(win.mean())))
    full=sum(1 for q in res if q[2]); n=len(res)
    print(f"{lab:9s} {nm(p):5s} {tl:7.2f}s  Bilder mit durchgehender Naht: {full}/{n}  mittlere Helligkeit {np.mean([q[5] for q in res]):.0f}")
