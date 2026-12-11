/* Défi du jour : dates ou précisions dans les questions qui en avaient besoin (11/12/2026). Déjà appliqué. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')(), D = G.daily;
const R = {
  4:'Quel est le plafond du Livret A (décembre 2026) ?',
  5:'Combien coûtent chaque année les niches fiscales (réductions et exonérations d\'impôts), selon la Cour des comptes en novembre 2026 ?',
  7:'Combien d\'élèves en moins sont attendus à la rentrée 2027 ?',
  8:'Combien coûteraient les six premiers réacteurs nucléaires EPR2 (euros constants, chiffre de décembre 2026) ?',
  9:'Combien de réacteurs EPR2 le programme nucléaire compte-t-il depuis l\'annonce du 8 décembre 2026 ?',
  10:'Combien a coûté la construction du réacteur de Flamanville selon la Cour des comptes (rapport de janvier 2025) ?',
  13:'Combien de foyers la tempête Ciarán (novembre 2023) a-t-elle privés d\'électricité ?',
  16:'Combien coûte chaque année l\'abattement de 10 % sur les pensions des retraités (projet de budget 2027) ?',
  17:'Combien ont coûté les boucliers sur l\'électricité et le gaz en 2022 et 2023 (coût net) ?',
  18:'Quel déficit public la crise du Covid a-t-elle provoqué en 2020 ?',
  19:'Combien de personnes ont été évacuées à Marseille après l\'effondrement de la rue d\'Aubagne (novembre 2018) ?',
  20:'Combien d\'hectares a brûlé le grand incendie de l\'Aude (août 2025) ?',
  21:'Combien de candidats se sont inscrits lors de la première session de Parcoursup, en 2018 ?',
  22:'Combien de patients sont concernés par les 151 territoires en manque de médecins (carte de juin 2025) ?',
  23:'Quel est le coût estimé du cyclone Chido à Mayotte (décembre 2024) ?',
  25:'Combien de pays reconnaissent l\'État de Palestine à l\'ONU (septembre 2025) ?',
  26:'Combien de voyageurs ont été touchés par les sabotages des lignes à grande vitesse, la veille des Jeux de Paris (juillet 2024) ?',
  30:'Quelle note l\'agence Moody\'s donne-t-elle à la dette française (fin 2026) ?',
  31:'Combien d\'échantillons d\'œufs dépassaient la norme européenne sur les PFAS dans l\'étude de 2023 ?',
  33:'Combien de temps a duré le vol des bijoux au Louvre (octobre 2025) ?',
  34:'Combien de dons Notre-Dame de Paris a-t-elle reçus pour sa reconstruction après l\'incendie d\'avril 2019 ?',
  35:'Combien de personnes la fuite de données de France Travail (mars 2024) a-t-elle pu toucher ?',
  37:'Combien d\'Ukrainiens sont arrivés en France après l\'invasion russe de février 2022 ?',
  38:'Combien de signalements de ruptures de médicaments en 2023 ?',
  40:'Combien ont coûté aux assureurs les émeutes qui ont suivi la mort d\'un adolescent à Nanterre (juin 2023) ?',
  42:'Combien de boîtes de lait infantile ont été rappelées dans l\'affaire Lactalis (fin 2017) ?',
  43:'À combien est valorisée l\'entreprise française d\'intelligence artificielle Mistral (septembre 2026) ?',
  44:'D\'où venaient environ 80 % des graines de moutarde utilisées en France lors de la pénurie de 2022 ?',
  47:'Combien de morts la tempête Xynthia (février 2010) a-t-elle causés en France ?',
  51:'Combien de manifestants le 5 décembre 2019, premier jour de la grande grève contre la réforme des retraites (selon le ministère) ?',
  54:'Combien de chats et de chiens abandonnés en plus en un an (bilan de l\'été 2026) ?',
  56:'Combien de traversées réussies de la Manche en petit bateau en 2025 ?',
  59:'Combien de refus d\'obtempérer par jour en moyenne en 2025 ?',
  61:'Combien de ménages ont été expulsés avec la force publique en 2025 ?' };
const AVANT = { 51:'Combien de manifestants le premier jour', 13:'tempête Ciarán', 47:'Xynthia', 26:'sabotages' };
for (const [i, txt] of Object.entries(R)) {
  if (AVANT[i] && !D[i].q.includes(AVANT[i])) throw 'question déplacée ' + i;
  D[i].q = txt;
}
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('questions précisées :', Object.keys(R).length);
