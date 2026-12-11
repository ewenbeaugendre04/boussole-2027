/* Choix plus clairs (11/12/2026), demande d'Ewen : des réponses qui ont du sens, même en mode flash.
   Libellés concrets (qui paie, qui gagne, combien) et avantages / inconvénients en vraies phrases
   à la place des formules de deux mots. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const E = {}; G.days.flatMap(d => d.events).forEach(e => { E[e.id] = e; });

/* [libellé (null = inchangé), avantage, inconvénient] pour chaque choix, dans l'ordre */
const R = {
  n27_effort_43:[
    ['Le plan, avec plus d\'économies que d\'impôts', 'Les impôts augmentent moins, et l\'État économise environ 2 milliards de plus.', 'Aides sociales, collectivités et services publics sont davantage rabotés.'],
    ['Le plan, avec plus d\'impôts que d\'économies', 'Les aides et les services publics sont moins rabotés.', 'Entreprises et ménages aisés paient plus, dans un pays déjà très taxé.'],
    ['Voter le plan tel quel : ministères gelés et impôts ciblés', 'Un budget prévisible pour les prêteurs, qui surveillent la France.', 'Syndicats comme patronat jugent l\'effort mal réparti.'],
    ['Repousser une partie de l\'effort après l\'élection', 'Aucune mesure impopulaire avant le vote des Français.', 'Environ 10 milliards de déficit en plus, et des taux d\'intérêt qui montent.'] ],
  n27_charge_dette:[
    ['Réduire le déficit de 8 milliards de plus chaque année', 'Dans dix ans, la France n\'emprunte plus que pour payer ses intérêts.', 'Un effort de dizaines de milliards, en économies ou en impôts.'],
    [null, 'Les taux sont fixés pour longtemps, même s\'ils montent ensuite.', 'Emprunter sur trente ans coûte un peu plus cher aujourd\'hui.'],
    [null, 'Écoles, rails et énergie sont financés sans attendre.', 'La facture des intérêts grimpe chaque année un peu plus.'] ],
  v41_alternants:[
    ['Ne plus faire payer de cotisations aux apprentis', 'Les apprentis retrouvent leur paie d\'avant, l\'apprentissage attire plus.', 'Environ 400 millions de moins pour la Sécurité sociale.'],
    [null, 'Les économies déjà votées sont gardées.', 'Les apprentis gagnent quelques dizaines d\'euros de moins par mois.'],
    ['Faire payer des cotisations sur toute la paie des apprentis', 'Environ 300 millions d\'économies en plus pour la Sécurité sociale.', 'L\'apprentissage devient moins attirant pour les jeunes.'] ],
  v41_flat_tax:[
    ['Monter l\'impôt sur l\'épargne à 35 %', 'Environ 1,5 milliard de recettes en plus, payées surtout par les gros épargnants.', 'Placer son argent en France rapporte moins, certains investissent ailleurs.'],
    ['Revenir à 30 %', 'Les épargnants et les investisseurs paient moins d\'impôt.', 'Environ 800 millions de recettes en moins pour l\'État.'],
    ['Garder 31,4 %', 'Les règles ne changent pas encore une fois.', 'Le débat sur la taxation du capital n\'est pas tranché.'] ],
  v41_ia_emploi:[
    [null, 'Les salariés et les jeunes apprennent à travailler avec l\'IA.', 'Environ un milliard par an, et des résultats seulement dans quelques années.'],
    [null, 'De l\'argent pour aider ceux qui perdent leur emploi.', 'Les entreprises peuvent installer leurs projets d\'IA ailleurs.'],
    [null, 'Les entreprises s\'équipent vite et restent compétitives.', 'Les jeunes débutants trouvent moins de postes en attendant.'] ],
  v41_charbon:[
    ['Faire tourner les deux centrales au gaz et au biogaz', 'Les emplois sont gardés et l\'électricité est assurée l\'hiver.', 'Le gaz émet moins que le charbon, mais émet encore du CO2.'],
    ['Fermer les deux centrales et créer d\'autres activités sur place', 'Plus une seule centrale à charbon en France.', 'Des centaines d\'emplois à recaser dans deux villes.'],
    ['Les garder au charbon, seulement pour les grands froids', 'Une sécurité en plus si l\'électricité manque l\'hiver.', 'Le charbon est l\'électricité la plus polluante qui soit.'] ],
  v41_scaf:[
    ['Construire seuls le futur avion de combat', 'La France décide de tout, sans dépendre de personne.', 'Plusieurs dizaines de milliards à payer seuls.'],
    ['Le construire avec d\'autres pays (Royaume-Uni, Italie…)', 'Le coût est partagé avec les nouveaux partenaires.', 'Des années de négociations avant de commencer.'],
    ['Améliorer le Rafale au lieu d\'un nouvel avion', 'Beaucoup moins cher, et les usines continuent de tourner.', 'Un avion conçu il y a longtemps, face à des concurrents plus récents.'] ],
  v41_mistral:[
    ['Faire travailler les administrations avec l\'IA européenne', 'Les données des Français restent en Europe.', 'Les services publics paient parfois plus cher, avec moins de choix.'],
    ['Financer de grands centres de calcul en France', 'La France peut faire tourner ses propres IA.', 'Environ un milliard, et beaucoup d\'électricité consommée.'],
    [null, 'Les administrations achètent les outils les moins chers.', 'Les données et les outils dépendent des géants américains.'] ],
  v41_or_bitcoin:[
    ['Acheter un peu de bitcoins pour l\'État', 'L\'État gagne de l\'argent si le cours monte.', 'Le bitcoin peut perdre la moitié de sa valeur en quelques mois.'],
    ['Ne garder que de l\'or, comme aujourd\'hui', 'L\'or est une réserve stable depuis des siècles.', 'L\'État ne profite pas d\'une éventuelle hausse des cryptomonnaies.'],
    ['Mieux protéger les particuliers qui achètent des cryptos', 'Moins d\'arnaques et d\'épargnants ruinés.', 'Les entreprises de cryptomonnaies s\'installent dans d\'autres pays.'] ],
  v38_incendies:[
    [null, 'Celui qui met le feu exprès risque beaucoup plus gros.', 'Ne dissuade pas les personnes malades ou très jeunes.'],
    [null, 'Les départs de feu sont repérés en quelques minutes.', 'Environ 100 millions à payer chaque été.'],
    [null, 'Moins de broussailles et des jeunes mieux informés.', 'Les résultats ne se voient qu\'au bout de plusieurs années.'] ],
  v41_bureaux:[
    ['Taxer les bureaux qui restent vides', 'Les propriétaires ont intérêt à transformer ou louer.', 'Les propriétaires de bureaux paient plus, même sans acheteur.'],
    ['Payer une partie des travaux de transformation', 'Des logements disponibles plus vite, surtout en ville.', 'Environ 400 millions d\'argent public.'],
    ['Laisser faire la loi qui vient d\'être votée', 'Aucune dépense ni taxe nouvelle.', 'Les transformations restent rares et lentes.'] ],
  n27_tv_tva:[
    ['Passer la TVA des abonnements télé à 20 %', 'Environ 200 millions de recettes pour l\'État.', 'L\'abonnement coûte environ un euro de plus par mois.'],
    ['Garder la TVA réduite sur la télé payante', 'Le prix des abonnements ne bouge pas.', 'L\'État renonce à environ 200 millions.'],
    ['Taxer aussi les plateformes de vidéo (films et séries)', 'Les chaînes et les plateformes paient la même chose.', 'Les abonnements aux plateformes coûtent plus cher.'] ],
  n27_gel_pensions:[
    [null, 'Environ 4 milliards d\'économies pour la Sécurité sociale.', 'Une retraite de 1 500 € perd une vingtaine d\'euros par mois face aux prix.'],
    [null, 'Les retraites entre 1 260 € et 1 500 € suivent les prix.', 'Un peu moins d\'économies, environ 3,9 milliards.'],
    [null, 'Aucun retraité ne perd de pouvoir d\'achat.', 'Le déficit de la Sécurité sociale reste aussi haut.'] ],
  v41_convention_fp:[
    ['Faire voter les Français sur leurs propositions', 'Les citoyens décident directement de mesures sur le budget.', 'Des idées peuvent être impossibles à appliquer ou coûteuses.'],
    ['Les écouter, et garder ce que le gouvernement juge utile', 'Le gouvernement reste libre de ses choix.', 'Les 150 citoyens risquent de se sentir inutiles.'],
    ['Confier le travail à des experts plutôt', 'Des propositions chiffrées par des spécialistes.', 'Les Français se sentent moins associés aux choix.'] ],
  v41_takata:[
    ['Obliger les constructeurs à prêter une voiture', 'Les familles peuvent continuer à se déplacer.', 'Les constructeurs paient des millions de voitures de prêt.'],
    ['Mettre des amendes aux constructeurs trop lents', 'Les réparations vont plus vite.', 'Des procès qui peuvent durer des années.'],
    ['Vérifier l\'airbag à chaque contrôle technique', 'Aucune voiture dangereuse n\'échappe au rappel.', 'Les propriétaires doivent faire réparer avant de passer.'] ],
  v41_usbc:[
    ['Imposer le même câble aux montres, écouteurs, jouets…', 'Moins de chargeurs jetés, un seul câble à la maison.', 'Les fabricants doivent revoir leurs produits.'],
    ['Imposer des batteries que l\'on peut changer soi-même', 'Les appareils durent plus longtemps.', 'Des appareils un peu plus épais et plus chers.'],
    [null, 'Les fabricants ont le temps de s\'adapter.', 'Des millions de chargeurs différents continuent d\'être jetés.'] ],
  v41_cerveaux:[
    [null, 'Les chercheurs ont moins de raisons de partir.', 'Environ 800 millions par an, chaque année.'],
    ['Attirer des chercheurs venus d\'autres pays', 'La France profite de chercheurs formés ailleurs.', 'Ne retient pas ceux qui partent.'],
    ['Moins d\'impôts pour les chercheurs qui reviennent', 'Peu coûteux pour l\'État.', 'Ceux qui sont restés trouvent cela injuste.'] ],
  n27_point_indice:[
    [null, 'Environ 2 milliards d\'économies, sans toucher aux plus petits salaires.', 'Enseignants, soignants et policiers perdent encore face aux prix.'],
    [null, 'Tous les agents publics gagnent un peu plus.', '2,4 milliards par an à financer.'],
    [null, 'Les agents ne perdent plus de pouvoir d\'achat.', 'Plus de 4 milliards par an à financer.'] ],
  v37_animaux:[
    ['Obliger à stériliser les chats', 'Beaucoup moins de portées de chatons abandonnés.', 'Une opération à payer par les propriétaires.'],
    ['Donner de l\'argent aux refuges', 'Les animaux sont recueillis dans de bonnes conditions.', 'Les abandons continuent au même rythme.'],
    ['Punir plus durement l\'abandon d\'animal', 'Abandonner un animal devient très risqué.', 'Difficile de retrouver et de prouver qui a abandonné.'] ],
  v29_gaza:[
    [null, 'La France pèse dans la sortie de crise et protège l\'aide.', 'Des soldats français exposés sur un terrain dangereux.'],
    [null, 'Une aide utile sans envoyer de soldats.', 'Plusieurs centaines de millions, pour des résultats lents.'],
    [null, 'Nourriture et soins arrivent vite aux civils.', 'La France compte peu dans la suite des événements.'],
    [null, 'L\'argent ne profite pas aux groupes armés.', 'Les civils attendent pendant les négociations.'] ],
  v41_lyceens:[
    ['Un plan d\'urgence : bourses, repas et moyens pour les écoles', 'La colère retombe, les élèves et étudiants modestes sont aidés.', 'Plus d\'un milliard d\'euros à trouver.'],
    ['Négocier avec les syndicats de lycéens et d\'étudiants', 'Chaque demande est discutée sereinement.', 'Les blocages peuvent durer pendant les discussions.'],
    ['Débloquer les lycées avec la police', 'Les cours reprennent vite.', 'Risque de heurts entre jeunes et forces de l\'ordre.'] ],
  v41_proto:[
    ['Punir la conduite sous gaz hilarant comme l\'alcool', 'Les conducteurs risquent leur permis et la prison.', 'Pas de test simple pour contrôler sur la route.'],
    ['Interdire la vente de cartouches aux particuliers', 'Plus de cartouches en vente libre.', 'Un marché noir peut se développer.'],
    ['Faire de la prévention dans les lycées', 'Les jeunes connaissent les dangers pour leurs nerfs.', 'Un effet lent sur les habitudes.'] ],
  v41_cyber_auchan:[
    ['Mettre de lourdes amendes aux entreprises mal protégées', 'Les entreprises investissent pour protéger nos données.', 'Une charge de plus pour les entreprises.'],
    ['Payer la protection informatique des petites entreprises', 'Les petites entreprises résistent mieux aux pirates.', 'Environ 200 millions d\'argent public.'],
    ['Indemniser automatiquement les clients piratés', 'Les clients touchés sont dédommagés sans procès.', 'Des milliers de demandes à traiter, une charge pour les entreprises.'] ],
  n27_ruptures:[
    [null, 'Seuls les plus gros chèques de départ paient plus.', 'Les départs négociés de cadres coûtent plus cher.'],
    [null, 'Environ 600 millions de recettes en plus.', 'Les salariés modestes qui partent touchent moins.'],
    [null, 'Les règles restent les mêmes pour tous.', 'Aucune recette nouvelle pour l\'État.'] ],
  n27_notation:[
    [null, 'Les agences ont des raisons de ne pas baisser la note.', 'Environ 3 milliards d\'économies de plus, douloureuses.'],
    ['Dépenser pour relancer l\'économie d\'abord', 'Le pays sort plus vite de la récession.', 'La note risque fort de baisser, et les intérêts de monter.'],
    ['Lancer de grandes réformes (retraites, chômage, État)', 'Les prêteurs voient des économies pour l\'avenir.', 'Des mois de grèves et de manifestations probables.'] ],
  v41_minerai:[
    ['Accélérer l\'ouverture de la mine', 'Des emplois et du lithium français pour nos batteries.', 'Les habitants craignent pour l\'eau et le paysage.'],
    ['Ouvrir la mine avec des garanties strictes sur l\'eau', 'Un compromis entre emplois et nature.', 'Des années de retard et des coûts en plus.'],
    ['Renoncer et acheter le lithium à l\'étranger', 'Pas de mine ni de travaux dans l\'Allier.', 'La France dépend de la Chine et de l\'Amérique du Sud.'] ],
  v41_obtemperer:[
    ['Confisquer et détruire les véhicules', 'Les auteurs perdent leur voiture ou leur moto.', 'Des recours en justice nombreux.'],
    ['Faire retirer les vidéos des réseaux sociaux', 'Les rodéos ne rapportent plus de « vues ».', 'Les plateformes et la police manquent de moyens.'],
    ['Ouvrir des terrains de moto encadrés pour les jeunes', 'Les jeunes passionnés roulent ailleurs que dans la rue.', 'Des terrains à trouver, des résultats lents.'] ],
  n27_ecole_postes:[
    [null, 'Environ 500 millions d\'économies.', 'Des classes fermées, surtout dans les villages.'],
    [null, 'Moins d\'élèves par classe, plus d\'attention pour chacun.', 'Aucune économie sur les salaires.'],
    ['Supprimer des postes et mieux payer les professeurs', 'Le métier devient plus attirant.', 'Des classes un peu plus chargées.'] ],
  v41_ivg:[
    ['Un centre d\'IVG dans chaque département', 'Plus personne n\'a des centaines de kilomètres à faire.', 'Environ 100 millions à financer.'],
    ['Laisser les sages-femmes pratiquer plus d\'IVG', 'Plus de professionnels disponibles, des rendez-vous plus rapides.', 'Une partie des médecins y est réticente.'],
    [null, 'L\'organisation des hôpitaux ne change pas.', 'Les délais pour un rendez-vous restent longs.'] ],
  v33_dimanche:[
    ['Autoriser, si le salarié est d\'accord et payé double', 'Les commerces restent ouverts, les volontaires gagnent plus.', 'Certains salariés auront du mal à refuser.'],
    ['Laisser patrons et syndicats de chaque métier négocier', 'Les règles s\'adaptent à chaque métier.', 'Des règles différentes d\'un métier à l\'autre.'],
    ['Garder les jours fériés chômés pour tous', 'Le repos reste commun à tous les salariés.', 'Les petits commerçants perdent des ventes.'] ],
  v41_librairies:[
    ['Limiter la hausse des loyers des commerces', 'Les librairies et cinémas paient moins de loyer.', 'Les propriétaires des murs y perdent.'],
    ['Une aide d\'urgence aux librairies et cinémas', 'Des lieux de culture sauvés dans les petites villes.', 'Environ 100 millions d\'argent public.'],
    [null, 'Pas d\'aide pour un commerce plutôt qu\'un autre.', 'Des centres-villes sans librairie ni cinéma.'],
    [null, 'L\'argent finance les commerces de proximité.', 'Les livres commandés en ligne coûtent un peu plus cher.'] ],
  v41_legitime:[
    [null, 'Les policiers sont mieux protégés quand ils tirent.', 'Une partie de la population fait moins confiance à la police.'],
    ['Mieux former et équiper les policiers à la place', 'Moins de situations où il faut tirer.', 'Environ 200 millions à financer.'],
    [null, 'Le juge continue de vérifier chaque tir au cas par cas.', 'Des policiers se sentent peu soutenus.'],
    ['Voter la loi pour un an, puis faire le bilan', 'On mesure ses effets avant de la garder.', 'Le débat reprend dans un an.'] ],
  v41_holdings:[
    ['Taxer aussi les actions et placements gardés dans ces sociétés', 'Environ 1,2 milliard de recettes en plus.', 'Des fortunes et leur argent peuvent partir à l\'étranger.'],
    [null, 'Les règles ne changent plus.', 'La taxe rapporte peu, environ 100 millions.'],
    [null, 'Les investisseurs sont rassurés.', 'Les très riches gardent leur avantage fiscal.'] ],
  v41_hydro:[
    ['Construire des barrages qui stockent l\'électricité', 'On stocke l\'électricité en trop pour les soirs d\'hiver.', 'Environ 500 millions et de gros travaux en montagne.'],
    ['Moderniser les barrages existants seulement', 'Pas de nouvelle vallée noyée.', 'Peu d\'électricité en plus.'],
    ['Laisser EDF et les exploitants décider', 'Aucune dépense publique.', 'Les investissements peuvent tarder.'] ],
  n27_recession:[
    ['Un plan de relance de 10 milliards', 'Les entreprises et les emplois sont soutenus.', '10 milliards de dette en plus, et des taux qui montent.'],
    ['Aider seulement les secteurs qui souffrent (bâtiment, auto)', 'Un coût limité à environ 2 milliards.', 'Un effet plus faible sur l\'ensemble du pays.'],
    ['Continuer les économies prévues', 'Les prêteurs restent confiants.', 'Le chômage monte pendant la récession.'] ],
  v41_rafale:[
    ['Commander 30 Rafale de plus pour notre armée', 'L\'armée de l\'Air retrouve assez d\'avions.', 'Plus de 3 milliards à payer.'],
    ['Livrer d\'abord les pays qui achètent des Rafale', 'Des milliards de ventes et des emplois en France.', 'Notre armée attend ses avions plus longtemps.'],
    ['Lancer seuls l\'avion de combat du futur', 'Une armée indépendante pour les décennies à venir.', 'Des dizaines de milliards sur vingt ans.'] ],
  v31_permis:[
    [null, 'Les délais d\'attente se raccourcissent.', 'Environ 60 millions par an pour l\'État.'],
    ['Laisser des examinateurs privés agréés faire passer le permis', 'Des places d\'examen disponibles très vite.', 'Peur d\'un examen plus facile chez certains.'],
    [null, 'Rapide et peu coûteux.', 'Une solution qui ne dure que quelques années.'] ],
  v43_voitures_fonction:[
    [null, 'Plus de cotisations, et les voitures électriques sont favorisées.', 'Les entreprises et les salariés concernés paient plus.'],
    [null, 'Les entreprises et salariés retrouvent l\'ancien coût.', 'Environ 300 millions de moins pour la Sécurité sociale.'],
    ['Appliquer la hausse en plusieurs années', 'Les entreprises ont le temps de s\'adapter.', 'Les recettes arrivent plus lentement.'] ],
  v41_fraude_cpf:[
    ['Vérifier chaque dossier avant de payer l\'aide', 'Les escrocs sont repérés avant de toucher l\'argent.', 'Les familles et salariés honnêtes attendent plus longtemps.'],
    ['Interdire le démarchage par téléphone pour ces aides', 'Les arnaqueurs ne peuvent plus appeler.', 'Les artisans honnêtes trouvent moins de clients.'],
    ['Supprimer les aides les plus fraudées', 'Environ un milliard économisé tout de suite.', 'Moins de logements rénovés et de formations.'] ],
  v41_prudhommes:[
    ['Recruter des greffiers et des juges', 'Les salariés sont jugés en quelques mois.', 'Environ 300 millions par an.'],
    ['Obliger à tenter un accord avant le procès', 'Beaucoup de dossiers se règlent vite.', 'Le salarié peut être poussé à accepter moins.'],
    ['Passer les audiences et dossiers en numérique', 'Moins de temps perdu, moins de papier.', 'Les personnes peu à l\'aise avec internet sont gênées.'] ],
  n27_arrets_maladie:[
    ['Trois jours non payés pour tout arrêt maladie', 'Moins d\'arrêts courts, environ 500 millions économisés.', 'Les salariés modestes perdent trois jours de salaire quand ils sont malades.'],
    ['Contrôler plus et sanctionner les arrêts abusifs', 'Les abus sont repérés.', 'Les économies restent incertaines.'],
    ['Améliorer les conditions de travail pour moins d\'arrêts', 'Moins de malades et d\'accidents à terme.', 'Cela coûte d\'abord, avant de rapporter.'] ],
  v41_exil:[
    ['Taxer pendant 15 ans les riches qui partent', 'Partir pour payer moins d\'impôts devient inutile.', 'Des créateurs d\'entreprise peuvent hésiter à s\'installer en France.'],
    ['Négocier un impôt minimum dans toute l\'Europe', 'Les pays européens ne se font plus concurrence.', 'Des années de négociations, sans garantie.'],
    [null, 'La France reste attirante pour les fortunes.', 'Les départs pour raisons fiscales continuent.'] ],
  n27_collectivites:[
    ['Demander 5 milliards aux communes et départements', 'Le déficit public baisse de 2,5 milliards de plus.', 'Piscines, cantines ou aides locales risquent d\'être réduites.'],
    ['Garder l\'effort de 2,5 milliards', 'L\'effort est partagé entre l\'État et les collectivités.', 'Les maires protestent et peuvent augmenter les impôts locaux.'],
    ['Ne rien demander aux collectivités', 'Les services locaux sont préservés.', '2,5 milliards à trouver ailleurs dans le budget.'] ],
  v41_mineurs:[
    ['Changer la Constitution pour juger les mineurs plus vite', 'Une réponse rapide et ferme aux récidivistes.', 'Rupture avec l\'idée que l\'on éduque d\'abord un mineur.'],
    ['Ouvrir plus de centres éducatifs fermés', 'Les jeunes récidivistes sont encadrés jour et nuit.', 'Environ 300 millions par an.'],
    ['Aider les familles et prévenir tôt', 'On agit avant que le jeune ne bascule.', 'Des effets qui se voient dans des années.'],
    ['Juger plus vite avec les règles actuelles', 'Rapide et conforme à la Constitution.', 'Il faut plus de juges pour enfants.'] ],
  v41_narco_jobbeurs:[
    ['Obliger les messageries à aider la police', 'Les recruteurs sont repérés et arrêtés plus vite.', 'Les messages de tous pourraient être surveillés.'],
    ['Plus d\'éducateurs dans les quartiers', 'Les jeunes ont une autre voie que le trafic.', 'Environ 200 millions par an.'],
    ['Saisir l\'argent et les biens des trafiquants', 'Le trafic rapporte moins, et l\'État récupère de l\'argent.', 'Des procédures longues avant de saisir.'] ],
  v41_fin_vie:[
    ['Appliquer la loi tout de suite partout', 'Les malades qui le demandent y ont accès rapidement.', 'Des soignants et des familles restent inquiets.'],
    ['D\'abord des soins palliatifs dans chaque département', 'Chaque malade peut être soulagé et accompagné.', 'Environ 400 millions, et un droit qui arrive plus tard.'],
    ['Appliquer avec des contrôles très stricts', 'Les personnes fragiles sont protégées des pressions.', 'Des démarches longues pour les malades.'] ],
};

let n = 0;
for (const [id, L] of Object.entries(R)) {
  const e = E[id]; if (!e) throw 'situation introuvable : ' + id;
  if (L.length !== e.choices.length) throw 'nombre de choix différent : ' + id;
  L.forEach(([lab, plus, minus], i) => { const c = e.choices[i]; if (lab) c.label = lab; c.plus = plus; c.minus = minus; n++; });
}
/* 43 milliards : on explique ce que contient le plan */
E.n27_effort_43.simple = 'L\'État dépense chaque année bien plus qu\'il ne gagne. Le budget prévoit 43 milliards d\'euros d\'effort, soit environ 630 € par habitant : les crédits des ministères sont gelés (sauf la défense) et des impôts ciblés sont créés. Faut-il le voter tel quel, le corriger ou le repousser ?';
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('choix réécrits :', n);
/* + campagnes présidentielles (ajout du même jour, appliqué à part) */
