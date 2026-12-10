/* Défi du jour : banque de questions (4 choix proches, mélangés à l'affichage ; ok = index de la bonne réponse).
   GAME.daily = [{ q, a:[...], ok, ex, ev }]. Relançable (remplace). */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
G.daily = [
 {
  "q": "À combien s'élève la dette publique de la France (fin du 2e trimestre 2026) ?",
  "a": [
   "Environ 2 900 Md€",
   "Environ 3 300 Md€",
   "Environ 3 600 Md€",
   "Environ 4 100 Md€"
  ],
  "ok": 2,
  "ex": "3 595,5 milliards d'euros, soit 119 % de la richesse produite en un an (Insee).",
  "ev": "n27_effort_43"
 },
 {
  "q": "Combien l'État devrait-il payer d'intérêts sur sa dette en 2027 ?",
  "a": [
   "Environ 52 Md€",
   "Environ 67 Md€",
   "Environ 91 Md€",
   "Environ 118 Md€"
  ],
  "ok": 2,
  "ex": "Environ 91 milliards, contre 79 l'année précédente.",
  "ev": "n27_charge_dette"
 },
 {
  "q": "Quel déficit public le projet de budget 2027 vise-t-il ?",
  "a": [
   "4,1 % du PIB",
   "4,6 % du PIB",
   "5 % du PIB",
   "5,9 % du PIB"
  ],
  "ok": 2,
  "ex": "5 % de la richesse produite, contre 5,4 % attendus pour 2026.",
  "ev": "n27_effort_43"
 },
 {
  "q": "Quel est le taux du Livret A depuis le 1er août 2026 ?",
  "a": [
   "1,2 %",
   "1,7 %",
   "2,4 %",
   "3 %"
  ],
  "ok": 1,
  "ex": "1,7 %. Avec l'inflation récente, la formule pourrait le faire monter au prochain changement.",
  "ev": "n27_livret_taux"
 },
 {
  "q": "Quel est le plafond actuel du Livret A ?",
  "a": [
   "15 300 €",
   "19 125 €",
   "22 950 €",
   "34 950 €"
  ],
  "ok": 2,
  "ex": "22 950 €. Relever ce plafond fait débat.",
  "ev": "n27_livret_plafond"
 },
 {
  "q": "Combien coûtent chaque année les niches fiscales (réductions et exonérations d'impôts) ?",
  "a": [
   "Environ 54 Md€",
   "Environ 72 Md€",
   "Plus de 91 Md€",
   "Plus de 140 Md€"
  ],
  "ok": 2,
  "ex": "Plus de 91 milliards par an ; 15 niches font plus de la moitié du coût.",
  "ev": "n27_niches"
 },
 {
  "q": "Combien d'agents publics sont payés selon le « point d'indice » ?",
  "a": [
   "3,2 millions",
   "4,4 millions",
   "5,7 millions",
   "7,1 millions"
  ],
  "ok": 2,
  "ex": "Environ 5,7 millions. Augmenter le point de 1 % coûte environ 2,4 milliards.",
  "ev": "n27_point_indice"
 },
 {
  "q": "Combien d'élèves en moins sont attendus à la prochaine rentrée ?",
  "a": [
   "Environ 60 000",
   "Environ 110 000",
   "Environ 180 000",
   "Environ 260 000"
  ],
  "ok": 2,
  "ex": "Environ 180 000, à cause de la baisse des naissances.",
  "ev": "n27_ecole_postes"
 },
 {
  "q": "Combien coûteraient les six premiers réacteurs nucléaires EPR2 (euros constants) ?",
  "a": [
   "51,7 Md€",
   "72,8 Md€",
   "89,5 Md€",
   "118 Md€"
  ],
  "ok": 1,
  "ex": "72,8 milliards, soit environ 100 milliards en euros courants.",
  "ev": "v44_huit_epr"
 },
 {
  "q": "Combien de réacteurs EPR2 le programme nucléaire compte-t-il désormais ?",
  "a": [
   "8",
   "10",
   "12",
   "14"
  ],
  "ok": 3,
  "ex": "Six programmés et huit de plus annoncés, sur quatre sites.",
  "ev": "v44_huit_epr"
 },
 {
  "q": "Combien a coûté la construction du réacteur de Flamanville selon la Cour des comptes ?",
  "a": [
   "Environ 12,4 Md€",
   "Environ 17,9 Md€",
   "Environ 23,7 Md€",
   "Environ 31,2 Md€"
  ],
  "ok": 2,
  "ex": "Environ 23,7 milliards, bien plus que prévu au départ.",
  "ev": "v28_epr_flamanville"
 },
 {
  "q": "Combien de personnes sont mortes de la canicule de 2003 (décès en excès) ?",
  "a": [
   "Environ 4 600",
   "Environ 9 200",
   "Environ 14 800",
   "Environ 21 300"
  ],
  "ok": 2,
  "ex": "Environ 14 800 décès en excès. En 2019, grâce au plan canicule, c'était environ dix fois moins.",
  "ev": "v22_canicule_2003"
 },
 {
  "q": "Quel record de chaleur la France a-t-elle connu en 2019 ?",
  "a": [
   "43,8 °C",
   "44,9 °C",
   "46,0 °C",
   "47,4 °C"
  ],
  "ok": 2,
  "ex": "46,0 °C à Vérargues, dans l'Hérault.",
  "ev": "v27_canicule_2019"
 },
 {
  "q": "Combien de foyers la tempête Ciarán a-t-elle privés d'électricité ?",
  "a": [
   "Environ 400 000",
   "Environ 750 000",
   "Environ 1,2 million",
   "Environ 2,6 millions"
  ],
  "ok": 2,
  "ex": "Environ 1,2 million, surtout en Bretagne ; rafale de 207 km/h à la pointe du Raz.",
  "ev": "v27_ciaran"
 },
 {
  "q": "Quelle part des paiements par carte en zone euro passe par Visa et Mastercard ?",
  "a": [
   "Environ 41 %",
   "Environ 55 %",
   "Environ 69 %",
   "Environ 84 %"
  ],
  "ok": 2,
  "ex": "69 % selon la Banque de France : d'où l'idée d'un paiement européen.",
  "ev": "v31_cartes"
 },
 {
  "q": "Quelle taxe s'applique aux gains sur les cryptomonnaies ?",
  "a": [
   "25 %",
   "30 %",
   "31,4 %",
   "36 %"
  ],
  "ok": 2,
  "ex": "31,4 %, avec une vente sans impôt jusqu'à 305 € par an.",
  "ev": "n27_crypto"
 },
 {
  "q": "Combien coûte chaque année l'abattement de 10 % sur les pensions des retraités ?",
  "a": [
   "Environ 2,1 Md€",
   "Environ 3,8 Md€",
   "Environ 5,6 Md€",
   "Environ 8,3 Md€"
  ],
  "ok": 2,
  "ex": "Environ 5,6 milliards par an.",
  "ev": "n27_abattement"
 },
 {
  "q": "Combien ont coûté les boucliers sur l'électricité et le gaz (coût net, deux ans) ?",
  "a": [
   "Environ 9,7 Md€",
   "Environ 14,6 Md€",
   "Environ 20,4 Md€",
   "Environ 31 Md€"
  ],
  "ok": 2,
  "ex": "Environ 20,4 milliards nets.",
  "ev": "v22_bouclier"
 },
 {
  "q": "Quel déficit public la crise du Covid a-t-elle provoqué en un an ?",
  "a": [
   "Environ 120 Md€",
   "Environ 180 Md€",
   "Environ 250 Md€",
   "Environ 340 Md€"
  ],
  "ok": 2,
  "ex": "Environ 250 milliards d'euros.",
  "ev": "v22_covid"
 },
 {
  "q": "Combien de personnes ont été évacuées à Marseille après l'effondrement de la rue d'Aubagne ?",
  "a": [
   "Environ 800",
   "Environ 1 500",
   "Plus de 3 000",
   "Plus de 7 000"
  ],
  "ok": 2,
  "ex": "Plus de 3 000 personnes dans les mois suivants ; 8 morts.",
  "ev": "v27_rue_aubagne"
 },
 {
  "q": "Combien d'hectares a brûlé le grand incendie de l'Aude ?",
  "a": [
   "Environ 5 000 ha",
   "Environ 9 000 ha",
   "Au moins 16 000 ha",
   "Au moins 40 000 ha"
  ],
  "ok": 2,
  "ex": "Au moins 16 000 hectares, le plus grand incendie depuis plus de 70 ans.",
  "ev": "v22_aude"
 },
 {
  "q": "Combien de candidats se sont inscrits lors de la première session de Parcoursup ?",
  "a": [
   "Environ 480 000",
   "Environ 640 000",
   "Environ 810 000",
   "Environ 1,1 million"
  ],
  "ok": 2,
  "ex": "Environ 810 000 candidats.",
  "ev": "v27_parcoursup"
 },
 {
  "q": "Combien de patients sont concernés par les 151 territoires en manque de médecins ?",
  "a": [
   "Plus de 900 000",
   "Plus de 1,6 million",
   "Plus de 2,5 millions",
   "Plus de 4 millions"
  ],
  "ok": 2,
  "ex": "Plus de 2,5 millions de patients.",
  "ev": "v25_medecins"
 },
 {
  "q": "Quel est le coût estimé du cyclone Chido à Mayotte ?",
  "a": [
   "Environ 600 M€",
   "Environ 1,1 Md€",
   "Environ 2 Md€",
   "Environ 3,5 Md€"
  ],
  "ok": 2,
  "ex": "Environ 2 milliards ; 39 morts et 4 466 blessés.",
  "ev": "v22_chido"
 },
 {
  "q": "Combien d'avions de chasse la France vise-t-elle (armée de l'air et marine) ?",
  "a": [
   "137",
   "185",
   "225",
   "290"
  ],
  "ok": 2,
  "ex": "225 avions de chasse.",
  "ev": "v41_rafale"
 },
 {
  "q": "Combien de pays reconnaissent l'État de Palestine à l'ONU ?",
  "a": [
   "Environ 100",
   "Environ 125",
   "Environ 150",
   "Environ 175"
  ],
  "ok": 2,
  "ex": "Environ 150 des 193 États membres.",
  "ev": "v35_palestine"
 },
 {
  "q": "Combien de voyageurs ont été touchés par les sabotages des lignes à grande vitesse ?",
  "a": [
   "Environ 300 000",
   "Environ 550 000",
   "Environ 800 000",
   "Environ 1,4 million"
  ],
  "ok": 2,
  "ex": "Environ 800 000 voyageurs.",
  "ev": "v28_sabotage_tgv"
 },
 {
  "q": "Combien d'agents publics sont au niveau du Smic ?",
  "a": [
   "Environ 150 000",
   "Environ 250 000",
   "Environ 400 000",
   "Environ 700 000"
  ],
  "ok": 2,
  "ex": "Environ 400 000 agents.",
  "ev": "n27_point_indice"
 },
 {
  "q": "Comment les députés ont-ils voté la partie recettes du budget 2027 ?",
  "a": [
   "Adoptée de justesse",
   "Rejetée par 458 voix contre 0",
   "Rejetée par 289 voix contre 271",
   "Adoptée par 49.3"
  ],
  "ok": 1,
  "ex": "Rejetée à l'unanimité : 458 contre, aucune voix pour.",
  "ev": "n27_loi_speciale"
 },
 {
  "q": "Quand aura lieu le second tour de l'élection présidentielle ?",
  "a": [
   "Le 11 avril 2027",
   "Le 18 avril 2027",
   "Le 25 avril 2027",
   "Le 2 mai 2027"
  ],
  "ok": 3,
  "ex": "Le dimanche 2 mai 2027 ; le premier tour a lieu le 18 avril.",
  "ev": "n27_loi_speciale"
 },
 {
  "q": "Quelle note l'agence Moody's donne-t-elle à la dette française ?",
  "a": [
   "AA, perspective stable",
   "Aa3, perspective négative",
   "A+, perspective stable",
   "Aa2, perspective positive"
  ],
  "ok": 1,
  "ex": "Aa3 avec perspective négative ; S&P et Fitch notent A+.",
  "ev": "n27_notation"
 },
 {
  "q": "Combien d'échantillons d'œufs dépassaient la norme européenne sur les PFAS dans l'étude citée ?",
  "a": [
   "Environ 35 %",
   "Environ 60 %",
   "Environ 85 %",
   "Environ 97 %"
  ],
  "ok": 2,
  "ex": "85 % pour au moins un PFAS, ces « polluants éternels ».",
  "ev": "v25_pfas"
 }
];
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log(G.daily.length, 'questions');
