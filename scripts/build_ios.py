"""Prépare l'appli iPhone / iPad (Swift Playgrounds ou Xcode).
Copie le jeu assemblé (dist/) dans ios/Boussole2027.swiftpm/web, puis fabrique dist/app-ios.zip,
téléchargeable depuis le site pour l'ouvrir dans Swift Playgrounds.
Usage : python3 scripts/build.py && python3 scripts/build_ios.py"""
import shutil, zipfile
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
DIST, APP = ROOT/'dist', ROOT/'ios/Boussole2027.swiftpm'
WEB = APP/'web'
if not (DIST/'index.html').exists(): raise SystemExit('Lancer d\'abord : python3 scripts/build.py')
if WEB.exists(): shutil.rmtree(WEB)
# l'appli n'a besoin ni de la variante de Noël (le décor de Noël s'active tout seul selon la date) ni de l'ancien zip
shutil.copytree(DIST, WEB, ignore=shutil.ignore_patterns('app-ios.zip', '*.map'))
out = DIST/'app-ios.zip'
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in sorted(APP.rglob('*')):
        if f.is_file() and f.name != '.DS_Store':
            z.write(f, Path('Boussole2027.swiftpm')/f.relative_to(APP))
print('appli iOS :', sum(1 for _ in WEB.rglob('*') if _.is_file()), 'fichiers web,', out.stat().st_size // 1024, 'Ko ->', out.relative_to(ROOT))
