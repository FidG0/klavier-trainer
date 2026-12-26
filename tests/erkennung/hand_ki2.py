# Hand-KI weiterlernen (Runde 3, 26.12.2026): startet beim Netz aus ktlr.js (gleich groß oder breiter, die alte Rechnung bleibt beim Start
# genau erhalten), lernt mit mehr Stücken und mit erzeugten Fällen für die Schwächen (Mittellage, Hände über Kreuz, eine Hand allein,
# Melodie links). Die Lernrate fällt nach der Uhr, damit der Lauf zur gesetzten Zeit fertig ist. Zwischenstände alle 100 Schritte.
#   python3 hand_ki2.py lernen <lernen.json> <pruefen.json> <ziel.pt> <Einheiten 48|64> <Minuten> <ktlr.js zum Starten> [Liste auszulassender Stücke.txt]
#   python3 hand_ki2.py pruefen <netz.pt | ktlr.js> <pruefen.json>      falsche Hand je Komponist und nach Fall (mitte, kreuz, allein, tausch)
#   python3 hand_ki2.py export <netz.pt> <ktlr.js>                      wie hand_ki.py export. Achtung: ktlr.js rechnet fest mit U = 48, ein breiteres Netz braucht dort U aus den Gewichten (TAB[1][2])
# Lernstoff: Mutopia, nur „Public Domain“, siehe hand_ki_stuecke.txt und LIZENZ-HandKI.txt. Prüfstücke: Komponisten, die im Lernstoff fehlen.
import json,random,sys,time,math,os,re,base64
import numpy as np,torch,torch.nn as nn
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import hand_ki as H
torch.set_num_threads(int(os.environ.get('KT_KERNE','1')))
def alt_laden(js):
    t=open(js).read(); TAB=json.loads(re.search(r'  var TAB = (.*);\n',t).group(1)); q=np.frombuffer(base64.b64decode(re.search(r"  var B64 = '(.*)';\n",t).group(1)),np.int8); o=0; sd={}
    for k,r,c,s in TAB:
        a=q[o:o+r*c].astype(np.float32)*s; o+=r*c; sd[k]=torch.from_numpy(a.reshape(r,c) if not k.startswith('g.bias') and k!='o.bias' else a.reshape(-1))
    return sd
def netz(sd,h):
    """Netz mit h Einheiten, das genau wie sd rechnet (neue Einheiten hängen anfangs nirgends dran)"""
    ho=sd['g.weight_hh_l0'].shape[1]; net=H.Net(h)
    if h==ho: net.load_state_dict(sd); return net
    new=net.state_dict(); zl=lambda n:[g*h+i for g in range(3) for i in range(ho)]; R=torch.tensor(zl(0))
    for k,v in sd.items():
        w=new[k]
        if k=='o.weight': w[:]=0; w[0,:ho]=v[0,:ho]; w[0,h:h+ho]=v[0,ho:]
        elif k=='o.bias': w[:]=v
        elif 'bias' in k: w[R]=v
        elif 'weight_hh' in k: x=w[R]; x[:]=0; x[:,:ho]=v; w[R]=x
        elif 'weight_ih_l0' in k: w[R]=v
        else: x=w[R]; x[:]=0; x[:,:ho]=v[:,:ho]; x[:,h:h+ho]=v[:,ho:]; w[R]=x
    net.load_state_dict(new); return net
def sauber(L):
    """gleiche Taste nie zweimal gleichzeitig (das kann ein Klavier nicht)"""
    L=sorted(L,key=lambda n:(n[2],n[0])); out=[]
    for n in L:
        if out and out[-1][2]==n[2] and n[0]<out[-1][1]-.01: continue
        out.append(n)
    return sorted(out,key=lambda n:(n[0],n[2]))
def mittel(N):
    l=[n[2] for n in N if n[3]=='L']; r=[n[2] for n in N if n[3]=='R']
    return (sum(l)/len(l) if l else None, sum(r)/len(r) if r else None)
def mitte(N,rnd=random):
    ml,mr=mittel(N)
    if ml is None or mr is None: return N
    d=(mr-ml)-rnd.uniform(1,9)
    if d<=0: return N
    a=rnd.choice([0,.5,.5,1]); dl=round(d*a); dr=round(d-dl)
    return sauber([(n[0],n[1],n[2]+dl if n[3]=='L' else n[2]-dr,n[3]) for n in N])
def kreuz(N,rnd=random):
    ml,mr=mittel(N)
    if ml is None or mr is None or not N: return N
    t0=rnd.uniform(N[0][0],N[-1][0]); t1=t0+rnd.uniform(1.5,6); wer=rnd.choice('LR'); k=12*math.ceil((mr-ml+rnd.uniform(3,9))/12)
    return sauber([(n[0],n[1],min(105,max(24,n[2]+(k if wer=='L' else -k))) if n[3]==wer and t0<=n[0]<t1 else n[2],n[3]) for n in N])
def allein(N,rnd=random):
    if not N: return N
    weg=rnd.choice('LR'); t0,t1=N[0][0],N[-1][0]
    if rnd.random()<.5: a=rnd.uniform(t0,t1); t0,t1=a,a+(t1-t0)*rnd.uniform(.3,.6)
    L=[n for n in N if not(n[3]==weg and t0<=n[0]<=t1)]
    return L if len(L)>=20 else N
def tausch(N,rnd=random):
    """Melodie links: die Stimmen tauschen die Lage, unten bleibt links"""
    ml,mr=mittel(N)
    if ml is None or mr is None: return N
    g=(mr-ml)+rnd.uniform(8,20); d1=round(g/2+rnd.uniform(-4,4)); d2=round(g-d1); L=[(n[0],n[1],n[2]-d1,'L') if n[3]=='R' else (n[0],n[1],n[2]+d2,'R') for n in N]
    lo=min(n[2] for n in L); hi=max(n[2] for n in L); v=12*math.ceil((24-lo)/12) if lo<24 else -12*math.ceil((hi-105)/12) if hi>105 else 0
    return sauber([(n[0],n[1],n[2]+v,n[3]) for n in L])
FALL={'mitte':mitte,'kreuz':kreuz,'allein':allein,'tausch':tausch}
def aug2(N):
    r=random.random(); N=[tuple(n[:4]) for n in N]
    if r<.14: N=mitte(N)
    elif r<.21: N=kreuz(N)
    elif r<.33: N=allein(N)
    elif r<.41: N=tausch(N)
    return H.aug(N)
def messen(net,P):
    """falsche Hand in Prozent: gewöhnlich (Mittel über Komponisten wie hand_ki.py) und je erzeugtem Fall (fester Keim)"""
    out={}; net.eval()
    def lauf(D):
        by={}
        with torch.no_grad():
            for k,v in D.items():
                if len(v)<10: continue
                X=H.feat(v); y=np.array([n[3]=='R' for n in v]); q=(net(torch.from_numpy(X)[None])[0]>0).numpy(); by.setdefault(k.split('_')[0],[]).append((q!=y).mean())
        return round(float(np.mean([np.mean(v) for v in by.values()])*100),2)
    out['normal']=lauf({k:H.order([tuple(n[:4]) for n in v]) for k,v in P.items()})
    for name,f in FALL.items():
        rnd=random.Random(7); out[name]=lauf({k:H.order(f([tuple(n[:4]) for n in sorted(v,key=lambda n:(n[0],n[2]))],rnd)) for k,v in P.items()})
    net.train(); return out
def lernen(lern,pruef,ziel,h,minuten,js,aus=None):
    TR=json.load(open(lern)); P=json.load(open(pruef))
    if aus:
        weg=set(open(aus).read().split()); TR={k:v for k,v in TR.items() if k not in weg}
    print(len(TR),'Lernstücke',len(P),'Prüfstücke',flush=True)
    comp={}
    for k in TR: comp.setdefault(k.split('_')[0],[]).append(k)
    w={k:1/len(comp[k.split('_')[0]])**.6 for k in TR}; K=list(TR); W=[w[k] for k in K]
    sd=alt_laden(js); alt=netz(sd,sd['g.weight_hh_l0'].shape[1]); print('altes Netz',messen(alt,P),flush=True)
    net=netz(sd,h); print('Start (muss gleich sein)',messen(net,P),flush=True)
    T=minuten*60; LR=float(os.environ.get('KT_LR','8e-4')); opt=torch.optim.AdamW(net.parameters(),LR,weight_decay=1e-3); B=32;Ln=192; t=time.time(); st=0
    while time.time()-t<T:
        f=(time.time()-t)/T; lr=LR*min(1,(st+1)/40)*(.02+.98*.5*(1+math.cos(math.pi*f)))
        for g in opt.param_groups: g['lr']=lr
        xs=[];ys=[]
        for _ in range(B):
            N=TR[random.choices(K,W)[0]]; a=random.randint(0,max(0,len(N)-Ln-40)); Q=aug2(N[a:a+Ln+40])[:Ln]
            X=H.feat(Q); y=np.array([n[3]=='R' for n in Q],np.float32); m=Ln-len(Q); xs.append(np.pad(X,((0,m),(0,0)))); ys.append(np.pad(y,(0,m),constant_values=-1))
        x=torch.from_numpy(np.stack(xs));y=torch.from_numpy(np.stack(ys)); o=net(x); l=nn.functional.binary_cross_entropy_with_logits(o,y.clamp(min=0),reduction='none'); l=(l*(y>=0)).sum()/(y>=0).sum()
        opt.zero_grad();l.backward();nn.utils.clip_grad_norm_(net.parameters(),1);opt.step(); st+=1
        if st%100==0: torch.save(net.state_dict(),ziel); print(st,round(l.item(),4),'lr %.1e'%lr,messen(net,P),round(time.time()-t),'s',flush=True)
    torch.save(net.state_dict(),ziel); print('ENDE',st,messen(net,P),flush=True)
def pruefen(was,pruef):
    sd=alt_laden(was) if was.endswith('.js') else torch.load(was); print(messen(netz(sd,sd['g.weight_hh_l0'].shape[1]),json.load(open(pruef))))
if __name__=='__main__':
    a=sys.argv
    if a[1]=='lernen': lernen(a[2],a[3],a[4],int(a[5]),float(a[6]),a[7],a[8] if len(a)>8 else None)
    elif a[1]=='pruefen': pruefen(a[2],a[3])
    elif a[1]=='export': H.export(a[2],a[3])
