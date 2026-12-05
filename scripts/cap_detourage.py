from PIL import Image
import numpy as np
from scipy import ndimage as ndi
D='/tmp/claude-tool-results/c3feb9cc-1c68-5af9-a0b9-4e9d87ac0945/'
srcs=[D+'mcp-Recraft-blob-1796418021316-xutx3s-54ddb989.webp',D+'mcp-Recraft-blob-1796457630556-cxag5g-e67a29f8.webp',D+'mcp-Recraft-blob-1796457647494-gvxuy7-15edc4ba.webp',D+'mcp-Recraft-blob-1796457686768-p9o2bu-515666b4.webp']
yy,xx=np.mgrid[0:1024,0:1024]
def cut(path):
    a=np.array(Image.open(path).convert('RGBA').resize((1024,1024),Image.LANCZOS)).astype(float)
    rgb=a[...,:3].copy(); mn=rgb.min(2)
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]; lum=.3*r+.59*g+.11*b
    white=mn>=215
    lab,n=ndi.label(white); sizes=ndi.sum(white,lab,range(1,n+1))
    edge=set(lab[0,:])|set(lab[-1,:])|set(lab[:,0])|set(lab[:,-1]); edge.discard(0)
    kill=set(edge)|{i+1 for i,sz in enumerate(sizes) if sz>=400}
    fg0=~np.isin(lab,list(kill))
    l2,n2=ndi.label(fg0); sz=ndi.sum(fg0,l2,range(1,n2+1)); fg0=ndi.binary_fill_holes(l2==(1+int(np.argmax(sz))))
    fg=ndi.gaussian_filter(ndi.binary_erosion(fg0,iterations=3).astype(float),2.2)>0.5
    # protéger l'œil le plus éloigné (à droite) : pupille bleu foncé
    pup=(b>r+15)&(lum<130)&fg0
    pl,pn=ndi.label(pup); disk=np.zeros_like(fg)
    if pn:
        ar=ndi.sum(pup,pl,range(1,pn+1)); cs=ndi.center_of_mass(pup,pl,range(1,pn+1))
        cand=[(cs[i][1],i) for i in range(pn) if ar[i]>250]
        if cand:
            cx,i=max(cand); cy=cs[i][0]; rad=2.4*np.sqrt(ar[i]/np.pi)
            disk=(xx-cx)**2+(yy-cy)**2<rad**2
    fg=fg|(fg0&disk)
    fg=ndi.gaussian_filter(fg.astype(float),1.0)>0.5
    dist=ndi.distance_transform_edt(fg)
    core=(dist>=10)|(disk&fg)
    idx=ndi.distance_transform_edt(~core,return_distances=False,return_indices=True)
    for c in range(3): rgb[...,c]=np.where(core,rgb[...,c],rgb[...,c][idx[0],idx[1]])
    al=np.clip((ndi.gaussian_filter(fg.astype(float),1.1)-0.25)/0.5,0,1)
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]; blue=(b>r+20); lum=.3*r+.59*g+.11*b
    rgb[blue&(lum>140)]=[250,240,215]; rgb[blue&(lum<=140)]=[62,40,28]
    return Image.fromarray(np.dstack([rgb,al*255]).astype('uint8'),'RGBA')
ims=[cut(s) for s in srcs]
bb=[i.getbbox() for i in ims]; box=(min(b[0] for b in bb),min(b[1] for b in bb),max(b[2] for b in bb),max(b[3] for b in bb))
outs=[]
for k,i in enumerate(ims):
    c=i.crop(box); c=c.resize((640,int(640*c.height/c.width)),Image.LANCZOS)
    c.save('assets/sprites/mascotte%s.png'%('' if k==0 else '_%d'%k),optimize=True); outs.append(c)
bg=Image.new('RGBA',outs[1].size,(120,185,95,255)); bg.alpha_composite(outs[1]); bg.crop((380,80,470,180)).resize((630,700),Image.LANCZOS).convert('RGB').save('/tmp/mz2/en2.png')
W,H=outs[0].size; sh=Image.new('RGBA',(W*2,H),(120,185,95,255))
for k in (0,3): sh.alpha_composite(outs[k],((0 if k==0 else 1)*W,0))
sh.crop((0,0,W*2,260)).convert('RGB').save('/tmp/mz2/sheet5.png')
