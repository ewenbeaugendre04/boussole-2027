/* Situations dont les objets étaient éparpillés aux quatre coins (la caméra restait très loin, la carte paraissait vide) :
   on rapproche les objets du lieu principal. Relançable. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const ev = id => G.days.flatMap(d => d.events).find(e => e.id === id);
function mv(id, obj, x, y, swap){
  const e = ev(id); const f = e.fx.find(f => f.obj === obj); if(!f) throw id + ' ' + obj;
  const dx = x - f.x, dy = y - f.y; f.x = x; f.y = y;
  if(f.to){ f.to = { x:+(f.to.x + dx).toFixed(1), y:+(f.to.y + dy).toFixed(1) }; }
  if(swap) f.obj = swap;
}
mv('v22_mercosur', 'batiment_ue', 57, 13); mv('v22_mercosur', 'drapeau_ue', 60, 12); mv('v22_mercosur', 'cargo', 40, 33, 'camion');
mv('v25_train_nuit', 'panneau', 56, 28);
mv('v35_dissuasion', 'missile', 44, 28); mv('v35_dissuasion', 'drapeau_ue', 58, 20);
mv('v22_medicaments', 'cargo', 70, 46, 'camion');
mv('v22_florange', 'cargo', 64, 22, 'camion');
mv('v27_moutarde', 'cargo', 63, 42, 'camion');
mv('v37_afrique', 'avion', 46, 62); mv('v37_afrique', 'drapeau_ue', 54, 50);
mv('v33_venezuela', 'avion', 40, 45); mv('v33_venezuela', 'drapeau_ue', 54, 36);
mv('v22_bouclier', 'centrale_gaz', 66, 26); mv('v22_bouclier', 'euro_flux', 64, 30);
mv('v26_grand_froid', 'fleche', 62, 28);
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('ok');
