import json, numpy as np, sys
D=sys.argv[1]; cases=json.loads(sys.argv[2])
K=json.load(open(D+'/keys.json')); kx={int(k):v for k,v in K['kx'].items()}; ww=K['ww']
R={int(k):v for k,v in json.load(open(D+'/lm.json')).items()}
NM=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']; nm=lambda p: NM[p%12]+str(p//12-1)
for t,p,lst,app in cases:
    x=kx[p]; dist={'L':[],'R':[]}; fing={'L':[],'R':[]}
    for k in range(round((t-0.14)*30), round(t*30)+1):
        hs=sorted(R.get(k,[]),key=lambda h:h[0][0])
        if len(hs)!=2: continue
        for side,h in zip('LR',hs):
            d=[abs(h[ti][0]-x)/ww if 320<h[ti][1]<520 else 9 for ti in (4,8,12,16,20)]
            dist[side].append(min(d)); fing[side].append(int(np.argmin(d))+1)
    if not dist['L']: print(nm(p),t,'keine zwei Hände erkannt'); continue
    dl,dr=np.median(dist['L']),np.median(dist['R'])
    vid='L' if dl<dr else 'R'; sure=min(dl,dr)<0.3 and abs(dl-dr)>0.4
    print('%-5s %7.2f Liste %s App %s | Video %s%s (Abstand L %.2f R %.2f) -> %s'%(nm(p),t,lst,app,vid,' sicher' if sure else ' unsicher',dl,dr,('Liste' if vid==lst else 'App') if sure else '?'))
