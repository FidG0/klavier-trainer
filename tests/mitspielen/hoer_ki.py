"""Hör-KI fürs Mikrofon (kthoer.js) lernen, 24.12.2026. Alles aus frei nutzbaren Klavieraufnahmen selbst gemischt.

Klaviere (Quellen und Lizenzen in LIZENZ-HoerKI.txt), Ordner <quellen>:
  iowa/  Piano.<pp|mf|ff>.<Ton>.aiff von theremin.music.uiowa.edu     akai/  „FF C4.ogg“ … (Splendid Grand Piano)
  kw/    samples/*.wav aus UprightPianoKW-SFZ (freepats.zenvoid.org). Dieses Klavier lernt das Netz NIE, es ist die Prüfung.
         Achtung: danach wurde zwischen mehreren Fassungen gewählt, und die Teststimme ähnelt der Lernstimme. Die Zahlen sind darum eher etwas zu gut.
Ablauf (torch und numpy nötig, <arbeit> braucht rund 2 GB):
  python3 hoer_ki.py proben <quellen> <arbeit>                     Proben gleich zuschneiden: <arbeit>/bank/<klavier>/<midi>_<stärke>.f32
  python3 hoer_ki.py szenen <arbeit> pruef kw 8000 4 900           Prüfszenen am fremden Klavier
  python3 hoer_ki.py szenen <arbeit> lern1 app,akai,iowa 480000 60 1000    Lernszenen (lern2 mit 2000), je rund 4 Minuten
  python3 hoer_ki.py szenen <arbeit> lern3 app,keyboard,keyboard,iowa,keyboard,akai 480000 60 5000    erfundene Keyboard- und E-Piano-Klänge
  python3 hoer_ki.py lernen <arbeit> netz.pt 7 lern1,lern2,lern3   mit einem fertigen Netz als weiterem Wert lernt es dort weiter
  python3 hoer_ki.py einbauen <arbeit>/netz.pt                     ersetzt die Zeile KT_HOER in kthoer.js
Danach prüfen: KT_KLAVIER=<arbeit>/bank/kw node tests/mitspielen/mitspielen.js   und warten.js
"""
import sys, os, re, json, time, base64, subprocess, urllib.parse
import multiprocessing as mp, concurrent.futures as cf
import numpy as np
APP = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
SR = 48000

H={n:i for i,n in enumerate(['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'])}; H.update({'Db':1,'Eb':3,'Gb':6,'Ab':8,'Bb':10})
def lade_ton(p,sec):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-t',str(sec),'-f','f32le','-'],check=True,capture_output=True).stdout,np.float32)
    return x
def trim(x):
    y=np.abs(x); 
    # Einsatz: Huellkurve in 2 ms
    n=len(y)//96; e=y[:n*96].reshape(n,96).max(1); i=int(np.argmax(e>0.12*e.max())); a=max(0,i*96-240)
    z=x[a:a+int(4.5*SR)].copy(); z[:96]*=np.linspace(0,1,96); return z
def proben(quellen,arbeit):
    J=[]
    D=APP+'/piano/'
    for f in os.listdir(D):
        m=re.match(r'([A-G])(s?)(\d)\.mp3',f)
        if m: J.append(('app',12*(int(m[3])+1)+H[m[1]]+(1 if m[2] else 0),1,D+f))
    D=quellen+'/akai/'
    for f in os.listdir(D):
        v,n=urllib.parse.unquote(f)[:-4].split(' '); m=re.match(r'(.*?)(-?\d)$',n); J.append(('akai',12*(int(m[2])+2)+H[m[1]],{'PP':0,'MF':1,'FF':2}[v],D+f))
    D=quellen+'/iowa/'
    for f in os.listdir(D):
        m=re.match(r'Piano\.(\w+)\.([A-G]b?)(\d)\.aiff',f); J.append(('iowa',12*(int(m[3])+1)+H[m[2]],{'pp':0,'mf':1,'ff':2}[m[1]],D+f))
    D=quellen+'/kw/samples/'
    for f in os.listdir(D):
        m=re.match(r'([A-G]#?)(\d)v([LH])',f)
        if m: J.append(('kw',12*(int(m[2])+1)+H[m[1]],{'L':0,'H':2}[m[3]],D+f))
    def eins(j):
        try: x=trim(lade_ton(j[3],12))
        except Exception as e: print(j,e); return
        if len(x)<9600: print('kurz',j,len(x)); return
        return j[:3],x
    B={}
    with cf.ThreadPoolExecutor(6) as ex:
        for r in ex.map(eins,J):
            if r: B.setdefault(r[0][0],{})[r[0][1:]]=r[1]
    for k,d in B.items():
        os.makedirs(arbeit+'/bank/'+k,exist_ok=True)
        for (p,v),x in d.items():
            f=440*2**((p-69)/12); X=np.abs(np.fft.rfft(x[4800:4800+48000]*np.hanning(len(x[4800:4800+48000])),1<<18)); b=48000/(1<<18)
            # Stimmprobe
            best=max(range(1,4),key=lambda h:X[int(f*h*0.94/b):int(f*h*1.06/b)].max()); lo=int(f*best*0.94/b); q=(lo+X[lo:int(f*best*1.06/b)].argmax())*b
            c=1200*np.log2(q/(f*best))
            if abs(c)>45: print(k,p,v,'cent',round(c))
            x.tofile(f'{arbeit}/bank/{k}/{p}_{v}.f32')
        print(k,len(d),sorted({v for _,v in d}),min(p for p,_ in d),max(p for p,_ in d),'rms',[round(float(np.median([np.abs(x).max() for (p,vv),x in d.items() if vv==v])),3) for v in range(3) if any(vv==v for _,vv in d)])


N=4096; Z=8192; A0=int(.115*SR); LEN=A0+int(.125*SR)   # Szene von -115 bis +125 ms um den Anschlag
G0=-5; G1=151; NG=(G1-G0)*3+1; DAUER=2.6
def keyboard(r):
    """Erfundener Tastenklang (Keyboard, E-Piano, Digitalpiano): ohne diese Klänge hörte das Netz bei E-Pianos nur jeden zweiten Ton"""
    t=np.arange(int((DAUER+.2)*SR))/SR; d={}; fm=r.random()<.4; steil=r.uniform(3,20); wacht=r.uniform(.0,1); bunt=r.normal(0,5,24); B=10**r.uniform(-5,-3.2); tau=r.uniform(.5,5); an=r.uniform(.0005,.012); idx=r.uniform(.3,3); ti=r.uniform(.1,2); glock=r.uniform(0,.5)*(r.random()<.6); gh=int(r.choice([3,4,7,11,14])); ger=int(r.choice([1,1,2])); schweb=r.uniform(0,.5)*(r.random()<.4)
    for p in range(21,109,3):
        f=440*2**((p-69)/12); ab=np.exp(-t/(tau*2**(-(p-60)/24)))
        if fm: x=np.sin(2*np.pi*f*t+idx*2**(-(p-60)/30)*np.exp(-t/ti)*np.sin(2*np.pi*f*ger*t))*ab+(glock*np.exp(-t/.06)*np.sin(2*np.pi*gh*f*t) if gh*f<20000 else 0)
        else:
            x=0
            for h in range(1,21):
                g=f*h*np.sqrt(1+B*h*h)
                if g>18000: break
                x=x+10**(-(steil*np.log2(h)+(wacht*12 if h%2==0 else 0)+(bunt[h] if h>1 else 0))/20)*np.sin(2*np.pi*g*t+h)*ab**(1+.25*(h-1)*wacht)
        if schweb: x=x*(1+schweb*np.sin(2*np.pi*5*t))
        d[p]=(x*np.minimum(1,t/an)).astype(np.float32)
    return {1:d}
def bank(ordner,seed,hall):
    r=np.random.default_rng(seed); P={}
    if ordner.endswith('/keyboard'): P=keyboard(r)
    else:
        for f in os.listdir(ordner):
            m=re.match(r'(\d+)_(\d)\.f32',f); P.setdefault(int(m[2]),{})[int(m[1])]=np.fromfile(ordner+'/'+f,np.float32)
    IR=None
    if hall:
        n=int(SR*r.uniform(.15,.6)); t=np.arange(n)/SR; IR=r.standard_normal(n)*np.exp(-t/r.uniform(.04,.16))*(1-np.exp(-t/.004)); IR*=r.uniform(.25,.8)/np.sqrt((IR**2).sum()); IR[0]+=1
    out={}
    L=int(DAUER*SR); nf=1<<18
    if hall: FI=np.fft.rfft(IR,nf)
    for v,d in P.items():
        g=np.median([np.abs(x).max() for x in d.values()]); K=np.array(sorted(d)); T=np.zeros((88,L),np.int16)
        for p in range(21,109):
            b=int(K[np.argmin(abs(K-p))]); x=d[b]/g; q=2**((p-b)/12); pos=np.arange(min(L,int((len(x)-2)/q)))*q; i=pos.astype(int); y=x[i]*(1-(pos-i))+x[i+1]*(pos-i)
            if hall: y=np.fft.irfft(np.fft.rfft(y,nf)*FI,nf)[:L]
            T[p-21,:len(y)]=np.clip(y*6000,-32000,32000)
        out[v]=T
    return out
def gitter(cent):
    f=440*2**((np.arange(NG)/3+G0-69+cent/100)/12); w=SR/Z; lo=f*2**(-1/72)/w; hi=f*2**(1/72)/w; ok=hi<10000/w
    return f/w,np.ceil(lo).astype(int),np.floor(hi).astype(int),ok
GIT=[(c,)+gitter(c) for c in (-35,-22,-12,-5,0,0,5,12,22)]
W=0.5-0.5*np.cos(2*np.pi*np.arange(N)/(N-1))
def spek(x,g):
    x=x-x.mean(1,keepdims=True); X=np.abs(np.fft.rfft(x*W,Z)).astype(np.float32)/N*4
    c,f,b0,b1,ok=g; i=np.minimum(f.astype(int),Z//2-1); z=(f-i).astype(np.float32); Y=X[:,i]*(1-z)+X[:,i+1]*z
    # breite Felder: Spitze im Feld statt Zwischenwert
    for j in np.nonzero(ok&(b1>=b0))[0]: Y[:,j]=np.maximum(Y[:,j],X[:,b0[j]:b1[j]+1].max(1))
    Y[:,~ok]=0; return 20*np.log10(Y+1e-7)
def griff(r):
    k=r.random(); S=[]
    if k<.28: S=[int(r.integers(55,92))]
    elif k<.36: S=[int(r.integers(28,60))]
    elif k<.46: a=int(r.integers(28,84)); S=[a,a+12]
    else:
        w=int(r.integers(0,12)); art=[[0,4,7],[0,3,7],[0,4,7,10],[0,3,7,10],[0,5,7],[0,4,7,11],[0,3,6]][r.integers(0,7)]; ton=sorted({w+x+12*o for x in art for o in range(1,8)})
        if r.random()<.75:
            c=int(r.integers(33,60)); T=[t for t in ton if abs(t-c)<=8]; S+=[int(x) for x in r.choice(T,min(len(T),int(r.integers(1,4))),replace=False)]
        if r.random()<.85 or not S:
            c=int(r.integers(58,88)); T=[t for t in ton if abs(t-c)<=7]; S+=[int(x) for x in r.choice(T,min(len(T),int(r.integers(1,5))),replace=False)]
        if r.random()<.25: S.append(int(np.clip(S[0]+r.integers(-12,30),24,105)))
    return sorted({min(108,max(21,s)) for s in S})
def szene(r,B):
    """B: Klangfarben. Rückgabe Szene, Fragen (Ton, neu angeschlagen?)"""
    T=B[r.integers(len(B))]; V=sorted(T); x=np.zeros(LEN,np.float32)
    grund=r.random()   # Art der Szene
    noten=[]; t=0.; n=int(r.integers(0,7)); schritt=r.choice([.07,.09,.1,.11,.125,.16,.2,.25,.3,.4,.5,.8])*r.uniform(.9,1.1); ped=r.random()<.35; S=griff(r); pro=[]
    for i in range(n):
        t-=schritt*(1 if r.random()<.8 else r.integers(2,4))
        if t<-DAUER+.13: break
        k=r.random(); C=griff(r)
        if k<.2: C=list(S)
        elif k<.4: C=[int(np.clip(s+r.integers(-2,3),21,108)) for s in S]
        elif k<.5: C=[int(np.clip(s+r.choice([-12,12,7,-7,-5,5]),21,108)) for s in S[:2]]
        if r.random()<.5: C=[C[r.integers(len(C))]]
        pro.append((t,sorted(set(C))))
    ruhe=grund<.24   # Fehlalarm: gar kein Ton angeschlagen
    akt=[] if ruhe else [(0.,S)]
    if r.random()<.1: akt.append((r.uniform(.05,.1),griff(r)[:2]))
    los=ruhe and r.random()<.45; tau=r.uniform(.04,.12); laut=r.uniform(-6,6); hand=r.uniform(-10,4)
    alles=[(t,p) for t,C in pro+akt for p in C]; lab={}
    for t,p in alles:
        dt=t+(r.normal(0,.008) if t==0 and len(S)>1 else 0); hart=r.integers(len(V)) if r.random()<.3 else min(len(V)-1,int((laut+6)/12.01*len(V)))
        g=10**((laut+r.uniform(-5,4)+(hand if p<60 else 0))/20)/6000
        folge=[u for u,q in alles if q==p and u>t]; ende=min(folge)-.01 if folge else 9
        if not ped: ende=min(ende,t+max(.1,schritt*r.choice([.6,1,1,2,4,8])))
        if los and t>-1.2 and t<-.13 and r.random()<.7: ende=r.normal(0,.02)
        a=-A0-int(dt*SR); i0=max(0,-a); s0=a+i0; q=T[V[hart]][p-21]; m=min(LEN-i0,len(q)-s0)
        if m<=0: continue
        y=q[s0:s0+m].astype(np.float32)*g; e=int((ende-dt)*SR)-s0
        if e<m: k=np.arange(m)-e; y*=np.exp(-np.maximum(k,0)/(tau*SR),dtype=np.float32)
        x[i0:i0+m]+=y
    # Störungen
    k=r.random(); tt=np.arange(LEN)/SR
    if ruhe and k<.45 or k<.05:   # Klopfen
        u=np.maximum(tt-A0/SR-r.normal(0,.005),0); on=u>0; c=np.fft.irfft(np.fft.rfft(r.standard_normal(LEN))/(1+(np.fft.rfftfreq(LEN,1/SR)/r.uniform(300,2500))**2),LEN)
        x+=(on*np.exp(-u/r.uniform(.008,.05))*(c/c.std()*r.uniform(.05,1)+r.uniform(0,.6)*np.sin(2*np.pi*r.uniform(70,350)*u))*r.uniform(.05,.8)).astype(np.float32)
    elif ruhe and k<.7 or k<.09:   # Stimme
        f0=r.uniform(90,300); f=f0*(1+r.uniform(-1.5,1.5)*(tt-A0/SR)); ph=2*np.pi*np.cumsum(f)/SR; an=1/(1+np.exp(-(tt-A0/SR-r.uniform(-.1,.02))/.008)); F1,F2=r.uniform(300,850),r.uniform(900,2400); y=0
        for h in range(1,24): y=y+(1/(1+((h*f0-F1)/90)**2)+.5/(1+((h*f0-F2)/140)**2)+.03)/np.sqrt(h)*np.sin(h*ph+r.uniform(0,6))
        x+=(y*an*r.uniform(.05,.5)).astype(np.float32)
    ns=10**(r.uniform(-75,-32)/20); w=r.standard_normal(LEN); F=np.fft.rfftfreq(LEN,1/SR); w=np.fft.irfft(np.fft.rfft(w)/(1+F/r.uniform(100,20000))**r.uniform(0,1),LEN); x+=(w/w.std()*ns).astype(np.float32)
    # Fragen
    neu=set() if ruhe else set(S); weg=({p for t,C in akt if t>0 for p in C}|{p for t,C in pro if t>-.12 for p in C})-neu; Q={}
    for p in neu: Q[p]=1
    for p in (S if not ruhe else griff(r)):
        for d in (-1,1,-12,12): Q.setdefault(p+d,0)
        for d in (r.choice([7,-7,19,-19,24,-24,5,-5,4,-4,3,-3,2,-2,28,-28,16],4,replace=False)): Q.setdefault(p+int(d),0)
        if ruhe: Q.setdefault(p,0)
    for t,C in pro[:3]:
        for p in C: Q.setdefault(p,0); 
    Q=[(p,l) for p,l in Q.items() if 21<=p<=108 and p not in weg]
    ne=[q for q in Q if not q[1]]; r.shuffle(ne); return x,[q for q in Q if q[1]]+[tuple(q) for q in ne[:10]]
def lauf(a):
    namen,seed,n,arbeit=a; r=np.random.default_rng(seed); B=[bank(arbeit+'/bank/'+k,seed*31+i,h) for i,(k,h) in enumerate(namen)]
    GA=np.zeros((n,NG),np.uint8); GB=np.zeros((n,NG),np.uint8); QS=[]; BL=64
    for b in range(0,n,BL):
        m=min(BL,n-b); X=[]; off=[]
        for i in range(m):
            x,q=szene(r,B); X.append(x); QS+= [(b+i,p,l) for p,l in q]
        X=np.stack(X); g=GIT[r.integers(len(GIT))]; j=np.clip(r.normal(.001,.007,m),-.02,.018)*SR; j=j.astype(int)
        eB=A0+j-int(.012*SR); aA=A0+j+int(.02*SR)
        A=spek(np.stack([X[i,aA[i]:aA[i]+N] for i in range(m)]),g); Bq=spek(np.stack([X[i,max(0,eB[i]-N):max(0,eB[i]-N)+N] for i in range(m)]),g)
        eq=np.zeros((m,NG)); k=np.linspace(0,1,NG)
        eq+=r.uniform(-14,6,(m,1))*k; hp=(r.random((m,1))<.6)*r.uniform(60,350,(m,1)); fr=440*2**((np.arange(NG)/3+G0-69)/12); eq+=-10*np.log10(1+(hp/fr)**2)*r.uniform(.8,2,(m,1)); 
        for _ in range(4): c=r.random((m,1)); eq+=r.uniform(-7,7,(m,1))*np.exp(-((k-c)/r.uniform(.02,.12,(m,1)))**2)
        A+=eq; Bq+=eq; mx=A.max(1,keepdims=True)
        GA[b:b+m]=np.clip((A-mx+70)*3.5,0,255); GB[b:b+m]=np.clip((Bq-mx+70)*3.5,0,255)
    return GA,GB,np.array(QS,np.int32)
def szenen(arbeit,name,pianos,n,teile,seed):
    pianos=pianos.split(','); n,teile,seed=int(n),int(teile),int(seed); t=time.time()
    J=[([(pianos[(i+q)%len(pianos)],q!=1) for q in range(min(3,len(pianos)+1))],seed+i,n//teile,arbeit) for i in range(teile)]
    with mp.Pool(4) as po: R=po.map(lauf,J,chunksize=1)
    o=0; Q=[]
    for a,b,q in R: q=q.copy(); q[:,0]+=o; o+=len(a); Q.append(q)
    np.savez(f'{arbeit}/{name}.npz',A=np.concatenate([r[0] for r in R]),B=np.concatenate([r[1] for r in R]),Q=np.concatenate(Q)); print(o,sum(map(len,Q)),np.concatenate(Q)[:,2].mean(),round(time.time()-t),'s')


import torch, torch.nn as nn  # noqa: E402
U,D=26*3,43*3; X=U+D+1
def lade(fs):
    A=[];B=[];Q=[];o=0
    for f in fs:
        z=np.load(f); A.append(z['A']);B.append(z['B']);q=z['Q'].copy();q[:,0]+=o;Q.append(q);o+=len(z['A'])
    pad=lambda M:np.pad(np.concatenate(M),((0,0),(78,140)))
    return torch.from_numpy(pad(A)),torch.from_numpy(pad(B)),torch.from_numpy(np.concatenate(Q)).long()
def holen(A,B,q):
    # Mitte des Tons p im Gitter: (p+5)*3
    c=(q[:,1]+5)*3+78; i=c[:,None]+torch.arange(-U,D+1)[None]; a=A[q[:,0,None],i].float()/255; b=B[q[:,0,None],i].float()/255
    return torch.cat([a,b,((q[:,1:2]-64)/24).float()],1)
class Netz(nn.Module):
    def __init__(s,h1=160,h2=64):
        super().__init__(); s.a=nn.Linear(2*X+1,h1); s.b=nn.Linear(h1,h2); s.c=nn.Linear(h2,1); s.d=nn.Dropout(.1)
    def forward(s,x): return s.c(torch.relu(s.b(s.d(torch.relu(s.a(x))))))[:,0]
def guete(m,V):
    m.eval(); A,B,Q=V; P=[]
    with torch.no_grad():
        for i in range(0,len(Q),20000): P.append(m(holen(A,B,Q[i:i+20000])))
    p=torch.cat(P).numpy(); y=Q[:,2].numpy()>0; m.train(); s=np.sort(p[y]); aus=[]
    for ver in (.005,.01,.02,.04): th=s[int(len(s)*ver)]; aus.append(f'{100*(p[~y]>th).mean():.2f}')
    return 'falsch angenommen bei 0.5/1/2/4 % ueberhoert: '+' '.join(aus)
def lernen(arbeit,ziel,ep,namen,start=None):
    torch.manual_seed(1); ep=int(ep); T=lade([f'{arbeit}/{x}.npz' for x in namen.split(',')]); V=lade([arbeit+'/pruef.npz']); m=Netz()
    if start: m.load_state_dict(torch.load(f'{arbeit}/{start}'))
    BS=1024; n=len(T[2]); S=ep*n//BS; h=2.5e-3 if start else 4e-3; o=torch.optim.AdamW(m.parameters(),2e-3,weight_decay=1e-3); sch=torch.optim.lr_scheduler.OneCycleLR(o,h,total_steps=S+1); t=time.time(); k=0; L=0
    for e in range(ep):
        pe=torch.randperm(n)
        for i in range(0,n-BS,BS):
            q=T[2][pe[i:i+BS]]; x=holen(T[0],T[1],q); y=q[:,2].float(); p=m(x); l=nn.functional.binary_cross_entropy_with_logits(p,y*.99+.005); o.zero_grad(); l.backward(); o.step(); sch.step(); L+=l.item(); k+=1
        print(e,round(L/k,4),guete(m,V),round(time.time()-t),'s',flush=True); L=k=0
        torch.save(m.state_dict(),f'{arbeit}/{ziel}')


def einbauen(datei):
    sd=torch.load(datei); T=[];by=b''
    for n in ['a.weight','a.bias','b.weight','b.bias','c.weight','c.bias']:
        w=sd[n].numpy().astype(np.float32)
        if n.endswith('weight'):
            # je Zeile eigener Faktor, 8 Bit
            s=np.abs(w).max(1)/127; q=np.round(w/s[:,None]).astype(np.int8); T.append([n,w.shape,[float('%.5g'%x) for x in s]]); by+=q.tobytes()
        else: T.append([n,w.shape,[float('%.5g'%x) for x in w]])
    z='root.KT_HOER={T:'+json.dumps(T,separators=(',',':')).replace('"a.','"a').replace('"b.','"b').replace('"c.','"c')+',B:"'+base64.b64encode(by).decode()+'"};'
    p=APP+'/kthoer.js'; s=open(p).read(); s=re.sub(r'(?m)^root\.KT_HOER=.*$',lambda _:z,s); open(p,'w').write(s); print(len(by),'Gewichte')


if __name__ == '__main__':
    {'proben': proben, 'szenen': szenen, 'lernen': lernen, 'einbauen': einbauen}[sys.argv[1]](*sys.argv[2:])
