import cv2, numpy as np, json
V='/mnt/user-data/uploads/7084bf34-Chezile_-_Beanie_Piano_Cover.mp4'
cap=cv2.VideoCapture(V); rows=[60,120,180,240,300]; RUNS={str(y):[] for y in rows}; k=0; prof=[]
while True:
    r,f=cap.read()
    if not r: break
    g=f.max(axis=2)
    for y in rows:
        line=g[y-2:y+3].mean(axis=0)>90
        d=np.diff(np.concatenate([[0],line.astype(np.int8),[0]]))
        for a,b in zip(np.where(d==1)[0],np.where(d==-1)[0]):
            if b-a>=4: RUNS[str(y)].append((k,int(a),int(b)))
    if k%600==0: prof.append(g[:, 640].astype(int).tolist())
    k+=1
json.dump(RUNS,open('/tmp/beanie/runs.json','w')); print('Bilder',k, {y:len(v) for y,v in RUNS.items()})
W=[b-a for _,a,b in RUNS['180']]; print('Breiten',np.percentile(W,[5,25,50,75,95]))
