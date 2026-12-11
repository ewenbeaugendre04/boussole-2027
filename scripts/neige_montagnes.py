"""Neige de Noël sur les montagnes (assets/noel/mt2_*.webp), refaite à partir des montagnes normales.
La neige recouvre les sommets et les faces éclairées ; les faces à l'ombre restent bleutées et la roche
reste visible plus bas, pour garder le relief (l'ancienne version était presque toute blanche, plate).
Usage : python3 scripts/neige_montagnes.py"""
import numpy as np
from PIL import Image
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
# part de la hauteur couverte de neige (1 = tout), selon l'altitude du massif
ENNEIGEMENT = {'mt2_alpes': .95, 'mt2_pyrenees': .85, 'mt2_corse': .6, 'mt2_jura': .6, 'mt2_vosges': .55, 'mt2_central': .5}

def lisse(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

for nom, part in ENNEIGEMENT.items():
    im = np.asarray(Image.open(ROOT / 'assets/sprites' / f'{nom}.webp').convert('RGBA')).astype(np.float32) / 255
    rgb, a = im[..., :3], im[..., 3]
    h, w = a.shape
    L = rgb @ np.array([.3, .55, .15], np.float32)
    # hauteur relative de chaque pixel dans la forme (0 = pied, 1 = sommet), colonne par colonne
    rows = np.arange(h, dtype=np.float32)[:, None] * np.ones((1, w), np.float32)
    opaque = a > .5
    haut = np.where(opaque.any(0), np.argmax(opaque, 0), h).astype(np.float32)
    bas = np.where(opaque.any(0), h - np.argmax(opaque[::-1], 0), h).astype(np.float32)
    ytop = np.minimum.accumulate(np.minimum(haut, haut[::-1][::-1]))  # bord haut (approx.)
    alt = 1 - np.clip((rows - haut[None]) / np.maximum(bas - haut, 1)[None] , 0, 1)          # 1 au sommet de chaque colonne
    alt_g = 1 - rows / h                                                                         # altitude dans l'image entière
    altitude = .55 * alt + .45 * alt_g
    seuil = 1 - part                                                                             # au-dessus : neige
    # bruit doux (fixe) : la limite de la neige est irrégulière, comme une vraie ligne de neige
    rng = np.random.default_rng(hash(nom) % 2**32)
    petit = rng.random((h // 24 + 2, w // 24 + 2)).astype(np.float32)
    bruit = np.asarray(Image.fromarray((petit * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)).astype(np.float32) / 255 - .5
    # neige : sur les faces claires, et partout près des sommets ; bord net (plus de fondu baveux)
    brut = lisse(altitude + bruit * .12, seuil - .06, seuil + .1) * lisse(L + altitude * .5 + bruit * .06, .36, .56)
    brut = np.maximum(brut, lisse(altitude + bruit * .1, seuil + .22, seuil + .36))
    m = lisse(brut, .38, .55)
    # la neige garde les facettes de la montagne : blanc pur au soleil, bleu froid à l'ombre
    t = lisse(L, .15, .7)[..., None]
    ombre, lumiere = np.array([.6, .7, .89], np.float32), np.array([1, 1, 1], np.float32)
    neige = ombre * (1 - t) + lumiere * t
    neige = neige * (.86 + .14 * lisse(L, .25, .8))[..., None]
    # roche plus sombre et froide sous la neige : meilleur contraste
    roche = rgb * np.array([.86, .9, .98], np.float32)
    out = roche * (1 - m[..., None]) + neige * m[..., None]
    # léger dégradé tout en bas des montagnes : un voile de neige fine qui rejoint le sol enneigé (faible)
    pied = ((1 - lisse(alt, 0, .07)) * .15 * (1 - m))[..., None]
    out = out * (1 - pied) + np.array([.86, .91, .98], np.float32) * pied
    # quelques reflets qui scintillent sur la neige au soleil
    eclats = (rng.random((h, w)) > .9975) & (m > .9) & (L > .6)
    out[eclats] = 1
    res = np.dstack([np.clip(out, 0, 1), a])
    Image.fromarray((res * 255).astype(np.uint8)).save(ROOT / 'assets/noel' / f'{nom}.webp', 'WEBP', quality=92, method=6)
    print(nom, 'neige', round(float((m * opaque).sum() / opaque.sum()) * 100), '%')
