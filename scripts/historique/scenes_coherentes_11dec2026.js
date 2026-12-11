/* Scènes cohérentes (11/12/2026) : le dessin correspond au sujet (piscine pour les piscines, musée pour le Louvre,
   pharmacie pour les médicaments, bassine pour Sainte-Soline…). Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const E = {}; G.days.flatMap(d => d.events).forEach(e => { E[e.id] = e; });
const R = [
 ['v27_piscines','immeuble','piscine'], ['v22_louvre','parlement','musee'], ['v25_notre_dame','chantier_grue','cathedrale'],
 ['v22_medicaments','commerce','pharmacie'], ['v37_medicaments','cabinet_medical','pharmacie'], ['v22_seine','loupe','parasols'],
 ['v34_tabac','panneau','parasols'], ['v27_sainte_soline','barrage','bassine'], ['v41_librairies','commerce','librairie'],
 ['v27_carburant','usine','station_service'], ['v35_aeroport','train','drone'], ['v41_takata','chantier_grue','usine'], ['v41_takata','train','file_attente'],
 ['v29_a13','train','camion'], ['v31_permis','train','personnage'], ['v28_zfe_strasbourg','train','tram'], ['v22_aude','avion','canadair'],
 ['v38_incendies','voiture_police','pompiers'], ['v27_lubrizol','troupeau','pompiers'], ['v22_canicule_2003','immeuble','ehpad'],
 ['v26_crous','ecole','universite'], ['v32_universite','ecole','universite'], ['v27_parcoursup','ecole','universite'], ['v41_cerveaux','ecole','universite'],
 ['v27_doubs_eau','camion','camion_citerne'], ['v27_mayotte_eau','camion','camion_citerne'], ['v26_grand_froid','fleche','thermometre'],
 ['v22_bouclier','euro_flux','facture'], ['v34_douanes','ferme','vignes'], ['v41_ia_emploi','immeuble','tour_bureaux'], ['v41_bureaux','immeuble','tour_bureaux'],
 ['v26_vigipirate','train','soldats'], ['v36_rearmement','personnage','soldats'], ['v35_drones','satellite','drone'], ['n27_campagnes','bulle','urne'],
 ['v34_periscolaire','panneau','stade'], ['v27_sambuy','maison','chalet'], ['v33_titres','commerce','caddie'], ['v30_cafe','file_attente','caddie'],
 ['v26_pollution_lyon','personnage','smog'], ['v27_algues_vertes','etiquette','parasols'], ['v41_charbon','centrale_gaz','centrale_gaz'],
];
let n = 0;
for (const [id, a, b] of R) {
  const e = E[id]; if (!e) throw 'introuvable ' + id;
  const hit = e.fx.filter(f => f.obj === a && !f.text);
  if (!hit.length) { console.log('rien à remplacer :', id, a); continue; }
  hit.forEach(f => { f.obj = b; if (b === 'canadair' || b === 'drone') f.anim = f.anim === 'appear' ? 'move' : f.anim; n++; });
}
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('dessins remplacés :', n);
