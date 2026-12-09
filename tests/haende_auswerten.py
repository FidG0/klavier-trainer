import json, sys, math
R=json.load(open(sys.argv[1]))
on=miss=0; st=0; tot=0; jumps=0; hj=0; prev={}
for r in R:
    for h in r['h']:
        k=h['hk']
        for i,f in enumerate(h['f']):
            tot+=1
            if f[1]>1.001: st+=1
            if f[2]: on+=1; miss+=f[6]
            key=(k,i)
            if key in prev:
                d=math.hypot(f[4]-prev[key][0],f[5]-prev[key][1])
                if d>40: jumps+=1
            prev[key]=(f[4],f[5])
        if ('x',k) in prev and abs(h['x']-prev[('x',k)])>30: hj+=1
        prev[('x',k)]=h['x']
print('gedehnt: %.1f%% | gedrückte Töne ohne Finger: %.1f%% (%d von %d) | Fingersprünge >40px/Bild: %d | Handsprünge >30px: %d'%(100*st/tot,100*miss/max(1,on),miss,on,jumps,hj))
