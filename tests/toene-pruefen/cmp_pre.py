import json, sys, collections
s=open('/home/claude/kt-app/songs.js').read(); L=json.loads(s[s.index('['):s.rindex(']')+1]); T=[x for x in L if x['id']=='aria-math'][0]['n']
NM=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']; nm=lambda p: NM[p%12]+str(p//12-1)
for path in sys.argv[1:]:
    N=json.load(open(path))['notes']
    byp=collections.defaultdict(list)
    for j,t in enumerate(T): byp[t[2]].append(j)
    # global offset
    ds=sorted(T[j][0]-n['s'] for n in N for j in byp[n['p']] if abs(T[j][0]-n['s'])<0.3); off=ds[len(ds)//2]
    used=set(); ok=0; extra=[]
    for n in N:
        best=None;bd=0.16
        for j in byp[n['p']]:
            if j in used: continue
            d=abs(T[j][0]-(n['s']+off))
            if d<bd: bd=d;best=j
        if best is None: extra.append(n)
        else: used.add(best); ok+=1
    miss=[T[j] for j in range(len(T)) if j not in used]
    ex_split=[n for n in extra if any(m['p']==n['p'] and 0<=n['s']-m['e']<0.08 for m in N)]
    print('%-16s Töne %d | richtig %d von %d | zu viel %d (davon geteilt %d) | fehlt %d'%(path.split('/')[-1],len(N),ok,len(T),len(extra),len(ex_split),len(miss)))
    if len(sys.argv)==2:
        print(' zu viel:',[(round(n['s'],2),nm(n['p'])) for n in extra]); print(' fehlt:',[(round(t[0],2),nm(t[2])) for t in miss])
