/* Scènes plus lisibles (demande d'Ewen : « une phrase par-là, un élément par-là ») :
   chaque scène est regroupée autour de son objet principal (le premier), les étiquettes restent à côté. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const R = 9, RL = 6; /* rayon max des objets, et des étiquettes autour du centre */
const om = f => f.x < 26 && f.y > 76; /* cadre outre-mer : on n'y touche pas */
let n = 0;
/* mêmes zones de mer que tests/check_data.js : un objet marin reste en mer, un objet terrestre reste à terre */
const SEA = [[24,41,4,11],[5,41,8,11],[0,20,11,23],[0,9,36,40],[0,17,40,78],[57,92,84,100],[90,100,74,82]];
const MARINE = new Set(['cargo', 'ferry', 'bateau_peche', 'eolienne_mer']);
const sea = (x, y) => SEA.some(z => x >= z[0] && x <= z[1] && y >= z[2] && y <= z[3]);
const ok = (f, pts) => MARINE.has(f.obj) ? pts.every(p => sea(p[0], p[1])) : !pts.some(p => sea(p[0], p[1]));
const inb = pts => pts.every(p => p[0] >= 0 && p[0] <= 100 && p[1] >= 0 && p[1] <= 100);
function compact(list){
  if(!list || list.length < 2 || list.some(om)) return;
  const c = list.find(f => f.obj !== 'etiquette') || list[0];
  list.forEach(f => {
    if(f === c) return;
    const lim = f.obj === 'etiquette' ? RL : R, d = Math.hypot(f.x - c.x, f.y - c.y);
    if(d <= lim || d > 18) return; /* au-delà de 18 : c'est un autre lieu voulu (ex. Bruxelles puis Paris), on n'y touche pas */
    const k = lim / d, nx = +(c.x + (f.x - c.x) * k).toFixed(1), ny = +(c.y + (f.y - c.y) * k).toFixed(1);
    const to = f.to ? { x: +(f.to.x + nx - f.x).toFixed(1), y: +(f.to.y + ny - f.y).toFixed(1) } : null;
    const pts = [[nx, ny]].concat(to ? [[to.x, to.y]] : []);
    if(!inb(pts) || !ok(f, pts)) return; /* sinon on laisse l'objet où il était */
    if(to) f.to = to; f.x = nx; f.y = ny; n++;
  });
}
G.days.forEach(d => d.events.forEach(e => { compact(e.fx); (e.choices || []).forEach(ch => compact(ch.fx)); }));
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log(n + ' objets rapprochés');
