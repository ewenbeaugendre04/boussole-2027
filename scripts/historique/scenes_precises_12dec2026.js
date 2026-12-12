/* (12/12/2026) Scènes trop génériques (pièces et passants en double) : les doublons deviennent des objets propres au sujet.
   Nombre d'exemplaires d'un même objet ramené à 2 (count et répétitions dans un même choix). Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const E = id => G.days.flatMap(d => d.events).find(e => e.id === id);
const SPEC = {
  v25_notre_dame:['billets', 'file_attente'], n27_effort_43:['notation', 'billets'], n27_campagnes:['billets', 'bulle'], v41_flat_tax:['livret', 'billets'],
  n27_charge_dette:['notation', 'billets'], n27_niches:['facture', 'tour_bureaux'], n27_tv_tva:['facture', 'billets'], n27_gel_pensions:['livret', 'facture'],
  v41_convention_fp:['urne', 'bulle'], n27_point_indice:['hopital', 'soignants'], n27_loi_speciale:['facture', 'billets'], n27_ruptures:['tour_bureaux', 'billets'],
  v41_holdings:['loupe', 'billets'], n27_abattement:['livret', 'facture'], v41_fraude_cpf:['cadenas', 'facture'], n27_retraites_suspension:['parlement', 'livret'],
  v44_budget_sans_vote:['urne', 'facture'], v41_exil:['valise', 'billets'], n27_boule_neige:['notation', 'billets'], v28_martinique_vie_chere:['caddie', 'facture'],
  v32_cse:['tour_bureaux'], v33_dimanche:['caddie'], v28_arcelor_dunkerque:['camion'], v22_boulangerie:['caddie'] };
const GEN = /^(pieces|personnage|foule|manifestants)$/;
for (const [id, list] of Object.entries(SPEC)) { const e = E(id); if (!e) continue; const seen = {}, rep = list.slice();
  e.fx.forEach(f => { if (!GEN.test(f.obj)) return; seen[f.obj] = (seen[f.obj] || 0) + 1; if (seen[f.obj] > 1 && rep.length) { const o = f.obj; f.obj = rep.shift(); if (f.anim === 'rise') f.anim = 'appear'; delete f.count;
    e.choices.forEach(c => (c.fx || []).forEach(g => { if (g.obj === o && Math.hypot(g.x - f.x, g.y - f.y) < .5) g.obj = f.obj; })); } }); }
/* « une taxe de quelques euros sur les petits colis » : pas de foule */
{ const e = E('v36_colis'); e.fx.forEach(f => { if (f.obj === 'foule') f.obj = 'douane'; }); }
/* jamais plus de 2 exemplaires d'un même objet (sauf champs, forêts, vignes) */
let n = 0;
G.days.flatMap(d => d.events).forEach(e => [e.fx || [], ...e.choices.map(c => c.fx || [])].forEach(l => {
  l.forEach(f => { if (+f.count > 2 && !/^(champ|foret|vignes)$/.test(f.obj)) { f.count = 2; n++; } });
  const cnt = {}; for (let i = l.length - 1; i >= 0; i--) { /* garde les 2 premiers */ }
  const keep = []; l.forEach(f => { cnt[f.obj] = (cnt[f.obj] || 0) + 1; if (cnt[f.obj] <= 2 || /^(champ|foret|vignes|etiquette)$/.test(f.obj)) keep.push(f); else n++; });
  l.splice(0, l.length, ...keep); }));
console.log('réductions', n);
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
{ const G2 = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')(), E2 = id => G2.days.flatMap(d => d.events).find(e => e.id === id);
  E2('n27_campagnes').fx.forEach(f => { if (f.obj === 'bulle' && !f.label) f.label = 'Qui rembourse ?'; });
  E2('v41_convention_fp').fx.forEach(f => { if (f.obj === 'bulle' && !f.label) f.label = 'Nos pistes'; });
  fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G2, null, 1) + ';\n'); }
