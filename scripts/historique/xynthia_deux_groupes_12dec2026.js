/* (12/12/2026) Xynthia : la question 1 n'avait qu'une réponse. Rachat des maisons exposées = tout de suite (comme en 2010),
   toutes les combinaisons court + long sont permises. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const e = G.days.flatMap(d => d.events).find(e => e.id === 'v22_xynthia');
const T = { a:'court', d:'court', b:'long', c:'long', e:'long' };
e.choices.forEach(c => c.terme = T[c.id]);
e.multi.pairs = ['a','d'].flatMap(x => ['b','c','e'].map(y => [x, y]));
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
