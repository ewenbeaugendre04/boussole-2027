/* (12/12/2026) Alstom-Siemens : la scène se passe à l'usine de Belfort (81 ; 35,7), le TGV est posé à côté au lieu de rouler
   (il sautait des rails vers le haut au départ), Bruxelles n'est plus posé hors carte. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const e = G.days.flatMap(d => d.events).find(e => e.id === 'v27_alstom');
e.camera = { region:'bourgogne_franche_comte', x:78.5, y:34.5, zoom:2.2 };
e.fx = [ { obj:'usine', x:80.4, y:35.6, anim:'pulse', label:'Usine de trains' }, { obj:'tgv', x:74.4, y:35.2, anim:'appear', delay:.4 },
  { obj:'drapeau_ue', x:84.4, y:33.4, anim:'pulse', delay:.7 }, { obj:'etiquette', x:79, y:30.2, anim:'appear', label:'Fusion refusée par Bruxelles', delay:1 },
  { obj:'personnage', x:77.4, y:38.6, anim:'appear', delay:1.4 } ];
e.choices[0].fx = [ { obj:'tgv', x:74.4, y:35.2, anim:'pulse' } ];
e.choices[1].fx = [ { obj:'drapeau_ue', x:84.4, y:33.4, anim:'pulse' } ];
e.choices[2].fx = [ { obj:'pieces', x:80.4, y:33.6, anim:'rise' }, { obj:'usine', x:80.4, y:35.6, anim:'pulse' } ];
e.choices[3].fx = [ { obj:'tgv', x:74.4, y:35.2, anim:'pulse' }, { obj:'usine', x:80.4, y:35.6, anim:'pulse' } ];
e.choices[4].fx = [ { obj:'pieces', x:80.4, y:33.6, anim:'rise' } ];
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
