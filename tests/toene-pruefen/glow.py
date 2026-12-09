import cv2, numpy as np, json
K=json.load(open('/tmp/aria/keys.json')); kx={int(k):v for k,v in K['kx'].items()}; ww=K['ww']
isB=lambda m: m%12 in {1,3,6,8,10}
cap=cv2.VideoCapture('/mnt/user-data/uploads/47382.mp4')
keys=list(range(21,109))
# regions: black key body y 360-395 ; white key: front y 455-485 (below black keys)
reg={}
for m in keys:
    x=kx[m]
    if isB(m): reg[m]=(355,395,int(x-ww*0.18),int(x+ww*0.18))
    else: reg[m]=(452,486,int(x-ww*0.3),int(x+ww*0.3))
# bar landing zone just above keyboard: y 318-336
out=[];bar=[]
while True:
    r,f=cap.read()
    if not r: break
    f=f.astype(np.int16)
    rg=f[:,:,2]-f[:,:,1]; br=f.mean(axis=2)
    out.append([float(rg[y0:y1,max(0,x0):x1].mean()) for (y0,y1,x0,x1) in (reg[m] for m in keys)])
    bar.append([float(br[318:336,max(0,int(kx[m]-ww*0.2)):int(kx[m]+ww*0.2)].mean()) for m in keys])
np.save('/tmp/aria/glow.npy',np.array(out,dtype=np.float32)); np.save('/tmp/aria/bar.npy',np.array(bar,dtype=np.float32))
print(len(out))
