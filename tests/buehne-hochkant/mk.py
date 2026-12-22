# Hochkant-Buehnenbilder 1080 x 1500, eigene Rechnung (Glut) und eigene Bilder verlaengert (Mondnacht, Kristall)
import numpy as np
from PIL import Image,ImageFilter
rng=np.random.default_rng(21);W,H=1080,1500
def noise(w,h,cx,cy,seed):
    r=np.random.default_rng(seed);g=(r.random((cy+3,cx+3))*255).astype(np.uint8)
    im=Image.fromarray(g).resize((int(w*(cx+3)/cx),int(h*(cy+3)/cy)),Image.BICUBIC).crop((int(w/cx),int(h/cy),int(w/cx)+w,int(h/cy)+h));return np.asarray(im,np.float32)/255
def fbm(w,h,cx,cy,seed,o=6):
    a=np.zeros((h,w),np.float32);k=.5
    for i in range(o):a+=k*noise(w,h,cx*2**i,cy*2**i,seed+i);k*=.52
    return a
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def save(a,n,q=90):
    a=a+rng.normal(0,.9/255,a.shape[:2]+(1,)).astype(np.float32);Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).save(n+'.webp',quality=q,method=6);Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).resize((360,500)).save(n+'.png')
def glut():
    w,h=W//2,H//2;yy,xx=np.mgrid[0:h,0:w].astype(np.float32);u=xx/w;v=yy/h
    q1=fbm(w,h,3,4,1);q2=fbm(w,h,3,4,40)
    # verzerrte Rauchschwaden
    f=fbm(w,h,3,4,80,7);dx=((q1-.48)*230).astype(int);dy=((q2-.48)*300).astype(int)
    yi=np.clip(yy.astype(int)+dy,0,h-1);xi=np.clip(xx.astype(int)+dx,0,w-1);s=f[yi,xi];s2=q1[yi,xi]
    ridge=1-np.abs(s-.49)*9;ridge=np.clip(ridge,0,1)**1.6
    body=ss(.44,.62,s)
    side=.10+.90*ss(.12,.48,np.abs(u-.5));vert=ss(0,.18,v)*(1-.45*ss(.75,1,v))
    m=(.55*body+.6*ridge*body.clip(.25,1))*side*vert
    heat=ss(.45,.6,s2)
    base=np.stack([.045+.03*v,.012+.006*v,.016+.004*v],-1)
    c=base+m[...,None]*(np.array([.46,.075,.045])*(1-heat[...,None])+np.array([.80,.23,.07])*heat[...,None])
    g=np.exp(-((1-v)/.13)**1.3);c+=g[...,None]*np.array([.42,.10,.03])*(.55+.6*fbm(w,h,5,3,7)[...,None])
    c=np.asarray(Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8)).resize((W,H),Image.BICUBIC),np.float32)/255
    save(c,'glut_h')
def mond():
    k=Image.open('bg/mondnacht_ki.webp').convert('RGB').resize((1080,972),Image.LANCZOS);a=np.asarray(k,np.float32)/255
    top=H-972;o=np.zeros((H,W,3),np.float32);o[top:]=a
    # Himmel nach oben: ruhiger Verlauf, Bluetenast gespiegelt weich weiter
    ref=a[:top][::-1];row=np.asarray(Image.fromarray((a[4:60,420:640].mean((0,1),keepdims=True)*255).astype(np.uint8)),np.float32)/255
    v=np.linspace(0,1,top)[:,None,None];sky=row*(.45+.55*v);xx=np.arange(W)[None,:,None]/W
    keep=ss(.30,1,v)*(1-ss(.34,.44,xx));keep2=ss(.86,1,v)
    kk=np.maximum(keep,keep2);kk=kk*(1-ss(.60,.66,xx)*(1-ss(.92,.98,xx))*(1-ss(.985,1,v)))
    o[:top]=sky*(1-kk)+ref*kk
    yy,xg=np.mgrid[0:top,0:W];d=np.hypot(xg-827,yy-(top+119));hal=np.exp(-np.clip(d-108,0,None)/55.)[...,None]*np.array([.10,.24,.55])+np.exp(-np.clip(d-108,0,None)/170.)[...,None]*np.array([.02,.06,.16])
    o[:top]+=hal*(1-kk*.0)*ss(.55,.62,xx)
    r=np.random.default_rng(5)
    for _ in range(150):
        x,y=r.integers(3,W-3),r.integers(3,top-3);b=r.random()**3*.75+.08
        if kk[y,x if kk.shape[1]>1 else 0,0]<.3:o[y-1:y+2,x-1:x+2]+=b*np.array([[.12,.35,.12],[.35,1,.35],[.12,.35,.12]])[...,None]*np.array([.8,.88,1])
    # Naht glaetten
    b=np.asarray(Image.fromarray((np.clip(o,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(10)),np.float32)/255
    y=np.arange(H)[:,None,None];mm=np.exp(-((y-top)/22.)**2)*(ss(.36,.42,xx));o=o*(1-mm)+b*mm
    save(o,'mondnacht_h')
def kri():
    k=Image.open('bg/kristall.webp').convert('RGB').resize((1080,972),Image.LANCZOS)
    a=np.asarray(k,np.float32)/255
    # kleine Pfeilsplitter weg: kleine helle Dinge ausserhalb der Kristalle durch die weiche Umgebung ersetzen
    bl=np.asarray(k.filter(ImageFilter.MedianFilter(31)),np.float32)/255
    d=np.clip((a-bl).max(-1),0,1);xx=np.arange(1080)[None,:]/1080.;yy=np.arange(972)[:,None]/972.
    kris=((xx<.115)&(yy>.18)&(yy<.36))|((xx<.205)&(yy>.48)&(yy<.80))|((xx>.89)&(yy>.07)&(yy<.25))|((xx>.835)&(yy>.38)&(yy<.74))|(yy>.955)
    m=np.asarray(Image.fromarray((kris*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(4)),np.float32)/255
    a=a*m[...,None]+bl*(1-m[...,None])
    a[930:]=a[930:]*(1-ss(0,1,np.linspace(0,1,42))[:,None,None])+a[900:942][::-1]*0+bl[880:922]*ss(0,1,np.linspace(0,1,42))[:,None,None]
    top=H-972;o=np.zeros((H,W,3),np.float32);o[top:]=a
    v=np.linspace(0,1,top)[:,None,None];ref=np.asarray(Image.fromarray((np.clip(bl[:top][::-1],0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(24)),np.float32)/255
    o[:top]=ref*(.35+.65*ss(0,1,v))
    r=np.random.default_rng(9)
    for _ in range(420):
        x,y=r.integers(4,W-4),r.integers(4,H-60);b=r.random()**4*.8+.06
        o[y-1:y+2,x-1:x+2]+=b*np.array([[.15,.4,.15],[.4,1,.4],[.15,.4,.15]])[...,None]*np.array([.85,.8,1])
    save(o,'kristall_h')
glut();mond();kri()
s=Image.new('RGB',(1080,500))
for i,n in enumerate(['glut_h','mondnacht_h','kristall_h']):s.paste(Image.open(n+'.png'),(360*i,0))
s.save('s.png')
