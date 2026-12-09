import cv2, numpy as np, json, collections
K=json.load(open('/tmp/aria/keys.json')); kx={int(k):v for k,v in K['kx'].items()}; ww=K['ww']
isB=lambda m: m%12 in {1,3,6,8,10}
cap=cv2.VideoCapture('/mnt/user-data/uploads/47382.mp4'); rows=[100,160]; RUNS={y:[] for y in rows}
km=np.array(list(range(21,109))); kxs=np.array([kx[m] for m in km])
k=0
while True:
    r,f=cap.read()
    if not r: break
    g=f.max(axis=2)
    for y in rows:
        line=g[y-2:y+3].mean(axis=0)>90
        d=np.diff(np.concatenate([[0],line.astype(np.int8),[0]]))
        st=np.where(d==1)[0]; en=np.where(d==-1)[0]
        for a,b in zip(st,en):
            if b-a<4: continue
            c=(a+b)/2; RUNS[y].append((k,float(a),float(b)))
    k+=1
json.dump(RUNS,open('/tmp/aria/runs.json','w'))
W=[(b-a) for _,a,b in RUNS[160]]; print('Breiten', np.percentile(W,[5,25,50,75,95,99]))
# width by nearest-key type
wb=collections.defaultdict(list)
for _,a,b in RUNS[160]:
    c=(a+b)/2; j=int(np.argmin(np.abs(kxs-c))); wb[isB(km[j])].append(b-a)
print('schwarz', np.percentile(wb[True],[10,50,90]) if wb[True] else None, len(wb[True]),' weiß', np.percentile(wb[False],[10,50,90]), len(wb[False]))
