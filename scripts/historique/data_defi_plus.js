/* Défi du jour : 30 questions de plus (faits déjà sourcés dans les situations). Relançable (n'ajoute pas deux fois). */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const Q = (q, a, ok, ex, ev) => ({ q, a, ok, ex, ev });
const ADD = [
 Q('Combien l\'État prévoit-il d\'emprunter sur les marchés en 2027 ?', ['Environ 180 Md€', 'Environ 260 Md€', 'Environ 340 Md€', 'Environ 450 Md€'], 2, 'Environ 340 milliards d\'euros d\'emprunts prévus.', 'n27_oat_italie'),
 Q('Combien de temps a duré le vol des bijoux au Louvre ?', ['Moins de 7 minutes', 'Environ 20 minutes', 'Environ 45 minutes', 'Plus d\'une heure'], 0, 'Moins de 7 minutes, pour un préjudice estimé à 88 M€.', 'v22_louvre'),
 Q('Combien de dons Notre-Dame de Paris a-t-elle reçus pour sa reconstruction ?', ['Environ 320 M€', 'Environ 560 M€', 'Environ 846 M€', 'Environ 1,4 Md€'], 2, '846 M€ de dons, venus d\'environ 340 000 donateurs de 150 pays.', 'v25_notre_dame'),
 Q('Combien de personnes la fuite de données de France Travail a-t-elle pu toucher ?', ['Jusqu\'à 4 millions', 'Jusqu\'à 12 millions', 'Jusqu\'à 25 millions', 'Jusqu\'à 43 millions'], 3, 'Jusqu\'à 43 millions de personnes potentiellement concernées.', 'v28_france_travail_cyber'),
 Q('Quel prix garanti est prévu pour l\'électricité des six premiers EPR2 ?', ['Au plus 60 €/MWh', 'Au plus 80 €/MWh', 'Au plus 100 €/MWh', 'Au plus 140 €/MWh'], 2, 'Un prix plafonné à 100 €/MWh sur 40 ans.', 'v43_epr2_bruxelles'),
 Q('Combien d\'Ukrainiens sont arrivés en France après l\'invasion russe ?', ['Environ 40 000', 'Environ 75 000', 'Environ 115 000', 'Environ 300 000'], 2, 'Environ 115 000 personnes, surtout des femmes et des enfants.', 'v26_ukraine'),
 Q('Combien de signalements de ruptures de médicaments en un an ?', ['Environ 1 200', 'Environ 2 900', 'Environ 4 900', 'Environ 9 800'], 2, '4 925 signalements, 30 % de plus que l\'année précédente.', 'v22_medicaments'),
 Q('Que comprend la « flat tax » de 31,4 % sur les revenus du capital ?', ['31,4 % d\'impôt seulement', '12,8 % d\'impôt + 18,6 % de prélèvements sociaux', '20 % d\'impôt + 11,4 % de prélèvements sociaux', '18,6 % d\'impôt + 12,8 % de prélèvements sociaux'], 1, '12,8 % d\'impôt sur le revenu et 18,6 % de prélèvements sociaux.', 'v41_flat_tax'),
 Q('Combien ont coûté aux assureurs les émeutes qui ont suivi la mort d\'un adolescent à Nanterre ?', ['Environ 120 M€', 'Environ 300 M€', 'Environ 650 M€', 'Environ 1,9 Md€'], 2, 'Environ 650 M€, pour 11 300 sinistres.', 'v22_emeutes'),
 Q('Combien de militaires compte l\'opération Sentinelle en temps normal ?', ['Environ 800', 'Environ 3 000', 'Environ 10 000', 'Environ 25 000'], 1, 'Environ 3 000 militaires en temps normal.', 'v26_vigipirate'),
 Q('Combien de boîtes de lait infantile ont été rappelées dans l\'affaire Lactalis ?', ['Environ 800 000', 'Environ 3 millions', 'Plus de 12 millions', 'Plus de 40 millions'], 2, 'Plus de 12 millions de boîtes, dans plus de 80 pays.', 'v27_lactalis'),
 Q('À combien est valorisée l\'entreprise française d\'intelligence artificielle Mistral ?', ['Plus de 3 Md€', 'Plus de 9 Md€', 'Plus de 21 Md€', 'Plus de 60 Md€'], 2, 'Plus de 21 milliards d\'euros.', 'v41_mistral'),
 Q('D\'où venaient environ 80 % des graines de moutarde utilisées en France ?', ['De l\'Inde', 'Du Canada', 'De l\'Ukraine', 'Des États-Unis'], 1, 'Du Canada, où une sécheresse a divisé la récolte par deux.', 'v27_moutarde'),
 Q('Combien coûtent aujourd\'hui les frais d\'inscription en licence à l\'université ?', ['78 €', '178 €', '378 €', '900 €'], 1, '178 € par an ; une proposition parlait de 900 €.', 'v32_universite'),
 Q('Combien de tonnes d\'or la Banque de France détient-elle ?', ['Environ 600 t', 'Environ 1 200 t', 'Environ 2 400 t', 'Environ 8 100 t'], 2, 'Environ 2 400 tonnes.', 'v41_or_bitcoin'),
 Q('Combien de morts la tempête Xynthia a-t-elle causés en France ?', ['12', '29', '47', '112'], 2, '47 morts, dont 29 à La Faute-sur-Mer.', 'v22_xynthia'),
 Q('Quelle part des départs de feu de forêt est d\'origine humaine ?', ['Un sur quatre', 'Un sur deux', 'Trois sur quatre', 'Neuf sur dix'], 3, 'Neuf départs de feu sur dix sont d\'origine humaine.', 'v38_incendies'),
 Q('Combien de mètres carrés de bureaux sont vides en Île-de-France ?', ['Environ 0,8 million', 'Environ 2 millions', 'Environ 4,5 millions', 'Environ 11 millions'], 2, '4,5 millions de m² de bureaux vacants.', 'v41_bureaux'),
 Q('Combien de niches fiscales existe-t-il à peu près ?', ['Environ 90', 'Environ 200', 'Près de 470', 'Plus de 1 500'], 2, 'Près de 470 niches fiscales.', 'n27_tv_tva'),
 Q('Combien de manifestants le premier jour de la grande grève contre la réforme des retraites (selon le ministère) ?', ['Environ 250 000', 'Environ 500 000', 'Plus de 800 000', 'Plus de 2 millions'], 2, 'Plus de 800 000 selon le ministère de l\'Intérieur.', 'v27_greve_retraites'),
 Q('Combien a coûté la crise de 2024 en Nouvelle-Calédonie selon le gouvernement local ?', ['Environ 400 M€', 'Environ 1 Md€', 'Environ 2,2 Md€', 'Environ 6 Md€'], 2, 'Environ 2,2 milliards ; 700 entreprises touchées.', 'v22_caledonie'),
 Q('Combien d\'ingénieurs sont partis à l\'étranger après leurs études en dix ans ?', ['Environ 8 000', 'Environ 18 000', 'Environ 40 000', 'Environ 120 000'], 2, 'Environ 40 000 ingénieurs.', 'v41_cerveaux'),
 Q('Combien de chats et de chiens abandonnés en plus en un an selon l\'étude citée ?', ['+5 %', '+11 %', '+20,8 %', '+42 %'], 2, '+20,8 % en un an.', 'v37_animaux'),
 Q('Quel est le budget de la Défense (hors pensions) ?', ['Environ 32 Md€', 'Environ 44 Md€', 'Environ 57 Md€', 'Environ 80 Md€'], 2, '57,1 milliards d\'euros hors pensions.', 'v36_rearmement'),
 Q('Combien de traversées réussies de la Manche en petit bateau sur un an ?', ['Environ 9 000', 'Environ 22 000', 'Environ 41 000', 'Environ 90 000'], 2, '41 472 traversées ; au moins 29 morts en mer.', 'v29_manche'),
 Q('Combien d\'IVG ont lieu chaque année en France ?', ['Environ 90 000', 'Environ 160 000', 'Environ 250 000', 'Environ 410 000'], 2, 'Environ 250 000 par an.', 'v41_ivg'),
 Q('Quelle part des actifs travaille le dimanche ?', ['Environ 8 %', 'Environ 15 %', 'Environ 23,5 %', 'Environ 38 %'], 2, '23,5 % des actifs.', 'v33_dimanche'),
 Q('Combien de refus d\'obtempérer par jour en moyenne ?', ['Environ 12', 'Environ 35', 'Environ 77', 'Environ 190'], 2, 'Environ 77 par jour, dont 22 % aggravés.', 'v41_obtemperer'),
 Q('Combien la France exporte-t-elle de vin vers les États-Unis chaque année ?', ['Environ 0,6 Md€', 'Environ 1,3 Md€', 'Environ 2,4 Md€', 'Environ 5 Md€'], 2, 'Environ 2,4 milliards de vin et 1,5 milliard de spiritueux.', 'v34_douanes'),
 Q('Combien de ménages ont été expulsés avec la force publique en un an ?', ['Environ 6 000', 'Environ 14 000', 'Environ 30 500', 'Environ 80 000'], 2, 'Environ 30 500 ménages.', 'v38_expulsions')
];
const have = new Set(G.daily.map(q => q.q));
ADD.forEach(q => { if(!have.has(q.q)) G.daily.push(q); });
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log(G.daily.length, 'questions');
