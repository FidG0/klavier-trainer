# Referenz | Varianten, je Thema Für-Elise-Zelle aus dem Standbogen, gleiche Höhe
import sys
from PIL import Image, ImageDraw, ImageFont
th=sys.argv[1]; vs=sys.argv[2].split(','); out=sys.argv[3]
F=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',28)
ims=[('Referenz',Image.open('offen/referenz_%s.jpg'%th))]
for v in vs:
  b=Image.open('offen/%s_%s_stand.jpg'%(v,th)); ims.append((v,b.crop((0,417,640,834))))
H=417; W=sum(int(i.width*H/i.height) for _,i in ims)
o=Image.new('RGB',(W,H)); x=0
for n,i in ims:
  i=i.resize((int(i.width*H/i.height),H)); o.paste(i,(x,0)); d=ImageDraw.Draw(o); d.rectangle((x,H-40,x+len(n)*18+12,H),fill=(0,0,0)); d.text((x+6,H-36),n,font=F,fill=(255,255,255)); x+=i.width
o.save(out)
