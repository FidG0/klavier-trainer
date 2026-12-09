import json, numpy as np, collections, sys
D=sys.argv[1]; FPSV=float(sys.argv[2]); SONG=sys.argv[3]; FILE=sys.argv[4]
K=json.load(open(D+'/keys.json')); kx={int(k):v for k,v in K['kx'].items()}; ww=K['ww']
R={int(k):v for k,v in json.load(open(D+'/lm.json')).items()}
N=json.load(open(D+'/notes.json'))['notes']; A0=json.load(open(D+'/assign.json'))
TIPS=[4,8,12,16,20]; lab={}; last={'L':None,'R':None}
for k in sorted(R):
    hs=R[k]; out={}
    if len(hs)>=2: hs=sorted(hs,key=lambda h:h[0][0])[:2]; out={'L':hs[0],'R':hs[1]}
    elif len(hs)==1:
        h=hs[0]; wx=h[0][0]
        if last['L'] is not None and last['R'] is not None: out['L' if abs(wx-last['L'])<abs(wx-last['R']) else 'R']=h
        else: out['L' if wx<640 else 'R']=h
    for s,h in out.items(): last[s]=h[0][0]
    lab[k]=out
add=[];why=collections.Counter()
for i,n in enumerate(N):
    a=A0[i]
    if a and a['d']<0.5 and a['m']>0.3 and a['side']==n['h']: continue
    x=kx[n['p']]; cand=collections.defaultdict(list)
    for k in range(round((n['s']-0.25)*30), round((n['s']+0.15)*30)+1):
        h=lab.get(k,{}).get(n['h'])
        if not h: continue
        for fi,ti in enumerate(TIPS):
            tx,ty,_=h[ti]
            if 320<ty<520: cand[fi+1].append(abs(tx-x))
    sc={c:np.percentile(v,25) for c,v in cand.items() if len(v)>=2}
    if not sc: why['keine Hand']+=1; continue
    best=sorted(sc.items(),key=lambda q:q[1]); bf,bd=best[0]; marg=(best[1][1]-bd) if len(best)>1 else 99
    if bd/ww<0.35 and marg/ww>0.5: add.append([round(n['s'],3),n['p'],int(bf),n['h']])
    else: why['zu weit' if bd/ww>=0.35 else 'zwei Finger nah']+=1
s=open('/home/claude/kt-app/songs.js').read(); L=json.loads(s[s.index('['):s.rindex(']')+1]); P=[x for x in L if x['id']==SONG][0]['n']
add=[q for q in add if any(r[2]==q[1] and abs(r[0]-q[0])<0.03 for r in P)]
T=json.load(open('/home/claude/kt-app/fingers/'+FILE))
T['notes']=[q for q in T['notes'] if any(r[2]==q[1] and abs(r[0]-q[0])<0.03 for r in P)]
have={(q[0],q[1]) for q in T['notes']}
add=[q for q in add if (q[0],q[1]) not in have]
T['notes']=sorted(T['notes']+add,key=lambda q:(q[0],q[1])); json.dump(T,open('/home/claude/kt-app/fingers/'+FILE,'w'),separators=(',',':'))
json.dump(add,open(D+'/added.json','w'))
print('zusätzlich',len(add),'| Vorlage',len(T['notes']),'von',len(P),'| unklar:',dict(why))
