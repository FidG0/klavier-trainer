import cv2, numpy as np, json, sys, subprocess
V=sys.argv[1]; D=sys.argv[2]; dur=float(sys.argv[3])
fs=[]
for t in np.linspace(5,dur-5,10):
    cap=cv2.VideoCapture(V); cap.set(cv2.CAP_PROP_POS_MSEC,t*1000); r,f=cap.read(); fs.append(f)
med=np.median(np.stack(fs),axis=0).astype(np.uint8); cv2.imwrite(D+'/median.png',med)
g=cv2.cvtColor(med,cv2.COLOR_BGR2GRAY)
col=g[:,:].mean(axis=1); print('Zeilenhelligkeit', [(y,int(col[y])) for y in range(300,540,10)])
# keyboard rows: find black-key row: row where many dark runs alternate with bright
best=None
for y in range(250,600,2):
    row=g[y]; dark=row<60; bright=row>120
    trans=np.sum(dark[1:]!=dark[:-1])
    if bright.mean()>0.35 and (best is None or trans>best[1]): best=(y,trans)
print('Reihe schwarze Tasten',best)
y=best[0]; row=g[y-4:y+5].mean(axis=0); dark=row<60
runs=[];x=0
while x<len(row):
    if dark[x]:
        a=x
        while x<len(row) and dark[x]: x+=1
        runs.append((a,x-1))
    x+=1
b=[(a+c)/2 for a,c in runs if 6<c-a<30]; print(len(b))
d=[round(b[i+1]-b[i]) for i in range(len(b)-1)]; print(d)
json.dump({'black':b,'y':y},open(D+'/kb.json','w'))
