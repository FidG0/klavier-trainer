"""Sortier-Netz für den Import lernen (extractSort in ktnotes.js), 24.12.2026.
Die Klavier-KI nennt Kandidaten, dieses kleine Netz entscheidet, welche echt sind. Klaviere: siehe tests/mitspielen/hoer_ki.py (proben) und LIZENZ-HoerKI.txt.

1. Lernstücke:   python3 sortier_ki.py stuecke <ordner> <bank/klavier oder - für die App-Töne> <keim>     (mehrere Ordner, je Klavier und Keim einer)
2. Rohdaten:     node ki_roh.js <port> <roh> <ordner>/*__x.m4a
3. Kandidaten:   node sortier_kandidaten.js <roh> <ordner> <aus.json>
4. Lernen:       python3 sortier_ki.py lernen <lern1.json,lern2.json,...> <pruef1.json,...>      schreibt die Zeile SORT in ktnotes.js
Zum Prüfen ein Klavier nehmen, das nicht in den Lernstücken vorkommt (UprightPianoKW), und wenn möglich eine echte Aufnahme.
"""
import sys, json, os, re, subprocess
import numpy as np
HIER = os.path.dirname(os.path.abspath(__file__)); APP = os.path.abspath(os.path.join(HIER, '..', '..'))
sys.path.insert(0, HIER)
import testset as T  # noqa: E402


# frei erfundenes, romantisches Stück: Begleitung mit oder ohne Pedal, Melodie bis ganz oben, Oktaven, Vorschläge, menschlich ungenau
def frei(r):
    out=[]; t=1.; b=r.uniform(.22,.55); lage=int(r.choice([0,0,7,12,12,19])); tief=int(r.choice([0,0,-12,5])); ped=r.random()<.6; dop=r.random()<.4; muster=r.integers(0,4); mel=int(r.integers(0,14)); moll=r.random()<.5
    leiter=[0,2,3,5,7,8,10] if moll else [0,2,4,5,7,9,11]; g=int(r.integers(-5,6)); st=lambda s:g+leiter[s%7]+12*(s//7)
    while t<28:
        h=int(r.choice([0,3,4,5,1,2,5,0])); ende=t+4*b
        bass=[48+tief+st(h),48+tief+st(h+2),48+tief+st(h+4),48+tief+st(h+7)]
        ord={0:[0,2,3,2,1,2,3,2],1:[0,1,2,3],2:[0,2,1,2]*2,3:None}[int(muster)]
        if ord is None:
            for q in range(4):
                a=t+q*b+r.normal(0,.006)
                for p in (bass[:1] if q==0 else bass[1:]): out.append([a+r.uniform(0,.012),(ende if ped else a+b*.9),p,'L',float(r.uniform(.3,.6))])
        else:
            for q,i in enumerate(ord): a=t+q*4*b/len(ord)+r.normal(0,.006); out.append([a,(ende if ped else a+4*b/len(ord)*.95),bass[i],'L',float(r.uniform(.3,.6))])
        q=0.
        while q<4:
            d=float(r.choice([.25,.5,.5,1,1,2])); mel=int(np.clip(mel+r.integers(-3,4),-2,17)); a=t+q*b+r.normal(0,.008); p=60+lage+st(mel); v=float(r.uniform(.5,.95)); e=(ende if ped and r.random()<.5 else a+max(.07,d*b*.92))
            if r.random()<.85:
                out.append([a,e,p,'R',v])
                if dop: out.append([a+r.uniform(0,.01),e,p+12,'R',v*.9])
                if r.random()<.25: out.append([a+r.uniform(0,.01),e,60+lage+st(mel-2),'R',v*.8])
                if r.random()<.12: z=r.uniform(.04,.09); out.append([a-z,a-.005,p+int(r.choice([-2,-1,1,2])),'R',v*.8])
            q+=d
        t+=4*b
        if r.random()<.15: t+=b
    N=[[x[0],x[1],int(np.clip(x[2],22,107)),x[3],x[4]] for x in out]; N.sort(key=lambda n:(n[2],n[0])); 
    aus=[]
    for n in N:
        if aus and aus[-1][2]==n[2]:
            if n[0]-aus[-1][0]<.05: continue
            aus[-1][1]=min(aus[-1][1],n[0]-.015)
        aus.append(n)
    return [n for n in aus if n[1]-n[0]>.02]


def stuecke(ziel, bank, keim):
    keim = int(keim); T.FREMD = None if bank == '-' else bank; os.makedirs(ziel, exist_ok=True); r = np.random.default_rng(keim)
    s = open(APP + '/songs.js').read(); lied = json.loads(s[s.index('KT_SONGS=') + 9:].rstrip().rstrip(';')); laut = lambda h: float(r.uniform(.4, .65) if h == 'L' else r.uniform(.6, .9))
    st = [(f.__name__ + str(keim), lambda f=f: f(np.random.default_rng(keim))) for f in (T.akkorde, T.laeufe, T.alberti, T.eng, T.wiederholung, T.weit, T.pedal)]
    st += [('lied-' + L['id'], lambda L=L: [[a + .5, b + .5, p, h, laut(h)] for a, b, p, h in [n[:4] for n in L['n']] if a < 25]) for L in lied[keim % 3::3]]
    st += [('frei%d-%d' % (keim, i), lambda: frei(r)) for i in range(4)]
    for i, (n, f) in enumerate(st):
        N = [[round(float(a), 4), round(float(b), 4), int(p), h, round(v, 3)] for a, b, p, h, v in sorted(f(), key=lambda n: (n[0], n[2]))]
        json.dump(N, open(f'{ziel}/{n}.json', 'w')); x = T.rendern(N)
        if i % 2: x = T.handy(x, r)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(T.SR), '-ac', '1', '-i', '-', '-c:a', 'aac', '-b:a', '128k', f'{ziel}/{n}__x.m4a'], input=x.tobytes(), check=True)


def lernen(lern, pruef):
    import torch; torch.manual_seed(0)
    L = lambda fs: [z for f in fs.split(',') for z in json.load(open(f))]; tr, te = L(lern), [(f, L(f)) for f in pruef.split(',')]
    XY = lambda Z: (np.array([k['m'] for z in Z for k in z['K']], np.float32), np.array([k.get('y', 0) for z in Z for k in z['K']], np.float32))
    def f1(Z, ps):
        o = 0; F = []
        for z in Z: p = ps[o:o + len(z['K'])]; o += len(p); y = np.array([k.get('y', 0) for k in z['K']]); j = p > 0; F.append(2 * (y * j).sum() / max(1, j.sum() + z['n']))
        return round(100 * float(np.mean(F)), 2)
    lg = lambda h: np.log(h / (1 - h)) / 4
    X, Y = XY(tr); mu, sd = X.mean(0), X.std(0) + 1e-3; f = lambda X: torch.tensor((X - mu) / sd).clip(-5, 5); A, B = f(X), torch.tensor(Y); nn = torch.nn
    m = nn.Sequential(nn.Linear(A.shape[1], 32), nn.ReLU(), nn.Dropout(.15), nn.Linear(32, 16), nn.ReLU(), nn.Linear(16, 1)); o = torch.optim.AdamW(m.parameters(), 4e-3, weight_decay=.05)
    for e in range(8):   # starkes Rauschen auf den Merkmalen: sonst lernt es den Klang der drei Klaviere auswendig
        pe = torch.randperm(len(A))
        for i in range(0, len(A), 256): q = pe[i:i + 256]; l = nn.functional.binary_cross_entropy_with_logits(m(A[q] + .5 * torch.randn_like(A[q]))[:, 0], B[q]); o.zero_grad(); l.backward(); o.step()
    m.eval()
    for n, Z in te:   # Endurteil: halb Netz, halb die Sicherheit der Klavier-KI. An der echten Aufnahme (Old Doll) war das Netz allein nicht besser
        x = XY(Z)[0]
        with torch.no_grad(): p = m(f(x))[:, 0].numpy()
        print(n, 'feste Schwelle', f1(Z, x[:, 0] - lg(.35)), 'Netz allein', f1(Z, p), 'gemischt', f1(Z, p / 2 + 2 * (x[:, 0] - lg(.4))))
    W = [v.detach().numpy() for v in m.state_dict().values()]; r = lambda a: [float('%.4g' % v) for v in np.asarray(a).ravel()]
    N = dict(mu=r(mu), sd=r(sd), n=[A.shape[1], 32, 16], a=r(W[0]), ab=r(W[1]), b=r(W[2]), bb=r(W[3]), c=r(W[4]), cb=r(W[5]))
    p = APP + '/ktnotes.js'; s = open(p).read(); z = '  var SORT = ' + json.dumps(N, separators=(',', ':')).replace('"', '') + ';'
    open(p, 'w').write(re.sub(r'(?m)^  var SORT = .*$', lambda _: z, s))


if __name__ == '__main__':
    {'stuecke': stuecke, 'lernen': lernen}[sys.argv[1]](*sys.argv[2:])
