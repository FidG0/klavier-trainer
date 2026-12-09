import json, numpy as np, collections, sys
sys.argv=[sys.argv[0],sys.argv[1]]; D=sys.argv[1]
exec(open('/tmp/kt-scripts/press.py').read().split("res=collections.Counter()")[0])
DP=json.load(open(D+'/dp.json'))
def dpf(n):
    c=[r for r in DP if r[1]==n['p'] and abs(r[0]-n['s'])<0.03]; return c[0][3] if c else None
st=collections.Counter(); amb=[]
for i,n in enumerate(N):
    a=A0[i]; conf=a and a['d']<0.5 and a['m']>0.3 and a['side']==n['h']
    F=feats(n)
    if not F: continue
    two=sorted(F,key=lambda f:F[f]['dist'])[:2]
    if F[two[0]]['dist']>0.6: continue
    sp=max(two,key=lambda f:F[f]['shrink']); dp=dpf(n)
    if conf:
        st['n']+=1
        if dp==sp: st['einig']+=1; st['einig_richtig']+= sp==a['f']
        if dp in two: st['dp_in_two']+=1; st['dp_richtig']+= dp==a['f']
    else:
        if dp==sp and dp in two: amb.append([round(n['s'],3),n['p'],int(sp),n['h']])
print({k:v for k,v in st.items()}, 'Genauigkeit wenn einig: %.3f'%(st['einig_richtig']/max(1,st['einig'])))
print('unklare Töne, bei denen Drücken und Regeln übereinstimmen:',len(amb))
json.dump(amb,open(D+'/amb_add.json','w'))
