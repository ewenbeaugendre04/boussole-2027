/* Recale les situations d'outre-mer sur leur île dans le nouveau cadre (board.js, insetSvg) :
   centre de l'île = (x0 - 1 + K*dx, y0 + (1 + K*dy)/TILT), objets resserrés autour, caméra sur l'île. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const r = G.regions.find(r => r.inset), K = 1.38, T = 0.94;
const ILE = { Mayotte:[-6.2, 2.9], NC:[0, 2.9], Guyane:[0, -2.6], Martinique:[-6.2, -2.4], Reunion:[6.2, -2.4] };
const EV = { v32_mayotte:'Mayotte', v22_chido:'Mayotte', v27_mayotte_eau:'Mayotte', v22_caledonie:'NC', v38_caledonie:'NC',
  v27_guyane:'Guyane', v27_chlordecone:'Martinique', v28_martinique_vie_chere:'Martinique', v27_chikungunya:'Reunion' };
const round = v => Math.round(v * 10) / 10;
for(const e of G.days.flatMap(d => d.events)){
  const ile = EV[e.id]; if(!ile) continue;
  const [dx, dy] = ILE[ile], cx = round(r.x - 1 + K * dx), cy = round(r.y + (1 + K * dy) / T);
  const ox = e.camera.x, oy = e.camera.y;
  const move = f => { if(/etiquette|bulle/.test(f.obj)){ f.x = cx; f.y = round(cy - 3.2); }
    else { f.x = round(cx + (f.x - ox) * .35); f.y = round(cy + (f.y - oy) * .35); }
    if(f.to){ f.to.x = round(cx + (f.to.x - ox) * .35); f.to.y = round(cy + (f.to.y - oy) * .35); } };
  e.fx.forEach(move); e.choices.forEach(c => (c.fx || []).forEach(move));
  e.camera = { region:'outre_mer', x:cx, y:cy, zoom:2.6 };
  console.log(e.id, ile, cx, cy);
}
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
