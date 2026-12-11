# Détourage des fonds blancs restés dans les trous des dessins (11/12/2026). Déjà appliqué : ne pas relancer.
# Fichiers traités : pylone_ht velo caddie grue_portuaire terminal_gnl prison mine segment_rails grue_chantier
import sys
from PIL import Image
import numpy as np
from scipy import ndimage
for f in sys.argv[1:]:
  im=Image.open(f).convert('RGBA'); a=np.array(im).astype(int)
  mn=a[...,:3].min(-1); mx=a[...,:3].max(-1)
  w=(a[...,3]>0)&(mn>236)&(mx-mn<14)
  lab,n=ndimage.label(w); sz=ndimage.sum(w,lab,range(1,n+1))
  keep=np.zeros(n+1,bool); keep[1:]=sz>=12
  m=keep[lab]
  a[m,3]=0
  ring=ndimage.binary_dilation(m,iterations=2)&~m&(mn>200)&(mx-mn<30)
  a[ring,3]=(a[ring,3]*0.35).astype(int)
  Image.fromarray(a.astype('uint8')).save(f,quality=90)
  print(f,int(m.sum()))
