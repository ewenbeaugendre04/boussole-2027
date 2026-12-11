/* Situation « La France paie plus d'intérêts que l'Italie » : choix rendus concrets (on sait qui paie). Déjà appliqué. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const e = G.days.flatMap(d => d.events).find(e => e.id === 'n27_oat_italie');
const L = { a:'Couper 10 milliards dans les dépenses de l\'État', b:'Faire payer plus d\'impôts aux plus riches et aux grandes entreprises',
  c:'5 milliards d\'économies et 5 milliards d\'impôts en plus', d:'Ne rien changer et attendre la croissance' };
e.choices.forEach(c => { c.label = L[c.id]; });
const c = e.choices.find(c => c.id === 'c');
c.plus = 'L\'État dépense un peu moins et les plus aisés paient un peu plus : personne ne porte tout.';
c.minus = 'Les services publics et les plus aisés font chacun un effort, et les deux s\'en plaignent.';
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
