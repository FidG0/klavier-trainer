# MakeHuman-Hand (CC0) -> kompaktes Toon-Handmodell. Koordinaten: x rechts (Kleinfinger), y Fingerrichtung, z zur Kamera (Handruecken). Einheit: Handbreite an den Knoecheln = 1
import struct,json,sys,numpy as np
d=open('/mnt/project-files/haende-3/hand3d_mh.glb','rb').read(); n=struct.unpack('<I',d[12:16])[0]; j=json.loads(d[20:20+n]); b=d[20+n+8:]
def acc(i):
    a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];ct={5126:np.float32,5123:np.uint16,5121:np.uint8,5125:np.uint32}[a['componentType']];k={'SCALAR':1,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
    return np.frombuffer(b,ct,a['count']*k,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,k)
pr=j['meshes'][0]['primitives'][0]['attributes']
P=acc(pr['POSITION']).astype(float); J=acc(pr['JOINTS_0']).astype(int); W=acc(pr['WEIGHTS_0']).astype(float); I=acc(j['meshes'][0]['primitives'][0]['indices']).reshape(-1,3).astype(int)
if W.max()>2: W/=W.max()
W/=W.sum(1,keepdims=True)
col=acc(pr['COLOR_0']); print('col',col.min(0),col.max(0),col.dtype)
sk=[j['nodes'][i] for i in j['skins'][0]['joints']]
names=[s['name'] for s in sk]; T=np.array([s.get('translation',[0,0,0]) for s in sk],float)
f=lambda A:np.stack([A[:,2],-A[:,1],A[:,0]],1)
P=f(P);T=f(T)
S=1/abs(T[names.index('pinky-finger-phalanx-proximal')][0]-T[names.index('index-finger-phalanx-proximal')][0])
o=T[names.index('middle-finger-phalanx-proximal')].copy()
P=(P-o)*S;T=(T-o)*S
# Schweissen (gleiche Punkte) fuer glatte Normalen
keep=(P[I][:,:,1]>-3.0).all(1);I=I[keep]
key={};wi=np.zeros(len(P),int);U=[]
for i,p in enumerate(np.round(P,4)):
    k=tuple(p)
    if k not in key:key[k]=len(U);U.append(i)
    wi[i]=key[k]
U=np.array(U);P=P[U];J=J[U];W=W[U];I=wi[I];I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])]
print('verts',len(P),'tris',len(I),'bbox',P.min(0),P.max(0))
fn=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]);N=np.zeros_like(P)
for k in range(3):np.add.at(N,I[:,k],fn)
N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
if (N*(P-P.mean(0))).sum()<0: N=-N;I=I[:,::-1]
use=np.unique(I);mp=np.full(len(P),-1);mp[use]=np.arange(len(use));P=P[use];J=J[use];W=W[use];N=N[use];COL=col[U][use];I=mp[I]
nb=np.concatenate([I[:,[0,1]],I[:,[1,2]],I[:,[2,0]]]);nb=np.unique(np.sort(nb,1),axis=0)
def smooth(A,it,l=.5):
    deg=np.bincount(nb.ravel(),minlength=len(P))[:,None]
    for _ in range(it):
        s=np.zeros_like(A);np.add.at(s,nb[:,0],A[nb[:,1]]);np.add.at(s,nb[:,1],A[nb[:,0]]);A=A*(1-l)+l*s/np.maximum(deg,1)
    return A
Ns=smooth(N,26);Ns/=np.linalg.norm(Ns,axis=1,keepdims=True)
# Knochen: 0 Handteller/Arm, dann je Finger 3 Glieder (Daumen: metacarpal, proximal, distal)
fin=['thumb','index-finger','middle-finger','ring-finger','pinky-finger'];bone={};joints=[]
for a,g in enumerate(fin):
    seg=['metacarpal','phalanx-proximal','phalanx-distal','tip'] if a==0 else ['phalanx-proximal','phalanx-intermediate','phalanx-distal','tip']
    q=[T[names.index(g+'-'+s)] for s in seg];joints.append(q)
    for s,c in enumerate(seg[:3]):bone[g+'-'+c]=1+a*3+s
    bone[g+'-tip']=1+a*3+2
m=np.array([bone.get(x,0) for x in names])
B=m[J]
W16=np.zeros((len(P),16));
for k in range(4):np.add.at(W16,(np.arange(len(P)),B[:,k]),W[:,k])
W16=smooth(W16,2,.4)
o4=np.argsort(-W16,1)[:,:4];w4=np.take_along_axis(W16,o4,1);w4/=w4.sum(1,keepdims=True)
joints=np.array(joints)
# Comic-Proportion: Handteller kuerzer und etwas breiter, Finger etwas dicker am Ansatz
def cp(A):
    A=A.copy();y=A[...,1];k=np.clip(-y/1.0,0,1);A[...,1]=np.where(y<0,y*(1-.22*np.clip(-y/.6,0,1)),y);A[...,0]*=1+.07*k*np.clip(3+y,0,1);return A
P=cp(P);joints=cp(joints);print(np.round(joints,3).tolist())
# Fingerkoordinaten je Punkt: Finger (0 keiner), u laengs in Gliedern 0..3, v quer in Fingerbreiten, t oben
dom=o4[:,0];FC=np.zeros((len(P),3));HW=[.150,.128,.128,.118,.098]
for i in range(len(P)):
    best=None
    for a in ([(dom[i]-1)//3] if dom[i]>0 else range(5)):
        q=joints[a]
        for ss in range(3):
            A=q[ss];D=q[ss+1]-A;L=np.linalg.norm(D);t=np.dot(P[i]-A,D)/L/L;tc=np.clip(t,-3 if ss==0 else 0,1.4 if ss==2 else 1);dist=np.linalg.norm(P[i]-A-D*tc)
            if best is None or dist<best[0]: best=(dist,ss+tc,D/L,P[i]-A-D*tc,a)
    _,u,e,r,a=best
    up=np.array([-.55,-.1,.83]) if a==0 else np.array([0,0,1.])
    up=up-e*np.dot(up,e);up/=np.linalg.norm(up);la=np.cross(e,up)
    if dom[i]==0:u=min(u,.6)
    FC[i]=[u,np.clip(np.dot(r,la)/HW[a],-3,3),np.clip(np.dot(r,up)/HW[a],-3,3)]
np.savez("hand.npz",C=COL,P=P,N=Ns,NR=N,I=I,B=o4,W=w4,J=joints,FC=FC,dom=dom)
# Binaer: int16 pos*8000? , int8 normal, u8 bones, u8 weights, int16 u,v,t
print('fingerdicke v', [np.round(np.abs(FC[(dom>=1+a*3)&(dom<=3+a*3)&(FC[:,0]>1.2)][:,1]).max(),3) for a in range(5)])
sc=8000
v=len(P);w8=np.round(w4*255).astype(np.uint8)
out=struct.pack('<4sIII',b'KTH1',v,len(I)*3,0)
out+=np.concatenate([np.round(P*sc).astype(np.int16),np.round(FC*sc).astype(np.int16)],1).astype('<i2').tobytes()
out+=np.concatenate([np.round(Ns*127).astype(np.int8),np.zeros((v,1),np.int8)],1).tobytes()
out+=o4.astype(np.uint8).tobytes()+w8.tobytes()+I.astype('<u2').tobytes()
open('hand.bin','wb').write(out);json.dump(np.round(joints,4).tolist(),open('joints.json','w'))
import gzip;print(len(out),len(gzip.compress(out)))
