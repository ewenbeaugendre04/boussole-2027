/* (12/12/2026) Afrique de l'Ouest : la scène montre le retour en France (base d'Istres, soldats à Toulon) au lieu d'une « Afrique » posée
   au milieu de la France. Bitcoin : une vraie pièce ₿ étiquetée, l'or à côté, et chaque choix montre la bonne pièce. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const E = {}; G.days.flatMap(d => d.events).forEach(e => { E[e.id] = e; });
const a = E.v37_afrique;
a.camera = { region:'paca', x:71, y:79, zoom:2 };
a.fx = [ { obj:'avion_chasse', x:68, y:91, anim:'move', to:{ x:67.6, y:78.6 } }, { obj:'etiquette', x:70.4, y:74.4, anim:'appear', label:'Retour des soldats', delay:.5 },
  { obj:'soldats', x:73, y:80.2, anim:'appear', delay:1 }, { obj:'char', x:76.4, y:79.4, anim:'appear', delay:1.4 } ];
a.choices[0].fx = [ { obj:'etiquette', x:70.4, y:74.4, anim:'grow', label:'Partenariat' } ];
a.choices[1].fx = [ { obj:'avion_chasse', x:68, y:78, anim:'move', to:{ x:72, y:60 } } ];
a.choices[2].fx = [ { obj:'soldats', x:73, y:80.2, anim:'pulse' } ];
a.choices[3].fx = [ { obj:'euro_flux', x:70, y:78, anim:'flow', to:{ x:66, y:92 } } ];
const b = E.v41_or_bitcoin;
b.fx = [ { obj:'cadenas', x:52, y:45, anim:'pulse', label:'Réserves de l\'État' }, { obj:'crypto', x:58.6, y:47.6, anim:'appear', delay:.4, label:'Bitcoin' },
  { obj:'pieces', x:45.6, y:47.4, anim:'appear', delay:.7, label:'Or' }, { obj:'personnage', x:52.4, y:50.6, anim:'appear', delay:1.2 } ];
b.choices[0].fx = [ { obj:'crypto', x:58.6, y:47.6, anim:'pulse' } ];
b.choices[1].fx = [ { obj:'pieces', x:45.6, y:47.4, anim:'pulse' } ];
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
/* + check_data : avions, drones, flux d'argent et satellites peuvent partir de la mer */
