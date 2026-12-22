from PIL import Image
w=Image.new('RGB',(200*9,410*3))
for r,n in enumerate(['auf','heim','lieder']):
  for i in range(9):
    try: w.paste(Image.open(f'f_{n}_{i}.jpg').resize((198,404)),(200*i,410*r))
    except Exception as e: pass
w.save('film.png')
