import json, cv2, random, sys
K=json.load(open('/tmp/aria/keys.json')); kx={int(k):v for k,v in K['kx'].items()}
R={int(k):v for k,v in json.load(open('/tmp/aria/lm.json')).items()}
N=json.load(open('/tmp/aria/notes.json'))['notes']; A=json.load(open('/tmp/aria/assign.json'))
mode=sys.argv[1]; random.seed(int(sys.argv[2]))
idx=[i for i,(n,r) in enumerate(zip(N,A)) if r and r['d']<0.5 and r['m']>0.3 and r['side']==n['h'] and (r['f']!=n['hf'] if mode=='diff' else True)]
pick=random.sample(idx,12)
cap=cv2.VideoCapture('/mnt/user-data/uploads/47382.mp4'); tiles=[]
NM=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']
for i in pick:
    n=N[i]; r=A[i]; k=round((n['s']-0.07)*30)
    cap.set(cv2.CAP_PROP_POS_FRAMES,k); ok,f=cap.read()
    x=int(kx[n['p']])
    cv2.line(f,(x,330),(x,500),(0,255,0),2)
    for h in R.get(k,[]):
        for fi,ti in enumerate([4,8,12,16,20]):
            tx,ty,_=h[ti]; cv2.putText(f,str(fi+1),(int(tx)-6,int(ty)+6),cv2.FONT_HERSHEY_SIMPLEX,0.6,(255,255,0),2)
    x0=max(0,min(1280-360,x-180)); t=f[300:560,x0:x0+360].copy()
    cv2.putText(t,f"{n['h']} {NM[n['p']%12]}{n['p']//12-1} Video:{r['f']} App:{n['hf']}",(5,20),cv2.FONT_HERSHEY_SIMPLEX,0.6,(0,255,255),2)
    tiles.append(t)
import numpy as np
rows=[np.hstack(tiles[j:j+3]) for j in range(0,12,3)]
cv2.imwrite(sys.argv[3],np.vstack(rows))
