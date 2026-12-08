/* Défi du jour : une question par jour, tirée des faits réels du jeu (chaque question renvoie à la situation qui la source).
   GAME.daily = [{ q, a:[...], ok:index, ex, ev }]. Relançable (remplace). */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const Q = (q, a, ok, ex, ev) => ({ q, a, ok, ex, ev });
G.daily = [
 Q('À combien s\'élève la dette publique de la France (fin du 2e trimestre 2026) ?', ['Environ 1 600 Md€', 'Environ 3 600 Md€', 'Environ 6 000 Md€'], 1, '3 595,5 milliards d\'euros, soit 119 % de la richesse produite en un an (Insee).', 'n27_effort_43'),
 Q('Combien l\'État devrait-il payer d\'intérêts sur sa dette en 2027 ?', ['Environ 9 Md€', 'Environ 91 Md€', 'Environ 300 Md€'], 1, 'Environ 91 milliards, contre 79 l\'année précédente.', 'n27_charge_dette'),
 Q('Quel déficit public le projet de budget 2027 vise-t-il ?', ['3 % du PIB', '5 % du PIB', '8 % du PIB'], 1, '5 % de la richesse produite, contre 5,4 % attendus pour 2026.', 'n27_effort_43'),
 Q('Quel est le taux du Livret A depuis le 1er août 2026 ?', ['0,5 %', '1,7 %', '3 %'], 1, '1,7 %. Avec l\'inflation récente, la formule pourrait le faire monter au prochain changement.', 'n27_livret_taux'),
 Q('Quel est le plafond actuel du Livret A ?', ['10 000 €', '22 950 €', '100 000 €'], 1, '22 950 €. Relever ce plafond fait débat.', 'n27_livret_plafond'),
 Q('Combien coûtent chaque année les niches fiscales (réductions et exonérations d\'impôts) ?', ['Environ 9 Md€', 'Plus de 91 Md€', 'Environ 500 Md€'], 1, 'Plus de 91 milliards par an ; 15 niches font plus de la moitié du coût.', 'n27_niches'),
 Q('Combien d\'agents publics sont payés selon le « point d\'indice » ?', ['570 000', '5,7 millions', '57 millions'], 1, 'Environ 5,7 millions. Augmenter le point de 1 % coûte environ 2,4 milliards.', 'n27_point_indice'),
 Q('Combien d\'élèves en moins sont attendus à la prochaine rentrée ?', ['18 000', '180 000', '1,8 million'], 1, 'Environ 180 000, à cause de la baisse des naissances.', 'n27_ecole_postes'),
 Q('Combien coûteraient les six premiers réacteurs nucléaires EPR2 (euros constants) ?', ['7,3 Md€', '72,8 Md€', '728 Md€'], 1, '72,8 milliards, soit environ 100 milliards en euros courants.', 'v44_huit_epr'),
 Q('Combien de réacteurs EPR2 le programme nucléaire compte-t-il désormais ?', ['6', '14', '40'], 1, 'Six programmés et huit de plus annoncés, sur quatre sites.', 'v44_huit_epr'),
 Q('Combien a coûté la construction du réacteur de Flamanville selon la Cour des comptes ?', ['Environ 3,3 Md€', 'Environ 23,7 Md€', 'Environ 237 Md€'], 1, 'Environ 23,7 milliards, bien plus que prévu au départ.', 'v28_epr_flamanville'),
 Q('Combien de personnes sont mortes de la canicule de 2003 (décès en excès) ?', ['Environ 1 500', 'Environ 14 800', 'Environ 150 000'], 1, 'Environ 14 800 décès en excès. En 2019, grâce au plan canicule, c\'était environ dix fois moins.', 'v22_canicule_2003'),
 Q('Quel record de chaleur la France a-t-elle connu en 2019 ?', ['40,1 °C', '46,0 °C', '52,3 °C'], 1, '46,0 °C à Vérargues, dans l\'Hérault.', 'v27_canicule_2019'),
 Q('Combien de foyers la tempête Ciarán a-t-elle privés d\'électricité ?', ['12 000', 'Environ 1,2 million', '12 millions'], 1, 'Environ 1,2 million, surtout en Bretagne ; rafale de 207 km/h à la pointe du Raz.', 'v27_ciaran'),
 Q('Quelle part des paiements par carte en zone euro passe par Visa et Mastercard ?', ['Environ 19 %', 'Environ 69 %', 'Presque 100 %'], 1, '69 % selon la Banque de France : d\'où l\'idée d\'un paiement européen.', 'v31_cartes'),
 Q('Quelle taxe s\'applique aux gains sur les cryptomonnaies ?', ['10 %', '31,4 %', '60 %'], 1, '31,4 %, avec une vente sans impôt jusqu\'à 305 € par an.', 'n27_crypto'),
 Q('Combien coûte chaque année l\'abattement de 10 % sur les pensions des retraités ?', ['Environ 0,5 Md€', 'Environ 5,6 Md€', 'Environ 56 Md€'], 1, 'Environ 5,6 milliards par an.', 'n27_abattement'),
 Q('Combien ont coûté les boucliers sur l\'électricité et le gaz (coût net, deux ans) ?', ['Environ 2 Md€', 'Environ 20,4 Md€', 'Environ 204 Md€'], 1, 'Environ 20,4 milliards nets.', 'v22_bouclier'),
 Q('Quel déficit public la crise du Covid a-t-elle provoqué en un an ?', ['Environ 25 Md€', 'Environ 250 Md€', 'Environ 2 500 Md€'], 1, 'Environ 250 milliards d\'euros.', 'v22_covid'),
 Q('Combien de personnes ont été évacuées à Marseille après l\'effondrement de la rue d\'Aubagne ?', ['Environ 300', 'Plus de 3 000', 'Plus de 30 000'], 1, 'Plus de 3 000 personnes dans les mois suivants ; 8 morts.', 'v27_rue_aubagne'),
 Q('Combien d\'hectares a brûlé le grand incendie de l\'Aude ?', ['Environ 160', 'Au moins 16 000', 'Environ 1,6 million'], 1, 'Au moins 16 000 hectares, le plus grand incendie depuis plus de 70 ans.', 'v22_aude'),
 Q('Combien de candidats se sont inscrits lors de la première session de Parcoursup ?', ['Environ 81 000', 'Environ 810 000', 'Environ 8 millions'], 1, 'Environ 810 000 candidats.', 'v27_parcoursup'),
 Q('Combien de patients sont concernés par les 151 territoires en manque de médecins ?', ['Environ 25 000', 'Plus de 2,5 millions', 'Plus de 25 millions'], 1, 'Plus de 2,5 millions de patients.', 'v25_medecins'),
 Q('Quel est le coût estimé du cyclone Chido à Mayotte ?', ['Environ 20 M€', 'Environ 2 Md€', 'Environ 200 Md€'], 1, 'Environ 2 milliards ; 39 morts et 4 466 blessés.', 'v22_chido'),
 Q('Combien d\'avions de chasse la France vise-t-elle (armée de l\'air et marine) ?', ['25', '225', '2 250'], 1, '225 avions de chasse.', 'v41_rafale'),
 Q('Combien de pays reconnaissent l\'État de Palestine à l\'ONU ?', ['Environ 50', 'Environ 150', 'Les 193'], 1, 'Environ 150 des 193 États membres.', 'v35_palestine'),
 Q('Combien de voyageurs ont été touchés par les sabotages des lignes à grande vitesse ?', ['8 000', 'Environ 800 000', '8 millions'], 1, 'Environ 800 000 voyageurs.', 'v28_sabotage_tgv'),
 Q('Combien d\'agents publics sont au niveau du Smic ?', ['4 000', '400 000', '4 millions'], 1, 'Environ 400 000 agents.', 'n27_point_indice'),
 Q('Comment les députés ont-ils voté la partie recettes du budget 2027 ?', ['Adoptée de justesse', 'Rejetée par 458 voix contre 0', 'Adoptée à l\'unanimité'], 1, 'Rejetée à l\'unanimité : 458 contre, aucune voix pour.', 'n27_loi_speciale'),
 Q('Quand aura lieu le second tour de l\'élection présidentielle ?', ['Le 18 avril 2027', 'Le 2 mai 2027', 'Le 14 juillet 2027'], 1, 'Le dimanche 2 mai 2027 ; le premier tour a lieu le 18 avril.', 'n27_loi_speciale'),
 Q('Quelle note l\'agence Moody\'s donne-t-elle à la dette française ?', ['AAA', 'Aa3, perspective négative', 'B, perspective stable'], 1, 'Aa3 avec perspective négative ; S&P et Fitch notent A+.', 'n27_notation'),
 Q('Combien d\'échantillons d\'œufs dépassaient la norme européenne sur les PFAS dans l\'étude citée ?', ['Environ 8 %', 'Environ 85 %', '100 %'], 1, '85 % pour au moins un PFAS, ces « polluants éternels ».', 'v25_pfas')
];
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log(G.daily.length, 'questions');
