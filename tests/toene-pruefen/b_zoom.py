import cv2, json, numpy as np, sys
K=json.load(open('/tmp/beanie/keys.json')); kx={int(k):v for k,v in K['kx'].items()}
NM=['C','Cis','D','Dis','E','F','Fis','G','Gis','A','B','H']; nm=lambda p: NM[p%12]+str(p//12-1)
cap=cv2.VideoCapture('/mnt/user-data/uploads/7084bf34-Chezile_-_Beanie_Piano_Cover.mp4')
cases=json.loads(sys.argv[1]); out=sys.argv[2]; tiles=[]
for lab,t_list,p,dts in cases:
    row=[]
    for dt in dts:
        tv=t_list-0.11+dt; kf=int(round(tv*60)); cap.set(cv2.CAP_PROP_POS_FRAMES,kf); r,f=cap.read(); x=int(kx[p])
        c=f[20:345, max(0,x-45):x+45].copy()
        if c.shape[1]<90: c=cv2.copyMakeBorder(c,0,0,90-c.shape[1],0,cv2.BORDER_CONSTANT)
        c=cv2.resize(c,(135,488),interpolation=cv2.INTER_NEAREST); cv2.line(c,(67,0),(67,10),(0,255,0),3); cv2.line(c,(67,478),(67,488),(0,255,0),3)
        cv2.putText(c,'%+.1f'%dt,(3,480),cv2.FONT_HERSHEY_SIMPLEX,0.45,(255,255,0),1); row.append(c)
    rw=np.hstack(row); rw=cv2.copyMakeBorder(rw,22,3,0,0,cv2.BORDER_CONSTANT,value=(40,40,40)); cv2.putText(rw,f'{lab} {nm(p)} {t_list:.2f}',(4,16),cv2.FONT_HERSHEY_SIMPLEX,0.5,(0,255,255),1)
    tiles.append(rw)
w=max(t.shape[1] for t in tiles); tiles=[cv2.copyMakeBorder(t,0,0,0,w-t.shape[1],cv2.BORDER_CONSTANT) for t in tiles]
cv2.imwrite(out,np.vstack(tiles))
