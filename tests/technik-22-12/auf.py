# Sucht den Wechsel in roh_8766 (alt) und roh_8765 (neu): 1 Bild davor, dann 8 Bilder im Abstand von ca. 40 ms
import glob
from PIL import Image,ImageChops,ImageStat
w=Image.new('RGB',(200*9,820))
for r,n in enumerate([8766,8765]):
  L=[(int(f.split('_')[-1][:-4]),Image.open(f).convert('RGB').resize((198,404))) for f in sorted(glob.glob(f'roh_{n}/*'))]
  D=lambda a,b:sum(ImageStat.Stat(ImageChops.difference(a.crop((0,240,198,330)),b.crop((0,240,198,330)))).mean)
  a=L[0][1]; k=next((i for i,x in enumerate(L) if D(a,x[1])>4),None); print(n,'Bilder',len(L),'Wechsel ab',k and L[k][0])
  if k is None: continue
  t0=L[k][0]; S=[L[k-1]]; l=-999
  for x in L[k:]:
    if x[0]-l>=40: S.append(x); l=x[0]
  print([x[0]-t0 for x in S[:9]])
  for i,x in enumerate(S[:9]): w.paste(x[1],(200*i,410*r))
w.save('auf.png')
