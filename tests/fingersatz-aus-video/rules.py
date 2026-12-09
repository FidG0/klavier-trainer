import json, collections
N=json.load(open('/tmp/aria/notes.json'))['notes']; A=json.load(open('/tmp/aria/assign.json'))
isB=lambda m: m%12 in {1,3,6,8,10}
NM=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']
nm=lambda p: NM[p%12]+str(p//12-1)
G=[(n,a) for n,a in zip(N,A) if a and a['d']<0.5 and a['m']>0.3 and a['side']==n['h']]
print('sichere Töne',len(G))
for side in 'LR':
    S=sorted([x for x in G if x[0]['h']==side],key=lambda x:x[0]['s'])
    print('\n=== Hand',side,len(S))
    print('Finger gesamt', sorted(collections.Counter(a['f'] for n,a in S).items()))
    print('auf Schwarz', sorted(collections.Counter(a['f'] for n,a in S if isB(n['p'])).items()))
    # chords: notes within 60 ms
    ch=[];cur=[S[0]]
    for x in S[1:]:
        if x[0]['s']-cur[-1][0]['s']<0.06: cur.append(x)
        else: ch.append(cur); cur=[x]
    ch.append(cur)
    oc=collections.Counter(); 
    for c in ch:
        if len(c)==2:
            c2=sorted(c,key=lambda x:x[0]['p']); iv=c2[1][0]['p']-c2[0][0]['p']; oc[(iv,c2[0][1]['f'],c2[1][1]['f'])]+=1
    print('Zweiklänge (Abstand, tief, hoch):', oc.most_common(12))
    # sequential pairs (single events)
    sq=collections.Counter(); rep=collections.Counter(); app=collections.Counter()
    for i in range(1,len(ch)):
        a,b=ch[i-1],ch[i]
        if len(a)==1 and len(b)==1 and b[0][0]['s']-a[0][0]['s']<0.5:
            iv=(b[0][0]['p']-a[0][0]['p']); fa,fb=a[0][1]['f'],b[0][1]['f']
            if iv==0: rep[(fa,fb)]+=1
            else: sq[(iv,fa,fb)]+=1
    print('Tonwiederholung (Finger vorher, nachher):', rep.most_common(8))
    print('Schritte (Halbtöne, Finger, Finger):', sq.most_common(25))
    # most common pitch->finger
    pf=collections.defaultdict(collections.Counter)
    for n,a in S: pf[n['p']][a['f']]+=1
    print('Ton -> Finger (häufigste Töne):', [(nm(p),dict(c)) for p,c in sorted(pf.items(),key=lambda kv:-sum(kv[1].values()))[:14]])
