import json, numpy as np, sys
D=sys.argv[1]
BLK={1,3,6,8,10}; isB=lambda m: m%12 in BLK
WIDX={};w=0
for m in range(21,109):
    if not isB(m): WIDX[m]=w; w+=1
b=json.load(open(D+'/kb.json'))['black']; bm=[m for m in range(21,109) if isB(m)]; assert len(bm)==len(b)==36
J=np.array([WIDX[m-1]+1 for m in bm]); X=np.array(b); ww,x0=np.polyfit(J,X,1)
off={pc:float(np.median([X[i]-(x0+ww*J[i]) for i,m in enumerate(bm) if m%12==pc])) for pc in BLK}
kx={m:(x0+(WIDX[m]+0.5)*ww if not isB(m) else x0+(WIDX[m-1]+1)*ww+off[m%12]) for m in range(21,109)}
json.dump({'kx':kx,'ww':ww},open(D+'/keys.json','w')); print('ww',round(ww,2))
