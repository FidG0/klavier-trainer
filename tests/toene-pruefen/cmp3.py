import json, numpy as np, sys, collections
V=json.load(open('/tmp/aria/vnotes.json'))
NM=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']; nm=lambda p: NM[p%12]+str(p//12-1)
isB=lambda m: m%12 in {1,3,6,8,10}
# clean truth: drop black-key video notes that coincide with an adjacent white note of similar timing
def dup(v):
    if not isB(v['p']): return False
    return any(abs(w['p']-v['p'])==1 and not isB(w['p']) and w['s']<=v['s']+0.05 and w['e']>=v['e']-0.05 for w in V)
VT=[v for v in V if not dup(v) and v['len']>=2]
def run(path, verbose):
    N=json.load(open(path))['notes']
    byp=collections.defaultdict(list)
    for j,v in enumerate(VT): byp[v['p']].append(j)
    raw=[]
    for n in N:
        c=[VT[j]['s']-n['s'] for j in byp.get(n['p'],[]) if abs(VT[j]['s']-n['s'])<0.45]; raw.append(min(c,key=abs) if c else None)
    ts=np.array([n['s'] for n in N]); 
    off=[]
    for i,n in enumerate(N):
        w=[raw[k] for k in np.where(np.abs(ts-n['s'])<4)[0] if raw[k] is not None]; off.append(float(np.median(w)) if w else -0.1)
    used=set(); pairs={}
    for i,n in enumerate(N):
        best=None;bd=0.09
        for j in byp.get(n['p'],[]):
            if j in used: continue
            d=abs(VT[j]['s']-(n['s']+off[i]))
            if d<bd: bd=d;best=j
        if best is not None: used.add(best); pairs[i]=best
    miss=[i for i in range(len(N)) if i not in pairs]; extra=[j for j in range(len(VT)) if j not in used]
    gl=[i for i in miss if 62.4<N[i]['s']<63.2]; intro=[i for i in miss if N[i]['s']<3.7]
    other=[i for i in miss if i not in gl and i not in intro]
    split=[i for i in other if any(m['p']==N[i]['p'] and 0<=N[i]['s']-m['e']<0.08 for m in N)]
    ghost=[i for i in other if i not in split]
    vex=[j for j in extra if not (62.3<VT[j]['s']<63.2)]
    print(path.split('/')[-1],'| Töne',len(N),'| richtig',len(pairs),'| Glissando',len(gl),'| Anfang (Schrift)',len(intro),'| geteilt (doppelt)',len(split),'| Geisterton',len(ghost),'| fehlt der App',len(vex))
    if verbose:
        print('  geteilt:',[(round(N[i]['s'],2),nm(N[i]['p'])) for i in split])
        print('  Geist:',[(round(N[i]['s'],2),nm(N[i]['p']),round(N[i]['e']-N[i]['s'],2)) for i in ghost])
        print('  fehlt:',[(round(VT[j]['s'],2),nm(VT[j]['p']),VT[j]['len']) for j in vex])
    return N,pairs,miss,vex,off
if __name__=='__main__':
    for p in sys.argv[1:]: run(p, True)
