/* Dessins précis au lieu de génériques (12/12/2026, demande d'Ewen) : avion de chasse dans les situations militaires,
   soldats au lieu de policiers ou passants côté défense, élèves à l'école, soignants pour la santé. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const MIL = ['v41_scaf','v37_afrique','v30_ukraine','v41_rafale','v36_rearmement','v35_dissuasion','v35_drones'];
let n = 0; const sw = (f, a, b) => { if (f.obj === a) { f.obj = b; n++; return true; } return false; };
G.days.flatMap(d => d.events).forEach(e => {
  const all = (e.fx || []).concat(...(e.choices || []).map(c => c.fx || []));
  if (MIL.includes(e.id)) all.forEach(f => { sw(f, 'avion', 'avion_chasse'); sw(f, 'policiers', 'soldats'); });
  if (MIL.includes(e.id) || e.sector === 'defense') { const p = (e.fx || []).find(f => f.obj === 'personnage'); if (p) sw(p, 'personnage', 'soldats'); }
  if (e.sector === 'ecole') { const p = (e.fx || []).find(f => f.obj === 'personnage'); if (p && !(e.fx || []).some(f => f.obj === 'eleves')) sw(p, 'personnage', 'eleves'); }
  if (e.sector === 'sante') { const p = (e.fx || []).find(f => f.obj === 'personnage'); if (p && !(e.fx || []).some(f => f.obj === 'soignants')) sw(p, 'personnage', 'soignants'); }
});
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('dessins précisés :', n);
