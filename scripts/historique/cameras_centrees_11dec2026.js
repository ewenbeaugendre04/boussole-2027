/* Caméra recentrée sur les objets de la scène quand elle visait ailleurs (11/12/2026). Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const IDS = ['v35_dissuasion','v22_florange','v27_moutarde','v27_iran','v33_venezuela','v35_palestine','v29_groenland'];
G.days.flatMap(d => d.events).filter(e => IDS.includes(e.id)).forEach(e => {
  const f = e.fx.filter(x => x.obj !== 'label');
  e.camera.x = Math.round(f.reduce((a, b) => a + b.x, 0) / f.length * 10) / 10;
  e.camera.y = Math.round(f.reduce((a, b) => a + b.y, 0) / f.length * 10) / 10;
  console.log(e.id, e.camera.x, e.camera.y);
});
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
/* + objet principal en « blink » (presque invisible la moitié du temps) passé en « pulse » */
