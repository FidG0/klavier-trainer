# Upright Piano KW (CC0, freepats.zenvoid.org) für die Messungen zuschneiden: gleiche Schritte wie tests/mitspielen/hoer_ki.py proben, aber ohne torch.
# Aufruf: python3 kw_bank.py <ordner samples aus dem Archiv> <zielordner>   ergibt <midi>_<stärke>.f32 (48 kHz mono) für KT_KLAVIER und testset.py
import os, re, sys, subprocess, numpy as np
SR=48000; H={n:i for i,n in enumerate(['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'])}
def lade_ton(p,sec): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-t',str(sec),'-f','f32le','-'],check=True,capture_output=True).stdout,np.float32)
def trim(x):
    y=np.abs(x); n=len(y)//96; e=y[:n*96].reshape(n,96).max(1); i=int(np.argmax(e>0.12*e.max())); a=max(0,i*96-240)
    z=x[a:a+int(4.5*SR)].copy(); z[:96]*=np.linspace(0,1,96); return z
D,out=sys.argv[1],sys.argv[2]; os.makedirs(out,exist_ok=True); n=0
for f in sorted(os.listdir(D)):
    m=re.match(r'([A-G]#?)(\d)v([LH])',f)
    if not m: continue
    x=trim(lade_ton(os.path.join(D,f),12))
    if len(x)<9600: print('kurz',f); continue
    x.tofile('%s/%d_%d.f32'%(out,12*(int(m[2])+1)+H[m[1]],{'L':0,'H':2}[m[3]])); n+=1
print(n,'Proben')
