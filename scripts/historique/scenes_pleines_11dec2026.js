/* Scènes plus pleines (11/12/2026, « c'est vide ») : on double les personnes et véhicules
   à côté du premier, et on ajoute des passants devant les bâtiments seuls. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const GENS = ['personnage','foule','manifestants','file_attente','policiers','eleves','soignants','troupeau'];
const VEH = ['camion','ambulance','voiture','voiture_police','bus','tracteur','pieces','colis','conteneurs'];
const BAT = ['immeuble','ecole','hopital','mairie','usine','supermarche','commerce','ferme','maison','cabinet_medical','boulangerie','tribunal','commissariat','station_service','parlement'];
const r1 = v => Math.round(v * 10) / 10;
let n = 0;
for (const e of G.days.flatMap(d => d.events)) {
  const fx = e.fx || []; if (!fx.length) continue;
  const lastD = Math.max(...fx.map(f => f.delay || 0));
  const add = [];
  const dup = fx.filter(f => GENS.includes(f.obj) || VEH.includes(f.obj)).slice(0, 2);
  const off = [[3.2, 1.4], [-3.2, 1.8]];
  dup.forEach((f, i) => add.push({ obj:f.obj, x:r1(f.x + off[i][0]), y:r1(f.y + off[i][1]), anim:'appear', delay:r1(lastD + .3 + i * .3) }));
  if (!fx.some(f => GENS.includes(f.obj))) {
    const b = fx.find(f => BAT.includes(f.obj));
    if (b) add.push({ obj:b.obj === 'ecole' ? 'eleves' : b.obj === 'hopital' || b.obj === 'cabinet_medical' ? 'file_attente' : 'personnage', x:r1(b.x + 2.4), y:r1(b.y + 1.6), anim:'appear', delay:r1(lastD + .9) });
  }
  if (add.length) { e.fx = fx.concat(add); n += add.length; }
}
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('objets ajoutés :', n);
/* puis retiré les ajouts hors plateau ou en mer : v26_ukraine[4], v27_rue_aubagne[4], v27_mayotte_eau[5], v28_martinique_vie_chere[5] */
