# Hand-KI (ktlr.js) lernen und prüfen, 22.12.2026
# Lernstoff: Klavierstücke der Mutopia-Sammlung (https://www.mutopiaproject.org), nur mit dem Vermerk "Public Domain" und genau zwei Notensystemen.
# Oberes System = rechte Hand, unteres = linke. Liste der Stücke: hand_ki_stuecke.txt.
#   python3 hand_ki.py noten <ordner mit .mid> <set.json>           Noten lesen (braucht mido)
#   python3 hand_ki.py lernen <lernen.json> <pruefen.json> <hand.pt> [Schritte]   (braucht torch und numpy, 3000 Schritte = etwa 25 min auf 4 Kernen)
#   python3 hand_ki.py export <hand.pt> <ktlr.js>                   Gewichte (int8) in die App-Datei schreiben, Rest der Datei bleibt
# Prüfstücke stammen von Komponisten, die im Lernstoff nicht vorkommen. Die Merkmale in feat() müssen denen in ktlr.js entsprechen.
import json,random,sys,time,math,glob,os,collections
import numpy as np,torch,torch.nn as nn
torch.set_num_threads(4); random.seed(1);np.random.seed(1);torch.manual_seed(1)
def order(N):
    # N: s,e,p,... nach Anschlaggruppen (55 ms), darin nach Tonhöhe
    N=sorted(N,key=lambda n:(n[0],n[2])); out=[];cur=[]
    for n in N:
        if cur and n[0]-cur[0][0]>.055: out+=sorted(cur,key=lambda n:n[2]); cur=[]
        cur.append(n)
    return out+sorted(cur,key=lambda n:n[2])
lg=lambda x:math.log1p(max(0,x)*10)/3
def feat(N):
    n=len(N); X=np.zeros((n,11),np.float32); act=[]
    for i in range(n):
        s,e,p=N[i][:3]; a=N[i-1] if i else None; b=N[i+1] if i+1<n else None
        act=[x for x in act if x[1]>s+.03]
        lo=min([x[2] for x in act],default=p); hi=max([x[2] for x in act],default=p)
        X[i]=[(p-62)/20,lg(s-a[0]) if a else 1,lg(b[0]-s) if b else 1,lg(e-s),max(-3,min(3,(p-a[2])/12)) if a else 0,max(-3,min(3,(b[2]-p)/12)) if b else 0,max(-3,min(3,(p-lo)/12)),max(-3,min(3,(hi-p)/12)),min(len(act),8)/8,1 if (p%12) in(1,3,6,8,10) else 0,1 if (a and s-a[0]<.055) else 0]
        act.append(N[i])
    return X
def aug(N):
    tr=random.randint(-6,6); ts=math.exp(random.uniform(-.6,.6)); j=random.choice([0,.005,.012]); ped=random.random(); drop=random.choice([0,0,.03,.08])
    L=[]
    for q in N:
        if random.random()<drop: continue
        s=q[0]*ts+(random.gauss(0,j) if j else 0); d=(q[1]-q[0])*ts
        if ped<.3: d*=math.exp(random.gauss(0,.4))
        elif ped<.5: d=d+random.uniform(0,1.5)
        L.append((s,s+max(.03,d),q[2]+tr,q[3]))
        if random.random()<drop/3: L.append((s,s+max(.03,d),q[2]+tr+random.choice([12,-12,19]),q[3]))
    return order(L)
class Net(nn.Module):
    def __init__(s,h=48):
        super().__init__(); s.g=nn.GRU(11,h,2,batch_first=True,bidirectional=True,dropout=.1); s.o=nn.Linear(2*h,1)
    def forward(s,x): return s.o(s.g(x)[0])[...,0]
def prep(D): return {k:order([tuple(n) for n in v]) for k,v in D.items()}
def evalu(net,TE):
    by={}
    with torch.no_grad():
        for k,(X,y) in TE.items():
            q=(net(torch.from_numpy(X)[None])[0]>0).numpy(); by.setdefault(k.split('_')[0],[]).append((q==y).mean())
    return np.mean([np.mean(v) for v in by.values()])*100,{k:round(100*np.mean(v),1) for k,v in by.items()}
def noten(ordner,ziel):
    import mido
    out={}; why=collections.Counter()
    for f in sorted(glob.glob(ordner+'/*.mid')):
        try: M=mido.MidiFile(f)
        except Exception: why['kaputt']+=1; continue
        tempo=[(0,500000)]; tr=[]
        for t in M.tracks:
            a=0
            for m in t:
                a+=m.time
                if m.type=='set_tempo': tempo.append((a,m.tempo))
        tempo.sort()
        def sec(x):
            s=0;p=0;u=500000
            for a,b in tempo:
                if a>=x: break
                s+=(a-p)*u/M.ticks_per_beat/1e6; p=a;u=b
            return s+(x-p)*u/M.ticks_per_beat/1e6
        for t in M.tracks:
            a=0;on={};N=[]
            for m in t:
                a+=m.time
                if m.type=='note_on' and m.velocity>0: on.setdefault(m.note,[]).append(a)
                elif m.type in('note_off','note_on') and on.get(m.note):
                    s=on[m.note].pop(0)
                    if a>s: N.append((s,a,m.note))
            if len(N)>=20: tr.append(N)
        if len(tr)!=2: why[f'{len(tr)} Spuren']+=1; continue
        m=[sum(x[2] for x in N)/len(N) for N in tr]
        if abs(m[0]-m[1])<5: why['zu nah']+=1; continue
        if min(map(len,tr))<60: why['kurz']+=1; continue
        L,R=(tr[0],tr[1]) if m[0]<m[1] else (tr[1],tr[0]); seen={}
        for N,h in((L,'L'),(R,'R')):
            for s,e,p in N:
                k=(s,p)
                if k in seen: seen[k][1]=max(seen[k][1],round(sec(e),4)); continue
                seen[k]=[round(sec(s),4),round(sec(e),4),p,h,.7]
        X=sorted(seen.values(),key=lambda n:(n[0],n[2]))[:1500]
        out[os.path.basename(f)[:-4]]=X
    print(len(out),sum(map(len,out.values())),why); json.dump(out,open(ziel,'w'))

def lernen(lern,pruef,ziel,schritte):
    TR=json.load(open(lern)); TE=prep(json.load(open(pruef))); TE={k:(feat(v),np.array([n[3]=='R' for n in v])) for k,v in TE.items()}
    comp={}
    for k in TR: comp.setdefault(k.split('_')[0],[]).append(k)
    w={k:1/len(comp[k.split('_')[0]])**.6 for k in TR}; K=list(TR); W=[w[k] for k in K]
    net=Net(); opt=torch.optim.AdamW(net.parameters(),3e-3,weight_decay=1e-3); B=32;Ln=192; STEPS=schritte; sch=torch.optim.lr_scheduler.OneCycleLR(opt,4e-3,total_steps=STEPS); t=time.time(); pool=[]
    for st in range(STEPS):
        xs=[];ys=[]
        for _ in range(B):
            N=TR[random.choices(K,W)[0]]; a=random.randint(0,max(0,len(N)-Ln-40)); Q=aug(N[a:a+Ln+40])[:Ln]
            X=feat(Q); y=np.array([n[3]=='R' for n in Q],np.float32); m=Ln-len(Q); xs.append(np.pad(X,((0,m),(0,0)))); ys.append(np.pad(y,(0,m),constant_values=-1))
        x=torch.from_numpy(np.stack(xs));y=torch.from_numpy(np.stack(ys)); o=net(x); l=nn.functional.binary_cross_entropy_with_logits(o,y.clamp(min=0),reduction='none'); l=(l*(y>=0)).sum()/(y>=0).sum()
        opt.zero_grad();l.backward();nn.utils.clip_grad_norm_(net.parameters(),1);opt.step();sch.step()
        if st%200==199 or st==STEPS-1: net.eval(); print(st+1,round(l.item(),4),round(evalu(net,TE)[0],2),round(time.time()-t),'s',flush=True); net.train(); torch.save(net.state_dict(),ziel)
    net.eval(); print(evalu(net,TE))
def export(pt,js):
    import base64,re
    T=[];q=[]
    for k,v in torch.load(pt).items():
        a=v.numpy(); a=a.reshape(a.shape[0],-1) if a.ndim>1 else a.reshape(1,-1); s=float(np.abs(a).max())/127 or 1
        T.append([k,a.shape[0],a.shape[1],float('%.7g'%s)]); q.append(np.round(a/s).astype(np.int8).tobytes())
    t=open(js).read(); t=re.sub(r'  var TAB = .*;\n',lambda m:'  var TAB = '+json.dumps(T)+';\n',t); t=re.sub(r"  var B64 = .*;\n",lambda m:"  var B64 = '"+base64.b64encode(b''.join(q)).decode()+"';\n",t)
    open(js,'w').write(t)
if __name__=='__main__':
    a=sys.argv
    if a[1]=='noten': noten(a[2],a[3])
    elif a[1]=='lernen': lernen(a[2],a[3],a[4],int(a[5]) if len(a)>5 else 3000)
    elif a[1]=='export': export(a[2],a[3])
