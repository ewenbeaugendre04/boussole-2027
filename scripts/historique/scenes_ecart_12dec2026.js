/* (12/12/2026) Scènes : écarte les gros objets collés l'un sur l'autre (règle : 5 unités en x), et au plus 2 objets identiques.
   Les conséquences des choix qui visaient l'ancienne place suivent. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const ev = id => G.days.flatMap(d => d.events).find(e => e.id === id);
const PAIRS = [['v22_canicule_2003','ambulance'],['v35_dissuasion','parlement'],['n27_achats_publics','camion'],['v36_rearmement','soldats'],['v32_cse','foule'],
  ['v41_obtemperer','voiture_police'],['v29_manche','policiers'],['v29_manche','foule'],['v27_doubs_eau','camion_citerne'],['v28_sabotage_tgv','voiture_police'],['v22_mercosur','drapeau_ue']];
const big = f => !/^(etiquette|personnage|pieces|euro_flux|colis|fumee|flamme|cadenas|bulle|loupe|cyberattaque|smog|incendie|inondation|canicule|secheresse)/.test(f.obj);
for (const [id, obj] of PAIRS) { const e = ev(id); if (!e) continue;
  e.fx.filter(f => f.obj === obj).forEach(f => {
    const others = e.fx.filter(o => o !== f && big(o));
    const clash = o => Math.hypot(o.x - f.x, (o.y - f.y) * 1.5) < 4.5;
    if (!others.some(clash)) return;
    const ox = f.x, oy = f.y, cx = others.reduce((s, o) => s + o.x, 0) / (others.length || 1);
    let best = null; for (const dx of [5.5, -5.5, 7, -7]) { const nx = +(ox + (ox >= cx ? Math.abs(dx) : -Math.abs(dx)) * Math.sign(dx)).toFixed(1); f.x = nx; if (!others.some(clash)) { best = nx; break; } }
    if (best == null) f.x = +(ox + (ox >= cx ? 6 : -6)).toFixed(1);
    e.choices.forEach(c => (c.fx || []).forEach(g => { if (g.obj === f.obj && Math.hypot(g.x - ox, g.y - oy) < 1) { g.x = f.x; g.y = f.y; } }));
    console.log(id, obj, ox, '→', f.x);
  });
}
for (const [id, obj] of [['v22_gilets_jaunes','manifestants'],['v27_groupes_niveau','ecole'],['v22_fukushima','centrale_nucleaire'],['v43_voitures_fonction','voiture']]) {
  const e = ev(id); let n = 0; e.fx = e.fx.filter(f => f.obj !== obj || ++n <= 2); console.log(id, obj, 'gardés 2');
}
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
/* retouches à la main après l'écart automatique */
{ const G2 = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')(), E = id => G2.days.flatMap(d => d.events).find(e => e.id === id);
  const mv = (id, obj, x0, x, y) => { const e = E(id); [e.fx, ...e.choices.map(c => c.fx || [])].forEach(l => l.forEach(f => { if (f.obj === obj && Math.abs(f.x - x0) < .2) { f.x = x; f.y = y; } })); };
  mv('v29_manche', 'policiers', 39.2, 44, 11.6); mv('v29_manche', 'foule', 50.7, 51.5, 9.5);
  mv('v41_obtemperer', 'voiture_police', 89.4, 83.6, 80.4); mv('v36_rearmement', 'soldats', 84.5, 70.6, 19.2);
  fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G2, null, 1) + ';\n'); }
