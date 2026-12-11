#!/usr/bin/env python3
"""Assemble src/ en un seul fichier dist/index.html (pour GitHub Pages et les aperçus).
Usage : python3 scripts/build.py"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = root / 'src'
html = (src / 'index.html').read_text(encoding='utf-8')
def fs(t): return re.sub(r'font-size:\s*(\d+(?:\.\d+)?)px', lambda m: 'font-size:calc(%spx*var(--fs,1))' % m.group(1), t)
def css(m): return '<style>\n' + fs((src / m.group(1)).read_text(encoding='utf-8')).replace('../assets/', 'assets/') + '</style>'
def js(m):  return '<script>\n' + (src / m.group(1)).read_text(encoding='utf-8') + '</script>'
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
html = re.sub(r'<script src="([^"]+)"></script>', js, html)
out = root / 'dist'; out.mkdir(exist_ok=True)
(out / 'index.html').write_text(html, encoding='utf-8')
import shutil
for d in ('sprites', 'fonts', 'icons'):
    shutil.rmtree(out / 'assets' / d, ignore_errors=True)
    shutil.copytree(root / 'assets' / d, out / 'assets' / d)
noel = html.replace('data-theme="light"', 'data-theme="light" data-season="noel"', 1).replace('<script>', '<script>window.SEASON_BUILD = "noel";</script>\n<script>', 1)
(out / 'noel.html').write_text(noel, encoding='utf-8')
# variante « 100 % sans serif » : une seule police partout (Nunito), titres et textes compris -> dist/sans.html
(out / 'sans.html').write_text(html.replace('data-theme="light"', 'data-theme="light" data-police="sans"', 1), encoding='utf-8')
shutil.rmtree(out / 'assets' / 'noel', ignore_errors=True); shutil.copytree(root / 'assets' / 'noel', out / 'assets' / 'noel')
print('dist/index.html', len(html) // 1024, 'Ko')
shutil.copy(src / 'manifest.webmanifest', out / 'manifest.webmanifest')
