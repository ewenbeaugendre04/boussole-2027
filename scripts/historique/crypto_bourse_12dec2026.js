/* (12/12/2026) La pièce crypto devient une pièce ₿ dessinée en SVG (le gros rond violet n'était pas compris) ; nouvel objet « bourse »
   (écran de cours qui monte) pour l'épargne en actions. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const E = {}; G.days.flatMap(d => d.events).forEach(e => { E[e.id] = e; });
E.v41_flat_tax.fx.forEach(f => { if (f.obj === 'immeuble') f.obj = 'bourse'; });
E.n27_crypto.fx.forEach(f => { if (f.obj === 'antenne') f.obj = 'bourse'; });
if (E.v41_or_bitcoin) [E.v41_or_bitcoin.fx || [], ...E.v41_or_bitcoin.choices.map(c => c.fx || [])].forEach(l => l.forEach(f => { if (f.obj === 'pieces' && !l.some(x => x.obj === 'crypto')) { f.obj = 'crypto'; } }));
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
