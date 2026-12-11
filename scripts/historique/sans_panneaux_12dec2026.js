/* Les panneaux (poteau devenu barre noire la nuit, texte affiché ailleurs) deviennent des étiquettes (12/12/2026).
   + émeutes simplifiées. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
let n = 0;
const fix = l => (l || []).forEach(f => { if (f.obj === 'panneau') { f.obj = 'etiquette'; if (f.anim !== 'blink') f.anim = 'appear'; n++; } });
G.days.flatMap(d => d.events).forEach(e => { fix(e.fx); (e.choices || []).forEach(c => fix(c.fx)); });
(G.programs || []).forEach(p => { fix(p.fx); (p.later || []).forEach(l => fix(l.fx)); });
const e = G.days.flatMap(d => d.events).find(e => e.id === 'v22_emeutes');
e.fx = [ { obj:'mairie', x:52, y:24.4, anim:'shake' }, { obj:'etiquette', x:52, y:19.6, anim:'appear', label:'Plusieurs nuits de violences', delay:.4 },
  { obj:'voiture', x:46.4, y:24.8, anim:'smoke', delay:.7 }, { obj:'voiture_police', x:59, y:28.4, anim:'move', to:{ x:56.6, y:26.4 }, delay:1 },
  { obj:'foule', x:47.6, y:28, anim:'appear', delay:1.4 } ];
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('panneaux remplacés :', n);
/* + charbon (v41_charbon) : vraie centrale à charbon, plus d'éolienne ni d'usine */
