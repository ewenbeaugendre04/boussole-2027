/* Scènes espacées, 2e passe plus large (4,2 unités, situations seulement) (11/12/2026) : deux objets au sol ne se posent plus l'un sur l'autre (le bâtiment principal
   reste en place, les suivants s'écartent). Symboles, météo et étiquettes restent libres. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const LIBRE = new Set('label etiquette bulle panneau cadenas loupe pieces euro_flux fleche notation livret crypto canicule orage neige tempete secheresse inondation incendie smog satellite drapeau_ue frontiere cyberattaque thermometre facture billets urne achats_publics'.split(' '));
const MIN = 4.2, r1 = v => Math.round(v * 10) / 10;
let n = 0;
function espace(fx){
  const sol = [];
  fx.forEach(f => {
    if (LIBRE.has(f.obj) || f.anim === 'flow') return;
    for (let it = 0; it < 8; it++) {
      const near = sol.find(o => Math.hypot(o.x - f.x, (o.y - f.y) * 1.6) < MIN);
      if (!near) break;
      let dx = f.x - near.x, dy = (f.y - near.y) * 1.6, d = Math.hypot(dx, dy);
      if (d < .2) { dx = 1; dy = .6; d = Math.hypot(dx, dy); }
      f.x = r1(near.x + dx / d * (MIN + .2)); f.y = r1(near.y + dy / d * (MIN + .2) / 1.6);
      if (f.to) { f.to.x = r1(f.to.x + dx / d * .8); }
      n++;
    }
    sol.push(f);
  });
}
G.days.flatMap(d => d.events).forEach(e => { if (e.fx && (e.camera || {}).region !== 'outre_mer') espace(e.fx);  });
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('objets écartés :', n);
/* + v29_manche fx[5] descendu de 3 (sinon en mer) */
/* + v22_medicaments recomposé (pharmacie au centre, enfants et file d'attente écartés, camion qui arrive) */
