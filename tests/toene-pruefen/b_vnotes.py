import numpy as np, json, collections, itertools, sys
K=json.load(open('/tmp/beanie/keys.json')); kx={int(k):v for k,v in K['kx'].items()}; ww=K['ww']
isB=lambda m: m%12 in {1,3,6,8,10}
HW={True:10.5,False:14.0}; SPD=60/37.0; FPS=60.0
RUNS=json.load(open('/tmp/beanie/runs.json')); F=9489; keys=list(range(21,109))
YL=float(sys.argv[1]) if len(sys.argv)>1 else 330
def explain(a,b):
    cand=[m for m in keys if kx[m]+HW[isB(m)]>a+3 and kx[m]-HW[isB(m)]<b-3]; best=None
    for n in (1,2,3):
        for comb in itertools.combinations(cand,n):
            iv=sorted((kx[m]-HW[isB(m)],kx[m]+HW[isB(m)]) for m in comb)
            if any(iv[i+1][0]>iv[i][1]+2 for i in range(len(iv)-1)): continue
            L=iv[0][0]; R=max(q[1] for q in iv); err=abs(L-a)+abs(R-b)+3*(n-1)
            if best is None or err<best[0]: best=(err,comb)
    return best
P={}
for y in ('180','240'):
    lag=int(round((YL-int(y))/SPD)); pres=np.zeros((F,88),bool)
    for k,a,b in RUNS[y]:
        e=explain(a,b)
        if e is None or e[0]>12: continue
        for m in e[1]:
            if k+lag<F: pres[k+lag,m-21]=True
    P[y]=pres
pres=P['180']&P['240']
out=[]
for j in range(88):
    a=pres[:,j]; k=0
    while k<F:
        if a[k]:
            s=k
            while k<F and a[k]: k+=1
            if k-s>=3: out.append({'p':21+j,'s':s/FPS,'e':k/FPS,'len':k-s})
        k+=1
out.sort(key=lambda n:(n['s'],n['p']))
json.dump(out,open('/tmp/beanie/vnotes.json','w')); print('Video-Töne',len(out))
