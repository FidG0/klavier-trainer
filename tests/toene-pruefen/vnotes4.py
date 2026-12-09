import numpy as np, json, collections, itertools
K=json.load(open('/tmp/aria/keys.json')); kx={int(k):v for k,v in K['kx'].items()}; ww=K['ww']
isB=lambda m: m%12 in {1,3,6,8,10}
HW={True:8.5,False:15.0}
RUNS=json.load(open('/tmp/aria/runs.json')); F=5177
keys=list(range(21,109))
def explain(a,b):
    w=b-a
    cand=[m for m in keys if kx[m]+HW[isB(m)]>a+3 and kx[m]-HW[isB(m)]<b-3]
    best=None
    for n in (1,2,3):
        for comb in itertools.combinations(cand,n):
            # no two overlapping same-type duplicates; union extent
            L=min(kx[m]-HW[isB(m)] for m in comb); R=max(kx[m]+HW[isB(m)] for m in comb)
            # gaps: union must be connected
            iv=sorted((kx[m]-HW[isB(m)],kx[m]+HW[isB(m)]) for m in comb)
            if any(iv[i+1][0]>iv[i][1]+2 for i in range(len(iv)-1)): continue
            err=abs(L-a)+abs(R-b)+3*(n-1)
            if best is None or err<best[0]: best=(err,comb)
    return best
P={}
for y,lag in (('100',58),('160',43)):
    pres=np.zeros((F,88),bool)
    for k,a,b in RUNS[y]:
        e=explain(a,b)
        if e is None or e[0]>14: continue
        for m in e[1]:
            kk=k+lag
            if kk<F: pres[kk,m-21]=True
    P[y]=pres
pres=P['100']&P['160']
# allow 1-frame dropout inside same note? keep strict, but fill single-frame holes where both neighbours on in either row
both=P['100']|P['160']
out=[]
for j in range(88):
    a=pres[:,j].copy()
    k=0
    while k<F:
        if a[k]:
            s=k
            while k<F and a[k]: k+=1
            out.append({'p':21+j,'k0':s,'k1':k,'s':s/30,'e':k/30,'len':k-s})
        k+=1
out.sort(key=lambda n:(n['s'],n['p']))
json.dump(out,open('/tmp/aria/vnotes.json','w'))
np.save('/tmp/aria/P100.npy',P['100']); np.save('/tmp/aria/P160.npy',P['160'])
print('Video-Töne',len(out), collections.Counter(min(8,n['len']) for n in out))
