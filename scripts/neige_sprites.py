#!/usr/bin/env python3
"""Bibliothèque « Noël » : version enneigée des sprites existants (neige posée sur la silhouette). Sortie : assets/noel/<id>.webp"""
import numpy as np, pathlib
from PIL import Image
from scipy.ndimage import gaussian_filter, uniform_filter1d
root = pathlib.Path(__file__).resolve().parent.parent
src, out = root/'assets/sprites', root/'assets/noel'; out.mkdir(exist_ok=True)
MONT = ['mt2_alpes','mt2_central','mt2_corse','mt2_jura','mt2_pyrenees','mt2_vosges']
TREES = ['sapins','pin','arbre','arbre_automne','arbre_jaune','pic_sapins']
HOUSES = ['chalet','maison_alsace','maison_basque','maison_bretonne','maison_pierre','mas_provence','maison_isolation']
def snow(name, kind):
    im = Image.open(src/(name+'.webp')).convert('RGBA'); a = np.array(im).astype(float); H, W = a.shape[:2]
    rng = np.random.default_rng(abs(hash(name)) % 9999)
    al = a[...,3] > 40
    top = np.where(al.any(0), al.argmax(0), H).astype(float)
    top = uniform_filter1d(top, 5)
    yy = np.arange(H)[:,None]
    noise = gaussian_filter(rng.random((H, W)), 7); noise = (noise - noise.mean()) / (noise.std() + 1e-6)
    r, g, b = a[...,0], a[...,1], a[...,2]
    green = (g > r + 6) & (g > b + 6)
    if kind == 'mont':
        lim = H * (.40 + .06*noise) ; w = np.clip((lim - yy) / 14 + .5, 0, 1) * .86
        low = np.clip((H*.78 - yy)/ (H*.3), 0, 1) * .25
        w = np.maximum(w, low*green)
        grey = (abs(r-g) < 22) & (abs(g-b) < 22); w = np.maximum(w, grey * np.clip((H*.72 - yy)/40, 0, 1) * .8)
    elif kind == 'tree':
        depth = (yy - top[None,:]) / (H * .55)
        w = np.where(green, np.clip(.72 - .40*depth + .05*noise, .2, .8), np.clip(.5 - depth*2, 0, .6)*(yy < top[None,:] + H*.12))
    else:
        t = H * .15 * (1 + .12*noise); w = np.clip((top[None,:] + t - yy) / 5, 0, 1) * .96
    w = gaussian_filter(w, .8) * (a[...,3] > 0)
    lum = (r*.3 + g*.59 + b*.11); facet = (lum - 120) * (.55 if kind == 'mont' else .15)
    tone = np.array([232,241,252.]); shade = 1 - .10*np.clip((yy / H), 0, 1)
    for c in range(3): a[...,c] = a[...,c]*(1-w) + np.clip(tone[c]*shade + facet, 150, 255)*w
    Image.fromarray(a.astype('uint8'), 'RGBA').save(out/(name+'.webp'), quality=88, method=6)
for n in MONT: snow(n, 'mont')
for n in TREES: snow(n, 'tree')
for n in HOUSES: snow(n, 'house')
print('ok', len(list(out.glob('*.webp'))))
