/* (12/12/2026) Plus aucune translation : chaque « move » devient une apparition fixe, au bout du trajet le plus proche
   du centre de la caméra de la situation (un avion qui « part » vers le bord ne se pose plus hors écran). Déjà appliqué. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
let n = 0;
G.days.flatMap(d => d.events).forEach(e => { const c = e.camera || { x:50, y:50 };
  [e.fx || [], ...e.choices.map(ch => ch.fx || [])].forEach(l => l.forEach(f => { if (f.anim !== 'move' || !f.to) return;
    const d0 = Math.hypot(f.x - c.x, f.y - c.y), d1 = Math.hypot(f.to.x - c.x, f.to.y - c.y);
    if (d1 < d0) { f.x = f.to.x; f.y = f.to.y; } delete f.to; f.anim = 'appear'; n++; })); });
console.log('move → appear', n);
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
