import json, numpy as np, collections, sys
D=sys.argv[1]
K=json.load(open(D+'/keys.json')); kx={int(k):v for k,v in K['kx'].items()}; ww=K['ww']
R={int(k):v for k,v in json.load(open(D+'/lm.json')).items()}
N=json.load(open(D+'/notes.json'))['notes']; A0=json.load(open(D+'/assign.json'))
TIPS=[4,8,12,16,20]; DIP=[3,7,11,15,19]; lab={}; last={'L':None,'R':None}
for k in sorted(R):
    hs=R[k]; out={}
    if len(hs)>=2: hs=sorted(hs,key=lambda h:h[0][0])[:2]; out={'L':hs[0],'R':hs[1]}
    elif len(hs)==1:
        h=hs[0]; wx=h[0][0]
        if last['L'] is not None and last['R'] is not None: out['L' if abs(wx-last['L'])<abs(wx-last['R']) else 'R']=h
        else: out['L' if wx<640 else 'R']=h
    for s,h in out.items(): last[s]=h[0][0]
    lab[k]=out
def feats(n):
    k1=round(n['s']*30); k0=k1-6
    h0=lab.get(k0,{}).get(n['h']); h1=lab.get(k1,{}).get(n['h'])
    if not h0 or not h1: return None
    x=kx[n['p']]; F={}
    w0=np.array(h0[0][:2]); w1=np.array(h1[0][:2])
    for f in range(5):
        t0=np.array(h0[TIPS[f]][:2])-w0; t1=np.array(h1[TIPS[f]][:2])-w1
        F[f+1]={'dist':abs(h1[TIPS[f]][0]-x)/ww,'dz':h1[TIPS[f]][2]-h0[TIPS[f]][2],'shrink':np.linalg.norm(t0)-np.linalg.norm(t1),'dy':h1[TIPS[f]][1]-h0[TIPS[f]][1]}
    return F
res=collections.Counter()
for i,n in enumerate(N):
    a=A0[i]
    if not(a and a['d']<0.5 and a['m']>0.3 and a['side']==n['h']): continue
    F=feats(n)
    if not F: continue
    two=sorted(F,key=lambda f:F[f]['dist'])[:2]
    for key in ('dz','shrink','dy'):
        pick=max(two,key=lambda f:F[f][key]); res[key]+= pick==a['f']
        pick2=min(two,key=lambda f:F[f][key]); res[key+'_min']+= pick2==a['f']
    res['n']+=1; res['nächster']+= two[0]==a['f']
print({k:(round(v/res['n'],3) if k!='n' else v) for k,v in res.items()})
