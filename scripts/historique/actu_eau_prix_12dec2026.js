/* (12/12/2026) Deux situations d'actualité demandées par Ewen : la crise de l'eau en Guadeloupe (semaine 14)
   et la hausse annoncée des prix des produits de base (semaine 3). Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const eau = { id:'n27_guadeloupe_eau', kind:'banal', region:'outre_mer', sector:'sante',
  title:'En Guadeloupe, le robinet reste sec',
  simple:'En Guadeloupe, l\'eau est coupée à tour de rôle dans de nombreuses communes. Certaines familles n\'ont plus d\'eau au robinet depuis des mois et achètent des bouteilles.',
  expert:'Crise structurelle de l\'eau : réseau très fuyard, usines et réservoirs fragiles, manque de pluie ; « tours d\'eau » organisés par le syndicat public de l\'eau, pollution de certaines ressources.',
  context:'Une grande partie de l\'eau produite se perd dans des tuyaux anciens. La gestion a été confiée à un syndicat public unique, qui manque de moyens pour tout réparer.',
  real:{ date:'Année 2026', place:'Guadeloupe', fact:'Cette année, environ 40 % des usagers de Guadeloupe ont été soumis à des coupures d\'eau tournantes. En plein été, faute de pluie, le syndicat public de l\'eau a dû resserrer ses plannings de coupures, et le préfet a imposé des restrictions sur tout le territoire.',
    figures:'Environ 40 % des usagers concernés par les tours d\'eau ; des habitants privés d\'eau au robinet depuis plus d\'un an.',
    sources:[{ label:'Outremers 360 : « la galère des robinets à sec » en Guadeloupe', url:'https://outremers360.com/bassin-atlantique-appli/je-me-sacrifie-pour-acheter-de-leau-en-guadeloupe-la-galere-des-robinets-a-sec' },
      { label:'RCI : la Guadeloupe et la Martinique frappées par une double crise de l\'eau (22/07/2026)', url:'https://rci.fm/deuxiles/infos/Societe/La-Guadeloupe-et-la-Martinique-frappees-par-une-double-crise-de-leau-entre-secheresse' }] },
  camera:{ region:'outre_mer', x:20.6, y:79.2, zoom:2.6 },
  fx:[ { obj:'secheresse', x:20.2, y:78.6, anim:'appear' }, { obj:'foule', x:22.6, y:79.6, anim:'appear', delay:.3 },
    { obj:'camion_citerne', x:18.2, y:80, anim:'appear', delay:.6 }, { obj:'etiquette', x:20.6, y:76.4, anim:'appear', label:'Eau coupée à tour de rôle', delay:1 } ],
  choices:[
    { id:'a', label:'L\'État paie un grand plan de réparation des tuyaux', label_expert:'Plan d\'investissement de l\'État dans le réseau d\'eau potable', plus:'Moins de fuites : à terme, l\'eau revient au robinet.', minus:'Des travaux de plusieurs années, payés par tous les contribuables.', budget:-0.1, axes:{ eco:-1 }, ind:{ services:2, cohesion:1 }, budget_note:'Travaux financés par l\'État : le déficit augmente un peu (estimation du jeu).',
      fx:[ { obj:'chantier_grue', x:20.2, y:78.6, anim:'appear' } ] },
    { id:'b', label:'Distribuer de l\'eau gratuite aux familles privées d\'eau', label_expert:'Distribution d\'eau en bouteille et citernes aux foyers sans eau', plus:'Les familles ont de l\'eau potable tout de suite.', minus:'Ne règle pas les fuites ; coûteux et beaucoup de plastique.', budget:0, once:-0.05, axes:{ eco:-1 }, ind:{ cohesion:1, services:1 }, budget_note:'Achat et transport de l\'eau : le déficit augmente une fois, un peu (estimation du jeu).',
      fx:[ { obj:'camion_citerne', x:18.2, y:80, anim:'pulse' } ] },
    { id:'c', label:'Confier la gestion de l\'eau à une entreprise privée', label_expert:'Délégation de service public à un opérateur privé', plus:'Un opérateur qui a l\'expérience et les moyens de réparer.', minus:'La facture d\'eau risque d\'augmenter, et l\'État perd la main.', budget:0, axes:{ eco:2 }, ind:{ services:1, pouvoir_achat:-1 },
      fx:[ { obj:'usine', x:22.2, y:78.4, anim:'appear' } ] },
    { id:'d', label:'Rembourser les factures d\'eau quand le robinet est coupé', label_expert:'Abattement automatique de la facture en cas de coupure', plus:'Les usagers ne paient plus une eau qu\'ils n\'ont pas.', minus:'Moins de recettes pour le syndicat, qui a déjà peu de moyens pour réparer.', budget:-0.02, axes:{ eco:-1 }, ind:{ pouvoir_achat:1, services:-1 }, budget_note:'L\'État compense en partie le syndicat : le déficit augmente très peu (estimation du jeu).',
      fx:[ { obj:'pieces', x:20.6, y:79.2, anim:'rise' } ] } ] };
const prix = { id:'n27_prix_base', kind:'banal', region:'national', sector:'salaires',
  title:'Les prix des produits de base vont remonter',
  simple:'L\'énergie a beaucoup augmenté cette année. Les industriels veulent répercuter ces coûts : les prix des pâtes, du lait ou du café pourraient monter dans les prochains mois.',
  expert:'Négociations commerciales annuelles entre industriels et grande distribution ; hausse des coûts de l\'énergie et recul de certaines récoltes après la canicule ; risque de reprise de l\'inflation alimentaire.',
  context:'Chaque hiver, industriels et supermarchés négocient les prix de l\'année suivante. Les hausses obtenues arrivent ensuite en rayon.',
  real:{ date:'Novembre 2026', place:'France', fact:'Selon l\'indice de l\'association de consommateurs UFC-Que Choisir, l\'inflation a atteint 3,2 % sur un an, portée par l\'énergie. Les prix de l\'alimentation restaient stables, mais l\'association s\'attend à des hausses en rayon après les négociations commerciales de l\'hiver.',
    figures:'Inflation à +3,2 % sur un an (+3,9 % le mois précédent) selon l\'indice de l\'association ; reprise possible de 4 à 5 % des prix alimentaires selon ses projections.',
    sources:[{ label:'UFC-Que Choisir : pourquoi les prix alimentaires devraient repartir à la hausse', url:'https://www.quechoisir.org/actualite-inflation-pourquoi-les-prix-alimentaires-devraient-repartir-a-la-hausse-n176074/' }] },
  camera:{ region:'national', x:52, y:25, zoom:2.2 },
  fx:[ { obj:'supermarche', x:52, y:25, anim:'pulse' }, { obj:'caddie', x:46.6, y:26.4, anim:'appear', delay:.4 },
    { obj:'etiquette', x:52, y:20.6, anim:'appear', label:'Prix en hausse', delay:.9 }, { obj:'personnage', x:57.4, y:26.6, anim:'appear', delay:1.2 } ],
  choices:[
    { id:'a', label:'Bloquer pendant un an les prix d\'un panier de 50 produits', label_expert:'Encadrement temporaire des prix d\'un panier de produits de première nécessité', plus:'Les prix de base ne bougent plus pour les ménages.', minus:'Les industriels peuvent réduire l\'offre ou monter les prix des autres produits.', budget:0, axes:{ eco:-2 }, ind:{ pouvoir_achat:2, emploi:-1 },
      fx:[ { obj:'etiquette', x:52, y:20.6, anim:'appear', label:'Prix bloqués' } ] },
    { id:'b', label:'Verser un chèque alimentation aux ménages modestes', label_expert:'Chèque alimentaire ciblé sur les foyers à faibles revenus', plus:'Une aide directe pour ceux qui en ont le plus besoin.', minus:'Coûte cher à l\'État et ne freine pas la hausse des prix.', budget:-1.5, axes:{ eco:-1 }, ind:{ pouvoir_achat:2, cohesion:1 }, budget_note:'Un chèque pour plusieurs millions de foyers : le déficit augmente (estimation du jeu).',
      fx:[ { obj:'pieces', x:57.4, y:24, anim:'rise' } ] },
    { id:'c', label:'Contrôler les marges des industriels et des supermarchés', label_expert:'Renforcement des contrôles de marges et publicité des hausses demandées', plus:'Les hausses injustifiées sont repérées et rendues publiques.', minus:'Effet limité si les coûts ont vraiment augmenté.', budget:-0.01, axes:{ eco:-1 }, ind:{ pouvoir_achat:1 }, budget_note:'Quelques contrôleurs en plus : coût très faible (estimation du jeu).',
      fx:[ { obj:'loupe', x:52, y:22.6, anim:'appear' } ] },
    { id:'d', label:'Laisser faire la concurrence entre magasins', label_expert:'Pas d\'intervention : confiance dans la concurrence entre enseignes', plus:'Pas de dépense publique, les prix restent libres.', minus:'Les ménages modestes subissent la hausse.', budget:0, axes:{ eco:2 }, ind:{ pouvoir_achat:-1 },
      fx:[ { obj:'caddie', x:46.6, y:26.4, anim:'pulse' } ] } ] };
const ins = (w, e) => { const d = G.days[w - 1]; if (!d.events.some(x => x.id === e.id)) d.events.push(e); };
ins(3, prix); ins(14, eau);
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
/* retouche : la scène de la Guadeloupe descend sur l'île (elle se posait au bord de l'encadré), le caddie s'écarte du supermarché */
{ const G2 = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')(), E = id => G2.days.flatMap(d => d.events).find(e => e.id === id);
  const g = E('n27_guadeloupe_eau'); [g.camera, ...g.fx, ...g.choices.flatMap(c => c.fx)].forEach(f => { f.y = +(f.y + 5.5).toFixed(1); });
  const p = E('n27_prix_base'); [...p.fx, ...p.choices.flatMap(c => c.fx)].forEach(f => { if (f.obj === 'caddie') f.x = 44.6; });
  fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G2, null, 1) + ';\n'); }
