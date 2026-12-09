import json,sys
R=json.load(open(sys.argv[1] if len(sys.argv)>1 else '/tmp/tilt.json'))
dt=1/60
for hk in 'LR':
    a=[r[2] for r in R if r[1]==hk]
    v=[(a[i+1]-a[i])/dt for i in range(len(a)-1)]
    acc=[(v[i+1]-v[i])/dt for i in range(len(v)-1)]
    rev=sum(1 for i in range(len(v)-1) if v[i]*v[i+1]<0 and abs(v[i])>0.05 and abs(v[i+1])>0.05)
    import statistics as s
    print(hk, 'Bilder',len(a),'| max Drehtempo %.2f rad/s'%max(abs(x) for x in v), '| mittl. Ruck %.1f'%s.mean(abs(x) for x in acc), '| max Ruck %.0f'%max(abs(x) for x in acc), '| Richtungswechsel',rev, '| Weg %.2f rad'%sum(abs(x)*dt for x in v))
