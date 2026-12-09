import cv2, numpy as np, json
K=json.load(open('/tmp/aria/keys.json')); kx={int(k):v for k,v in K['kx'].items()}; ww=K['ww']
cap=cv2.VideoCapture('/mnt/user-data/uploads/47382.mp4'); rows=[40,100,160,220]
out={y:[] for y in rows}; prof=[]
while True:
    r,f=cap.read()
    if not r: break
    g=f.max(axis=2).astype(np.int16)
    for y in rows:
        out[y].append([float(g[y-3:y+4,max(0,int(kx[m]-ww*0.22)):int(kx[m]+ww*0.22)].mean()) for m in range(21,109)])
for y in rows: np.save(f'/tmp/aria/row{y}.npy',np.array(out[y],dtype=np.float32))
