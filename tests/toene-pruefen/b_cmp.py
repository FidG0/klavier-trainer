import json, numpy as np, collections
V=json.load(open('/tmp/beanie/vnotes.json'))
s=open('/home/claude/kt-app/songs.js').read(); L=json.loads(s[s.index('['):s.rindex(']')+1]); T=[x for x in L if x['id']=='beanie'][0]['n']
NM=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']; nm=lambda p: NM[p%12]+str(p//12-1)
OFF=-0.11
byp=collections.defaultdict(list)
for j,v in enumerate(V): byp[v['p']].append(j)
used=set(); pairs={}
for i,t in enumerate(T):
    best=None;bd=0.08
    for j in byp[t[2]]:
        if j in used: continue
        d=abs(V[j]['s']-(t[0]+OFF))
        if d<bd: bd=d;best=j
    if best is not None: used.add(best); pairs[i]=best
miss=[i for i in range(len(T)) if i not in pairs]; extra=[j for j in range(len(V)) if j not in used]
print('gepaart',len(pairs),'| nur Liste',len(miss),'| nur Video',len(extra))
print('nur Liste:',[(round(T[i][0],2),nm(T[i][2]),T[i][3],round(T[i][1]-T[i][0],2)) for i in miss])
print('nur Video:',[(round(V[j]['s']-OFF,2),nm(V[j]['p']),round(V[j]['e']-V[j]['s'],2)) for j in extra])
de=[ (V[j]['e']-OFF)-T[i][1] for i,j in pairs.items()]
big=[(round(T[i][0],2),nm(T[i][2]),round(T[i][1]-T[i][0],2),round(V[j]['e']-V[j]['s'],2)) for i,j in pairs.items() if abs((V[j]['e']-OFF)-T[i][1])>0.15]
print('Ende weicht >0,15 s ab:',len(big),big[:30])
json.dump({'pairs':pairs,'miss':miss,'extra':extra},open('/tmp/beanie/bcmp.json','w'))
