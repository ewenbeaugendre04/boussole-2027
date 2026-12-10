/* Premières semaines plus immersives (demande d'Ewen) : des situations fortes au début, les plus techniques plus tard.
   Les rappels (« recall ») restent toujours après la situation qu'ils rappellent. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const where = id => { for(let i = 0; i < G.days.length; i++){ const j = G.days[i].events.findIndex(e => e.id === id); if(j >= 0) return [i, j]; } throw id; };
function swap(a, b){ const [ia, ja] = where(a), [ib, jb] = where(b); const ea = G.days[ia].events[ja]; G.days[ia].events[ja] = G.days[ib].events[jb]; G.days[ib].events[jb] = ea; }
/* échanges entre situations de même type (grande décision avec grande décision, situation courante avec situation courante) */
swap('n27_oat_italie', 'v22_gilets_jaunes');   /* semaine 1 : les gilets jaunes ; l'écart avec l'Italie en semaine 2 (avant l'effort budgétaire qui le rappelle) */
swap('v25_train_nuit', 'v25_notre_dame');      /* semaine 2 : l'incendie de Notre-Dame */
swap('v27_canicule_2019', 'v25_vache_folle');  /* semaine 2 : la crise de la vache folle (au lieu d'une 2e canicule) */
swap('v44_detenus_frais', 'v26_brexit_peche'); /* semaine 3 : les pêcheurs privés d'eaux britanniques */
/* contrôle : chaque rappel vient après la situation rappelée */
const pos = {}; G.days.forEach((d, i) => d.events.forEach((e, j) => pos[e.id] = i * 10 + j));
G.days.forEach(d => d.events.forEach(e => (e.recall || []).forEach(r => { if(pos[r.event] >= pos[e.id]) throw 'rappel avant : ' + e.id + ' <- ' + r.event; })));
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log(G.days.slice(0, 4).map((d, i) => (i + 1) + ' : ' + d.events.map(e => e.id).join(', ')).join('\n'));
