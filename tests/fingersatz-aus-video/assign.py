import json, numpy as np, collections
K=json.load(open('/tmp/aria/keys.json')); kx={int(k):v for k,v in K['kx'].items()}; ww=K['ww']
isB=lambda m: m%12 in {1,3,6,8,10}
R={int(k):v for k,v in json.load(open('/tmp/aria/lm.json')).items()}
N=json.load(open('/tmp/aria/notes.json'))['notes']
TIPS=[4,8,12,16,20]
# hands per frame labelled L/R via wrist x and tracking
lab={}; last={'L':None,'R':None}
for k in sorted(R):
    hs=R[k]; out={}
    if len(hs)>=2:
        hs=sorted(hs,key=lambda h:h[0][0])[:2]
        out={'L':hs[0],'R':hs[1]}
    elif len(hs)==1:
        h=hs[0]; wx=h[0][0]
        if last['L'] is not None and last['R'] is not None:
            out['L' if abs(wx-last['L'])<abs(wx-last['R']) else 'R']=h
        else: out['L' if wx<640 else 'R']=h
    for s,h in out.items(): last[s]=h[0][0]
    lab[k]=out
res=[]
for i,n in enumerate(N):
    x=kx[n['p']]; ks=range(round((n['s']-0.14)*30), round((n['s']+0.0)*30)+1)
    cand=collections.defaultdict(list)
    for k in ks:
        for side,h in lab.get(k,{}).items():
            for f,ti in enumerate(TIPS):
                tx,ty,tz=h[ti]
                if 320<ty<520: cand[(side,f+1)].append(abs(tx-x))
    sc={c:np.median(v) for c,v in cand.items() if len(v)>=2}
    if not sc: res.append(None); continue
    best=sorted(sc.items(),key=lambda a:a[1])
    (bs,bf),bd=best[0]; second=[d for (s,f),d in best[1:] if s==bs]
    marg=(second[0]-bd) if second else 99
    res.append({'side':bs,'f':bf,'d':round(bd/ww,2),'m':round(marg/ww,2)})
json.dump(res,open('/tmp/aria/assign.json','w'))
ok=[r for r in res if r]; conf=[r for r in ok if r['d']<0.5 and r['m']>0.3]
print('Töne',len(N),'mit Hand',len(ok),'sicher',len(conf))
print('Hand stimmt mit App', sum(1 for n,r in zip(N,res) if r and r['d']<0.5 and r['m']>0.3 and r['side']==n['h']), 'von', len(conf))
print('Finger = App-Handfinger(hf)', sum(1 for n,r in zip(N,res) if r and r['d']<0.5 and r['m']>0.3 and r['side']==n['h'] and r['f']==n['hf']))
print('Finger = App-Anzeige(f)', sum(1 for n,r in zip(N,res) if r and r['d']<0.5 and r['m']>0.3 and r['side']==n['h'] and r['f']==n['f']))
print(collections.Counter((r['side'],r['f']) for r in conf))
