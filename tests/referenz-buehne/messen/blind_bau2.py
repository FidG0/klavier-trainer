import random, shutil, os, json
random.seed(151216)
key={}
for t in [4,5,6]:
  for th in ['glut','kristall','mondnacht']:
    d='blind2/pruefer%d/%s'%(t,th); os.makedirs(d,exist_ok=True)
    shutil.copy('offen/referenz_%s.jpg'%th, d+'/vorlage.jpg')
    vs=['live','D2']; random.shuffle(vs); lab=random.sample(['B','F','H','N','P','S'],2)
    for L,v in zip(lab,vs):
      for k in ['stand','bewegung']:
        shutil.copy('offen/%s_%s_%s.jpg'%(v,th,k), d+'/%s_%s.jpg'%(L,'standbilder' if k=='stand' else k))
      key['%d/%s/%s'%(t,th,L)]=v
    if th=='glut':
      for k in ['stand','bewegung']: shutil.copy('offen/X_glut_%s.jpg'%k, d+'/G_%s.jpg'%('standbilder' if k=='stand' else k))
      key['%d/glut/G'%t]='fang'
json.dump(key,open('schluessel/schluessel2.json','w'),indent=1)
