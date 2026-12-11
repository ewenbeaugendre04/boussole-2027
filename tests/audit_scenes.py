"""Audit des scènes d'événements : chevauchements personnages/bâtiments/étiquettes et tailles des objets animés.
Usage : python3 scripts/build.py && (cd dist && python3 -m http.server 8790 &) && python3 tests/audit_scenes.py"""
import json, os
from playwright.sync_api import sync_playwright
js = open(os.path.join(os.path.dirname(__file__), 'audit_scenes.js'), encoding='utf-8').read()
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 393, 'height': 852})
    pg.goto('http://localhost:8790/index.html'); pg.evaluate("localStorage.setItem('boussole27_guide_vu2','1')"); pg.reload(); pg.wait_for_timeout(1500)
    pg.wait_for_selector('.st-lv');  # plus d'écran titre : le réglage s'ouvre directement
    pg.click('.st-lv[data-lvl="2"]'); pg.click('#btnGo'); pg.wait_for_timeout(5200)
    r = pg.evaluate(js); print(r['count'], 'objets,', len(r['over']), 'chevauchements'); print('\n'.join(r['over'])); b.close()
