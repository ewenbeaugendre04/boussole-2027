# Dessins redessinés en haute définition (640 px) depuis les SVG d origine (11/12/2026). Déjà appliqué : ne pas relancer.
import os,subprocess,sys,numpy as np
from PIL import Image
from scipy import ndimage
names=sorted({f[:-5] for f in os.listdir('sprites')}&{f[:-4] for f in os.listdir('library/svg_final')})
ok=[];skip=[]
os.makedirs('/tmp/rr2',exist_ok=True)
for n in names:
  o=Image.open(f'sprites/{n}.webp'); W=o.size[0]
  if W>=620: continue
  subprocess.run(['rsvg-convert','-w','2000',f'library/svg_final/{n}.svg','-o','/tmp/rr2/t.png'],check=True)
  a=np.array(Image.open('/tmp/rr2/t.png').convert('RGBA')).astype(np.int16)
  mn=a[...,:3].min(-1); mx=a[...,:3].max(-1)
  wh=(mn>232)&(mx-mn<16)
  lab,_=ndimage.label(wh)
  border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
  bg=np.isin(lab,list(border))
  a[bg,3]=0
  ring=ndimage.binary_dilation(bg,iterations=2)&~bg&(mn>190)&(mx-mn<35)
  a[ring,3]=(a[ring,3]*0.4).astype(np.int16)
  im=Image.fromarray(a.astype('uint8'))
  bb=im.getchannel('A').point(lambda v:255 if v>30 else 0).getbbox()
  if not bb: skip.append((n,'vide'));continue
  im=im.crop(bb)
  ar_o=o.size[1]/o.size[0]; ar_n=im.size[1]/im.size[0]
  if abs(ar_o-ar_n)/ar_o>0.04: skip.append((n,round(ar_o,2),round(ar_n,2)));continue
  tw=min(640,im.size[0]); im=im.resize((tw,round(tw*ar_n)),Image.LANCZOS)
  im.save(f'/tmp/rr2/{n}.webp',quality=90); ok.append((n,W,tw))
print('ok',len(ok),ok[:60]);print('skip',skip)
