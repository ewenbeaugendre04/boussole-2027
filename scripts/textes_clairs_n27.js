/* Textes « simple » des situations budgétaires réécrits avec des comparaisons concrètes (demande d'Ewen : « on ne comprend rien »). */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const ev = id => G.days.flatMap(d => d.events).find(e => e.id === id);
const T = {
  n27_oat_italie: ['La France paie plus d\'intérêts que l\'Italie',
    'Les prêteurs demandent désormais plus d\'intérêts à la France qu\'à l\'Italie, longtemps vue comme le mauvais élève. Comme une famille jugée moins fiable par sa banque, l\'État paie son crédit plus cher : autant d\'argent en moins pour les écoles, les hôpitaux ou les baisses d\'impôts. Que faire ?'],
  n27_effort_43: [null, 'L\'État dépense chaque année bien plus qu\'il ne gagne. Pour réduire un peu cet écart, le budget cherche 43 milliards d\'euros, soit environ 630 € par habitant, en économies ou en impôts. Où les trouver ?'],
  n27_charge_dette: [null, 'Rembourser les seuls intérêts de la dette coûte maintenant à l\'État plus cher que l\'école ou l\'armée. C\'est comme un crédit dont les intérêts mangent une grosse part du salaire chaque mois. Comment sortir de là ?'],
  n27_boule_neige: [null, 'Imaginez un crédit dont les intérêts grossissent plus vite que votre salaire : même sans rien acheter, vous vous endettez un peu plus chaque année. C\'est ce qui commence à arriver à la France. Que faire pour l\'arrêter ?'],
  n27_notation: [null, 'Des agences donnent une « note » à la France, comme un bulletin scolaire pour emprunteurs. Les trois plus connues menacent de la baisser. Une moins bonne note, et les prêteurs demandent plus d\'intérêts. Que faire ?'],
  n27_loi_speciale: [null, 'Les députés ont rejeté le budget. Sans vote d\'ici la fin de l\'année, l\'État fonctionne « au minimum » : il paie les salaires et les dépenses habituelles, mais aucune nouvelle mesure ne démarre. Que faire ?'],
  n27_recession: [null, 'Le pays produit moins pendant six mois d\'affilée : c\'est une récession. Les entreprises vendent moins, embauchent moins, et l\'État encaisse moins d\'impôts. Relancer coûte cher alors que la dette est déjà haute. Que faire ?'],
  n27_ruptures: [null, 'Quand un salarié quitte son entreprise avec un gros chèque de départ, une partie n\'est presque pas taxée. Le budget veut réduire cet avantage, seulement pour les chèques les plus élevés. Bonne idée ?'],
  n27_point_indice: [null, 'Le salaire de base des 5,7 millions d\'agents publics (enseignants, soignants, policiers…) n\'a pas bougé depuis quatre ans, alors que les prix montent. Les augmenter de 1 % coûterait 2,4 milliards. Que décider ?'],
  n27_niches: [null, 'Environ 470 « niches fiscales » permettent de payer moins d\'impôts : pour un emploi à domicile, des travaux, un don… Au total, elles coûtent plus de 90 milliards par an à l\'État. Faut-il en réduire ?'],
  n27_abattement: [null, 'Les retraités paient l\'impôt sur 90 % seulement de leur pension : 10 % sont retirés d\'office. Cet avantage coûte 5,6 milliards par an. Le limiter a déjà été refusé une fois par les députés. Que décider ?'],
  n27_secu: [null, 'La Sécurité sociale (soins, retraites, allocations) dépense environ 22 milliards de plus qu\'elle ne reçoit chaque année. Le plan propose 15 milliards d\'économies : médicaments, reste à payer chez le médecin, allocations gelées. Qu\'en penser ?'],
};
for(const id in T){ const e = ev(id); if(!e) throw id; if(T[id][0]) e.title = T[id][0]; e.simple = T[id][1]; }
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
/* scène plus parlante : chaque objet dit ce qu'il montre */
{ const e = ev('n27_oat_italie');
  e.fx[0].label = 'Intérêts à payer'; e.fx[1].label = 'Taux en hausse'; e.fx[2].label = 'Plus cher que l\'Italie';
  fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n'); }
