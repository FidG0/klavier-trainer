# Ruckeln: Kuppenwege in Tastenbreiten, je Bild. Spitzen von Tempo und Beschleunigung
import json,sys,numpy as np
for d in sys.argv[1:]:
    T=json.load(open(d+'/tips.json'));fps=1/(T[1]['t']-T[0]['t'])
    for h in 'LR':
        P=np.array([np.array([p[:2] for p in q[h]])/q['kw'] for q in T if q[h]]);   # n,5,2
        # Kamera herausrechnen: x als Taste
        X=np.array([[(p[0]/q['kw']) + q['s'] for p in q[h]] for q in T if q[h]]);Y=P[:,:,1]
        Z=np.stack([X,Y],2);v=np.linalg.norm(np.diff(Z,axis=0),axis=2);a=np.linalg.norm(np.diff(Z,2,axis=0),axis=2)
        m=Z.mean(1);vm=np.linalg.norm(np.diff(m,axis=0),axis=1);am=np.linalg.norm(np.diff(m,2,axis=0),axis=1)
        rev=0
        print(d.split('/')[-1],h,'Kuppe/Bild max %.2f 99%% %.2f | Ruck max %.2f 99%% %.2f Mittel %.3f | Hand/Bild max %.2f, Ruck max %.2f Mittel %.3f | Sprünge>0.6: %d'%(v.max(),np.percentile(v,99),a.max(),np.percentile(a,99),a.mean(),vm.max(),am.max(),am.mean(),(v>.6).sum()))
