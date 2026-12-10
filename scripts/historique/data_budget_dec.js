// Nouvelles situations « budget de l'État » (décembre 2026). Chargé par scripts/ajout_budget_dec.js.
// Règles : pas de mois ni d'année dans les textes (sauf real.date et sources), pas de nom de parti ni de personnalité.
const S = {
  aft: { label: "Sénat : programme de financement record de l'État en 2027 (340 Md€)", url: 'https://www.senat.fr/rap/l26-156-313/l26-156-3131.pdf' },
  aft2: { label: "Econostrum : la France s'apprête à emprunter 340 milliards d'euros", url: 'https://econostrum.info/dette-france-emprunte-340-milliards-deuros-en-2027/' },
  oatIt: { label: "France Épargne : la France emprunte à 4,12 % sur dix ans, plus cher que l'Italie", url: 'https://www.france-epargne.fr/news/dette-souveraine-la-france-emprunte-a-412-sur-dix-ans-plus-cher-que-litalie' },
  oat5: { label: 'Trading Economics : le taux à 10 ans français a dépassé 5 %', url: 'https://tradingeconomics.com/france/government-bond-yield/news/589851' },
  ifrap: { label: 'Fondation iFRAP : peur sur la dette négociable française ? (écart avec l\'Allemagne)', url: 'https://www.ifrap.org/budget-et-fiscalite/peur-sur-la-dette-negociable-francaise' },
  plf27: { label: 'Ministère de l\'Économie : présentation du projet de loi de finances pour 2027', url: 'https://www.economie.gouv.fr/actualites/video-presentation-du-projet-de-loi-de-finances-pour-2027' },
  lfpt: { label: 'La finance pour tous : le budget 2027 sous haute tension', url: 'https://www.lafinancepourtous.com/2026/10/08/projet-de-loi-de-finances-le-budget-2027-sous-haute-tension/' },
  ps43: { label: 'Public Sénat : le budget 2027 prévoit un effort de 43 milliards d\'euros', url: 'https://www.publicsenat.fr/actualites/economie/impots-retraites-mesures-deconomies-le-gouvernement-leve-le-voile-sur-le-budget-2027-qui-prevoit-un-effort-de-43-milliards-deuros' },
  anPlf: { label: 'Assemblée nationale, rapport général sur le PLF 2027 : la charge de la dette, premier poste du budget', url: 'https://www.assemblee-nationale.fr/dyn/docs/RAPPANR5L17B3291-tI.raw' },
  ccDette: { label: 'Public Sénat : la charge de la dette explique la moitié du déficit (Cour des comptes)', url: 'https://www.publicsenat.fr/actualites/economie/budget-2027-contraint-par-le-cout-croissant-de-la-dette-et-des-armees-bercy-met-a-la-diete-lessentiel-des-ministeres' },
  senat26: { label: 'Sénat, PLF 2026 : la dette se nourrit d\'elle-même', url: 'https://www.senat.fr/fileadmin/cru-1762483659/Commissions/Finances/2024-2025/Actualites/Rapport_provisoire_PLF_2026_Tome_1.pdf' },
  spNeg: { label: 'Moneyvox : S&P maintient la note de la France mais menace de la dégrader', url: 'https://www.moneyvox.fr/credit/actualites/111473/dette-de-la-france-sp-maintient-la-note-de-la-france-mais-menace-de-la-degrader' },
  moodys: { label: 'Moneyvox : Moody\'s maintient la note de la France à Aa3, perspective négative', url: 'https://www.moneyvox.fr/placement/actualites/110976/agence-moodys-maintient-la-note-de-la-dette-francaise-a-aa3-avec-perspective-negative' },
  vpNote: { label: 'Vie publique : le rôle des agences de notation', url: 'https://www.vie-publique.fr/questions-reponses/289661-dette-publique-le-role-des-agences-de-notation' },
  plfss27: { label: 'Sénat, l\'essentiel du PLFSS 2027', url: 'https://www.senat.fr/lessentiel/plfss2027.pdf' },
  vidal: { label: 'Vidal : PLFSS, quelles mesures prévues pour 2027 ?', url: 'https://www.vidal.fr/actualites/38384-plfss-quelles-mesures-prevues-pour-2027.html' },
  niches: { label: 'Légifiscal : niches fiscales, 105,6 Md€, la Cour des comptes conseille de plafonner leur coût', url: 'https://www.legifiscal.fr/actualites-fiscales/4730-niches-fiscales-1056-md-2025-cour-comptes-conseille-plafonner-cout-evaluer.html' },
  niches2: { label: 'Moneyvox : les 15 niches fiscales les plus coûteuses pour l\'État', url: 'https://www.moneyvox.fr/impot/actualites/110898/impots-quelle-est-la-liste-des-15-niches-fiscales-les-plus-couteuses-pour-etat' },
  abatt: { label: 'Moneyvox : le top 7 des niches de l\'impôt sur le revenu en 2027 (abattement des retraités)', url: 'https://www.moneyvox.fr/impot/actualites/110670/impot-sur-le-revenu-le-top-7-des-niches-fiscales-les-plus-couteuses-pour-etat-en-2027' },
  indice: { label: 'LCP : pourquoi les fonctionnaires réclament une hausse des salaires', url: 'https://lcp.fr/actualites/greve-du-29-septembre-pourquoi-les-fonctionnaires-reclament-une-hausse-des-salaires' },
  indice2: { label: 'Selectra : gel du point d\'indice en 2027, ce que cela change', url: 'https://selectra.info/finance/actualites/marche/point-indice-gel-2027-fonctionnaires-salaire' },
  indice3: { label: 'LCP : relever l\'indice minimum des agents publics', url: 'https://lcp.fr/index%2ephp/actualites/salaire-des-fonctionnaires-le-ministre-david-amiel-propose-aux-syndicats-de-relever-l' },
  ecole: { label: 'Banque des Territoires : l\'Éducation nationale dans le PLF 2027', url: 'https://www.banquedesterritoires.fr/leducation-nationale-preservee-par-le-projet-de-loi-de-finances-pour-2027' },
  ecole2: { label: 'L\'Étudiant : postes d\'enseignants dans le budget 2027', url: 'https://www.letudiant.fr/educpros/enquetes/dans-un-contexte-de-mobilisation-de-la-jeunesse-le-gouvernement-presente-son-projet-de-loi-finances-pour-l-annee-2027.html' },
  vss: { label: 'Public Sénat : les 1,5 milliard annoncés contre les violences sexuelles sont-ils à la hauteur ?', url: 'https://www.publicsenat.fr/actualites/politique/loi-integrale-les-15-milliard-deuros-annonces-par-le-gouvernement-sont-ils-a-la-hauteur-des-besoins-revendiques-par-les-associations' },
  vss2: { label: 'LCP : loi intégrale, les associations déçues par les moyens', url: 'https://lcp.fr/actualites/loi-integrale-contre-les-violences-sexuelles-les-associations-decues-par-les-moyens' },
  agri: { label: 'Sénat : crédits de la mission Agriculture dans le PLF 2027', url: 'https://www.senat.fr/rap/l26-156-33/l26-156-33-syn.pdf' },
  agri2: { label: 'Ministère de l\'Agriculture : le PLF 2027 pour l\'agriculture', url: 'https://agriculture.gouv.fr/projet-de-loi-de-finances-pour-2027-le-ministere-de-lagriculture-finance-les-priorites-agricoles' },
  livA: { label: 'Toutsurmesfinances : le plafond du Livret A porté entre 25 000 et 30 000 euros', url: 'https://www.toutsurmesfinances.com/actualites/a/plafond-du-livret-a-lecornu-annonce-une-hausse-entre-25-000-et-30-000-euros-en-fevrier-2027' },
  livA2: { label: 'Selectra : la Banque de France inquiète d\'une hausse forte du plafond', url: 'https://selectra.info/finance/actualites/marche/livret-a-plafond-banque-de-france-lecornu-fevrier' },
  livTaux: { label: 'Info.gouv : le taux du Livret A passe à 1,7 %', url: 'https://www.info.gouv.fr/actualite/augmentation-du-taux-du-livret-a-a-compter-du-1er-aout-2026' },
  livTaux2: { label: 'Ministère de l\'Économie : nouveaux taux du Livret A et du LEP', url: 'https://www.economie.gouv.fr/actualites/epargne-reglementee-de-nouveaux-taux-pour-le-livret-et-le-lep-au-1er-fevrier-2026' },
  crypto: { label: 'Cryptoast : la directive DAC8 entre en application, partage automatique des données', url: 'https://cryptoast.fr/?p=199741' },
  crypto2: { label: 'Maxcompta : fiscalité des cryptomonnaies en France en 2026', url: 'https://www.maxcompta.com/blogs/actualites/fiscalite-cryptomonnaies-france-2026' },
  camp: { label: 'Public Sénat : remboursement des frais de campagne sous et au-dessus de 5 %', url: 'https://www.publicsenat.fr/actualites/politique/appel-aux-dons-de-yannick-jadot-et-valerie-pecresse-quel-est-le-remboursement-des' },
  camp2: { label: 'Info.gouv : présidentielle 2027, dates et informations clés', url: 'https://www.info.gouv.fr/actualite/presidentielle-2027-date-a-retenir-et-informations-cles' },
  retr: { label: 'La finance pour tous : suspension de la réforme des retraites de 2023', url: 'https://www.lafinancepourtous.com/2025/10/16/retraites-suspension-de-la-reforme-des-retraites-de-2023/' },
  retr2: { label: 'Sénat, rapport sur le PLFSS 2026 : coût d\'une suspension pérenne', url: 'https://www.senat.fr/rap/l25-131-1/l25-131-11.pdf' },
  recess: { label: 'L\'Économie Matin : S&P maintient le A+, la France en récession technique', url: 'https://www.economiematin.fr/?p=245075' },
  ij: { label: 'LCP : arrêts maladie, comment le gouvernement veut faire 2 milliards d\'euros d\'économies', url: 'https://lcp.fr/actualites/arrets-maladie-comment-le-gouvernement-veut-faire-2-milliards-d-euros-d-economies-en' },
  tv: { label: 'Public Sénat : le budget 2027 relève la TVA de la télévision par abonnement', url: 'https://www.publicsenat.fr/actualites/economie/impots-retraites-mesures-deconomies-le-gouvernement-leve-le-voile-sur-le-budget-2027-qui-prevoit-un-effort-de-43-milliards-deuros' },
  rupt: { label: 'Infirmiers.com : le projet de budget de la Sécurité sociale (indemnités de rupture)', url: 'https://www.infirmiers.com/profession-ide/actualite-sociale/projet-de-budget-de-la-securite-sociale-coup-de-frein-sur-les-depenses-notamment-en-sante' },
  zuc: { label: 'Public Sénat : le Sénat écarte l\'impôt plancher sur les très hauts patrimoines', url: 'https://www.publicsenat.fr/actualites/economie/budget-2027-le-senat-ecarte-a-nouveau-la-taxe-zucman-et-le-retablissement-de-lisf' }
};

const RISQUE = "Quand la dette et le déficit montent trop, les prêteurs demandent plus d'intérêts pour continuer à prêter à la France. Ces intérêts sont payés par les impôts, chaque année, à la place d'écoles, d'hôpitaux ou de baisses d'impôts.";

// fx : 3 objets pour l'événement, 1 objet par choix (positions éprouvées sur la carte nationale).
const E = [
  {
    id: 'n27_oat_italie', kind: 'majeur', sector: 'fiscalite', week: 1,
    title: "La France emprunte plus cher que l'Italie",
    simple: "Pour la première fois, les prêteurs demandent plus d'intérêts à la France qu'à l'Italie pour lui prêter sur dix ans. Le taux dépasse même 5 % quelques jours. Que faire ?",
    expert: "Le rendement de l'obligation française à dix ans (OAT) dépasse celui de l'Italie ; l'écart avec l'Allemagne (« spread ») atteint 130 à 150 points de base, un niveau inédit depuis la crise des dettes européennes.",
    context: RISQUE + " L'État doit emprunter un record de 340 milliards d'euros l'an prochain : chaque point de taux en plus finit par coûter des milliards par an.",
    real: { date: 'Août à octobre 2026', fact: "La France a emprunté à dix ans un peu plus cher que l'Italie, puis son taux a dépassé 5 %, au plus haut depuis plus de vingt ans. L'État prévoit d'emprunter 340 milliards d'euros l'an prochain, un record.", figures: "Taux à dix ans : 4,117 % pour la France contre 4,113 % pour l'Italie ; plus de 5 % ensuite. Emprunts prévus : 340 Md€.", sources: [S.oatIt, S.oat5, S.ifrap, S.aft2] },
    fx: ['pieces', 'fleche', ['etiquette', '5 %']],
    choices: [
      { label: "Annoncer tout de suite 10 milliards d'économies", label_expert: "Plan d'économies immédiat sur les dépenses de l'État", plus: 'Les prêteurs sont rassurés.', minus: 'Services publics réduits.', budget: 10, axes: { eco: 2 }, ind: { services: -2, cohesion: -1 }, o: 'pieces', budget_note: "Environ 10 Md€ d'économies par an (estimation du jeu) : le déficit baisse nettement." },
      { label: 'Taxer davantage les plus riches et les grandes entreprises', label_expert: 'Hausse ciblée des prélèvements sur les hauts revenus et les grands groupes', plus: 'Recettes sans couper de services.', minus: 'Risque de départs et moins d\'investissement.', budget: 6, axes: { eco: -2 }, ind: { cohesion: 1, emploi: -1 }, o: 'euro_flux', budget_note: "Environ 6 Md€ de recettes par an (estimation du jeu) : le déficit baisse." },
      { label: 'Moitié économies, moitié recettes', label_expert: "Ajustement mixte dépenses et prélèvements", plus: 'Effort partagé entre tous.', minus: 'Mécontente tout le monde un peu.', budget: 7, axes: {}, ind: { services: -1 }, o: 'parlement', budget_note: "Environ 7 Md€ par an (estimation du jeu) : le déficit baisse." },
      { label: 'Ne rien changer et attendre la croissance', label_expert: "Statu quo budgétaire", plus: 'Aucun effort demandé.', minus: 'Les taux peuvent encore monter.', budget: 0, axes: {}, ind: {}, o: ['bulle', 'Attendre'], followup: "Les marchés doutent : la France emprunte encore plus cher et les intérêts de la dette augmentent.", followup_in: 2, followup_budget: -2, followup_ind: { souverainete: -1 } }
    ]
  },
  {
    id: 'n27_effort_43', kind: 'majeur', sector: 'fiscalite', week: 3,
    title: '43 milliards à trouver avant la présidentielle',
    simple: "Le projet de budget prévoit 43 milliards d'euros d'efforts pour ramener le déficit de 5,4 % à 5 % de la richesse produite. Où les trouver ?",
    expert: "Projet de loi de finances et projet de loi de financement de la Sécurité sociale : 43 Md€ de mesures nouvelles (54 Md€ avec la montée en charge de mesures passées) ; sans elles, le déficit se creuserait d'environ 1 point de PIB.",
    context: "La dette passerait de 115,7 % de la richesse produite à 121,7 % en deux ans. " + RISQUE,
    real: { date: 'Projet de budget présenté le 1er octobre 2026', fact: "Le gouvernement a présenté un budget avec 43 milliards d'euros de mesures nouvelles. Les crédits des ministères sont gelés, sauf la défense. Les intérêts de la dette atteindraient 91 milliards d'euros.", figures: "Déficit visé : 5 % (contre 5,4 %). Dette : 121,7 % du PIB. Intérêts : environ 91 Md€ contre 79 Md€.", sources: [S.lfpt, S.ps43, S.plf27] },
    fx: ['parlement', 'pieces', ['etiquette', '43 Md€']],
    choices: [
      { label: 'Surtout des économies sur les dépenses', label_expert: 'Ajustement porté aux trois quarts par la dépense', plus: 'Pas de hausse d\'impôts.', minus: 'Aides et services réduits.', budget: 2, axes: { eco: 2 }, ind: { services: -2, pouvoir_achat: -1 }, o: 'pieces', budget_note: "Un peu plus d'économies que prévu, environ 2 Md€ (estimation du jeu) : le déficit baisse." },
      { label: 'Surtout des hausses d\'impôts', label_expert: 'Ajustement porté aux trois quarts par les prélèvements', plus: 'Services publics préservés.', minus: 'Impôts parmi les plus hauts d\'Europe.', budget: 2, axes: { eco: -2 }, ind: { emploi: -1, cohesion: 1 }, o: 'euro_flux', budget_note: "Un peu plus de recettes que prévu, environ 2 Md€ (estimation du jeu) : le déficit baisse." },
      { label: 'Garder le plan prévu', label_expert: 'Adoption du projet en l\'état', plus: 'Cap clair pour les prêteurs.', minus: 'Effort jugé injuste par beaucoup.', budget: 0, axes: {}, ind: {}, o: ['etiquette', '5 %'] },
      { label: "Repousser l'effort après l'élection", label_expert: 'Report de l\'ajustement budgétaire', plus: 'Aucune mesure impopulaire.', minus: 'Déficit plus haut, taux en hausse.', budget: -10, axes: { eco: -1 }, ind: { pouvoir_achat: 1 }, o: ['bulle', 'Plus tard'], budget_note: "Environ 10 Md€ de déficit en plus (estimation du jeu).", followup: "Les agences de notation et les prêteurs s'inquiètent : les taux d'intérêt de la France montent encore.", followup_in: 2, followup_budget: -2, followup_ind: { souverainete: -1 } }
    ]
  },
  {
    id: 'n27_campagnes', kind: 'banal', sector: 'fiscalite', week: 3,
    title: "L'État rembourse les campagnes présidentielles",
    simple: "Un candidat qui dépasse 5 % des voix se fait rembourser jusqu'à 8 millions d'euros de frais de campagne. En dessous, environ 800 000 €. Faut-il changer ces règles ?",
    expert: "Remboursement forfaitaire par l'État : 47,5 % du plafond de dépenses (16,851 M€ au premier tour, 22,509 M€ au second) au-dessus de 5 % des suffrages, 4,75 % en dessous, sous réserve d'un compte validé par la Commission des comptes de campagne.",
    context: "Le remboursement aide des candidats sans fortune à se présenter. Mais il coûte des dizaines de millions d'euros à chaque élection et pousse certains à dépenser au maximum.",
    real: { date: 'Règles de la présidentielle (premier tour le 18 avril 2027)', fact: "Seuls quatre des douze candidats de la dernière présidentielle ont dépassé 5 % et touché le grand remboursement. Les autres n'ont reçu qu'environ 800 000 €.", figures: "Plafond : 16,851 M€ (1er tour), 22,509 M€ (2nd tour). Remboursement : 47,5 % au-dessus de 5 %, 4,75 % en dessous.", sources: [S.camp, S.camp2] },
    fx: ['bulle', 'pieces', ['etiquette', '8 M€']],
    choices: [
      { label: 'Rembourser deux fois moins', label_expert: 'Abaissement du remboursement forfaitaire à 23,75 % du plafond', plus: 'Argent public économisé.', minus: 'Avantage aux candidats riches.', budget: 0.02, axes: { eco: 1 }, ind: { cohesion: -1 }, o: 'pieces', budget_note: "Quelques dizaines de millions d'euros économisés par élection (estimation du jeu)." },
      { label: 'Baisser le plafond des dépenses de campagne', label_expert: 'Réduction du plafond de dépenses électorales', plus: 'Campagnes plus sobres.', minus: 'Moins de meetings et d\'affiches.', budget: 0.01, axes: {}, ind: {}, o: ['etiquette', 'Plafond'], budget_note: "Remboursements un peu plus faibles (estimation du jeu)." },
      { label: 'Garder les règles actuelles', label_expert: 'Maintien du droit en vigueur', plus: 'Égalité des chances préservée.', minus: 'Coût inchangé pour l\'État.', budget: 0, axes: {}, ind: {}, o: 'parlement' }
    ]
  },
  {
    id: 'n27_charge_dette', kind: 'majeur', sector: 'fiscalite', week: 8,
    title: "Les intérêts de la dette, premier budget de l'État",
    simple: "L'État dépense désormais plus pour payer les intérêts de sa dette que pour l'école ou l'armée. Comment arrêter cette spirale ?",
    expert: "La charge de la dette devient le premier poste du budget général de l'État ; selon la Cour des comptes, elle explique la moitié du déficit public, et son poids dans la richesse nationale a doublé en six ans.",
    context: RISQUE + " Cet argent ne finance aucun service : il rémunère ceux qui ont prêté.",
    real: { date: 'Projet de loi de finances pour 2027', fact: "Les rapporteurs du budget constatent que la charge de la dette est devenue le premier poste du budget de l'État. Toutes administrations confondues, les intérêts passeraient de 79 à 91 milliards d'euros en un an.", figures: "Intérêts : 91,2 Md€ contre 79,2 Md€. Poids dans la richesse nationale doublé en six ans.", sources: [S.anPlf, S.plf27, S.ccDette] },
    fx: ['pieces', 'euro_flux', ['etiquette', '91 Md€']],
    choices: [
      { label: 'Viser un budget hors intérêts à l\'équilibre', label_expert: 'Objectif de solde primaire nul en deux ans', plus: 'La dette arrête de grossir.', minus: 'Effort de dizaines de milliards.', budget: 8, axes: { eco: 2 }, ind: { services: -2, emploi: -1 }, o: 'pieces', budget_note: "Environ 8 Md€ d'effort par an (estimation du jeu) : le déficit baisse." },
      { label: 'Emprunter plus longtemps pour figer les taux', label_expert: 'Allongement de la maturité des émissions', plus: 'Protège contre une hausse future.', minus: 'Un peu plus cher aujourd\'hui.', budget: -0.3, axes: {}, ind: { souverainete: 1 }, o: 'cadenas', budget_note: "Les emprunts longs coûtent un peu plus : environ 0,3 Md€ par an (estimation du jeu)." },
      { label: 'Continuer à emprunter pour investir', label_expert: 'Maintien de l\'investissement financé par la dette', plus: 'Écoles, rails et énergie financés.', minus: 'La facture des intérêts grimpe.', budget: -2, axes: { eco: -1 }, ind: { emploi: 1, services: 1 }, o: 'chantier_grue', budget_note: "Environ 2 Md€ de déficit en plus (estimation du jeu).", followup: "La charge de la dette continue d'augmenter : il faut trouver de nouvelles économies ailleurs.", followup_in: 2, followup_budget: -1 }
    ]
  },
  {
    id: 'n27_livret_plafond', kind: 'majeur', sector: 'fiscalite', week: 8,
    title: 'Le plafond du Livret A relevé pour la première fois depuis treize ans',
    simple: "Le plafond du Livret A, bloqué à 22 950 €, doit passer entre 25 000 et 30 000 €. L'argent servirait à adapter les lycées et bâtiments publics à la chaleur. Jusqu'où aller ?",
    expert: "Relèvement réglementaire du plafond du Livret A ; l'épargne centralisée à la Caisse des dépôts finance surtout le logement social. Les banques craignent une fuite de leurs dépôts et la Banque de France s'inquiète d'une hausse trop forte.",
    context: "Le Livret A rapporte peu mais ses intérêts ne sont pas imposés : chaque euro de plus déposé coûte un peu en impôts non perçus. En échange, l'État dispose d'une épargne bon marché pour financer des travaux sans s'endetter sur les marchés.",
    real: { date: 'Annonce du 3 novembre 2026, application prévue le 1er février 2027', fact: "Le Premier ministre a annoncé à l'Assemblée un relèvement du plafond du Livret A, figé depuis treize ans, pour financer l'adaptation au changement climatique. Le montant exact restait à fixer.", figures: "Plafond actuel : 22 950 €. Nouveau plafond : entre 25 000 et 30 000 €. Taux : 1,7 %.", sources: [S.livA, S.livA2] },
    fx: ['pieces', 'ecole', ['etiquette', '22 950 €']],
    choices: [
      { label: 'Monter le plafond à 30 000 €', label_expert: 'Plafond porté à 30 000 €', plus: 'Plus d\'argent pour les travaux.', minus: 'Banques et Bourse moins financées.', budget: -0.1, axes: { eco: -1 }, ind: { services: 1, souverainete: 1 }, o: 'pieces', budget_note: "Intérêts défiscalisés sur plus d'épargne : environ 0,1 Md€ par an (estimation du jeu)." },
      { label: 'Le monter à 25 000 € seulement', label_expert: 'Plafond porté à 25 000 €', plus: 'Hausse prudente.', minus: 'Peu de travaux en plus.', budget: -0.03, axes: {}, ind: { services: 1 }, o: ['etiquette', '25 000 €'], budget_note: "Petite perte d'impôt sur les intérêts (estimation du jeu)." },
      { label: 'Garder 22 950 € et emprunter autrement', label_expert: 'Maintien du plafond', plus: 'Banques rassurées.', minus: 'Travaux financés par la dette.', budget: 0, axes: { eco: 1 }, ind: {}, o: 'ecole' }
    ]
  },
  {
    id: 'n27_niches', kind: 'majeur', sector: 'fiscalite', week: 13,
    title: '470 avantages fiscaux qui coûtent plus de 90 milliards',
    simple: "Crédits d'impôt, réductions, exonérations : près de 470 « niches fiscales » réduisent les impôts de certains. Elles coûtent plus de 90 milliards d'euros par an. Faut-il tailler dedans ?",
    expert: "Dépenses fiscales : plus de 91 Md€ dans le projet de budget, 105,6 Md€ à périmètre constant selon la Cour des comptes. Les deux premières : crédit d'impôt recherche (7,4 Md€) et crédit d'impôt pour l'emploi à domicile (7,1 Md€).",
    context: "Chaque niche a ses défenseurs : chercheurs, familles qui emploient une aide à domicile, agriculteurs, outre-mer… Les supprimer rapporte gros, mais revient à augmenter les impôts de ceux qui en profitent.",
    real: { date: 'Note de la Cour des comptes, 9 novembre 2026', fact: "La Cour des comptes recommande de plafonner le coût total des niches et de supprimer celles dont l'efficacité n'est pas prouvée, en commençant par les plus chères.", figures: "Plus de 91 Md€ par an ; 15 niches font plus de la moitié du coût.", sources: [S.niches, S.niches2] },
    fx: ['loupe', 'pieces', ['etiquette', '91 Md€']],
    choices: [
      { label: 'Raboter toutes les niches de 10 %', label_expert: 'Réduction uniforme de 10 % des dépenses fiscales', plus: 'Effort partagé, gros gain.', minus: 'Chacun paie un peu plus.', budget: 9, axes: { eco: -1 }, ind: { pouvoir_achat: -1, emploi: -1 }, o: 'pieces', budget_note: "Environ 9 Md€ de recettes par an (estimation du jeu) : le déficit baisse." },
      { label: 'Réduire de moitié le crédit d\'impôt recherche', label_expert: 'Recentrage du crédit d\'impôt recherche', plus: 'Près de 4 milliards récupérés.', minus: 'Laboratoires privés fragilisés.', budget: 3.7, axes: { eco: -1 }, ind: { emploi: -1, souverainete: -1 }, o: 'usine', budget_note: "Environ 3,7 Md€ par an (moitié du coût du crédit d'impôt recherche)." },
      { label: 'Plafonner le crédit pour l\'emploi à domicile', label_expert: 'Plafonnement renforcé du crédit d\'impôt services à la personne', plus: 'Vise les ménages les plus aisés.', minus: 'Plus de travail non déclaré.', budget: 1.5, axes: { eco: -1 }, ind: { emploi: -1, cohesion: 1 }, o: 'maison', budget_note: "Environ 1,5 Md€ par an (estimation du jeu)." },
      { label: 'Ne pas toucher aux niches', label_expert: 'Maintien des dépenses fiscales', plus: 'Pas d\'impôt en plus.', minus: 'Aucune économie trouvée.', budget: 0, axes: { eco: 1 }, ind: {}, o: ['bulle', 'Statu quo'] }
    ]
  },
  {
    id: 'n27_crypto', kind: 'majeur', sector: 'fiscalite', week: 13,
    title: 'Vos cryptomonnaies désormais signalées au fisc',
    simple: "Les plateformes de cryptomonnaies doivent maintenant transmettre automatiquement au fisc les achats et ventes de leurs clients. Les gains sont taxés à 31,4 %. Faut-il aller plus loin ?",
    expert: "Directive européenne DAC8 : échange automatique d'informations par les prestataires de services sur crypto-actifs. Plus-values imposées au prélèvement forfaitaire unique de 31,4 % (12,8 % d'impôt et 18,6 % de prélèvements sociaux), au-delà de 305 € de cessions par an.",
    context: "Beaucoup de gains en cryptomonnaies n'étaient pas déclarés. Mieux les contrôler rapporte, mais une taxation trop dure pousserait les détenteurs vers des plateformes hors d'Europe.",
    real: { date: 'Depuis le 1er janvier 2026', fact: "La directive européenne DAC8 oblige les plateformes à collecter et transmettre les données de leurs clients au fisc. La taxe sur les plus-values est passée de 30 % à 31,4 %.", figures: "31,4 % de taxe sur les gains ; vente sans impôt jusqu'à 305 € par an ; pénalités jusqu'à 80 % en cas de fraude.", sources: [S.crypto, S.crypto2] },
    fx: ['antenne', 'pieces', ['etiquette', '31,4 %']],
    choices: [
      { label: 'Taxer les cryptos plus que l\'épargne classique', label_expert: 'Taux spécifique de 36 % sur les plus-values d\'actifs numériques', plus: 'Placement spéculatif découragé.', minus: 'Fuite vers l\'étranger.', budget: 0.2, axes: { eco: -1 }, ind: { cohesion: 1 }, o: 'pieces', budget_note: "Environ 0,2 Md€ par an (estimation du jeu)." },
      { label: 'Garder 31,4 % et contrôler mieux', label_expert: 'Exploitation des données DAC8 et contrôles ciblés', plus: 'Fraude réduite, règles stables.', minus: 'Contrôles coûteux à monter.', budget: 0.3, axes: {}, ind: { souverainete: 1 }, o: 'loupe', budget_note: "Environ 0,3 Md€ de fraude récupérée par an (estimation du jeu)." },
      { label: 'Exonérer les petits gains jusqu\'à 3 000 €', label_expert: 'Relèvement du seuil d\'exonération des cessions', plus: 'Simple pour les petits épargnants.', minus: 'Recette perdue pour l\'État.', budget: -0.1, axes: { eco: 1 }, ind: { pouvoir_achat: 1 }, o: ['etiquette', '3 000 €'], budget_note: "Environ 0,1 Md€ de recette en moins par an (estimation du jeu)." }
    ]
  },
  {
    id: 'n27_gel_pensions', kind: 'majeur', sector: 'retraites', week: 18,
    title: 'Geler les retraites au-dessus de 1 260 € par mois ?',
    simple: "Pour réduire le déficit de la Sécurité sociale, les pensions de plus de 1 260 € par mois ne suivraient pas les prix l'an prochain. Les petites pensions, elles, seraient augmentées. Que décider ?",
    expert: "Projet de loi de financement de la Sécurité sociale : gel de la revalorisation des pensions au-delà de 1 260 € mensuels, pour un rendement de 4,1 Md€, dont 3 Md€ pour la Sécurité sociale ; le Sénat a proposé de relever le seuil à 1 500 €.",
    context: "Les retraites représentent environ 14 % de la richesse produite, le premier poste de dépenses publiques. Geler rapporte beaucoup, mais fait perdre du pouvoir d'achat à des millions de retraités modestes ou moyens.",
    real: { date: 'Projet de budget de la Sécurité sociale pour 2027', fact: "Le gouvernement veut ramener le déficit de la Sécurité sociale de 21,8 à 12,7 milliards d'euros, en partie grâce à ce gel des pensions moyennes et hautes.", figures: "Gel au-dessus de 1 260 €/mois : 4,1 Md€. Seuil à 1 500 € : environ 0,2 Md€ de coût en plus.", sources: [S.plfss27, S.vidal] },
    fx: ['personnage', 'pieces', ['etiquette', '1 260 €']],
    choices: [
      { label: 'Geler au-dessus de 1 260 €', label_expert: 'Gel des pensions supérieures à 1 260 € mensuels', plus: '4 milliards économisés.', minus: 'Retraités moyens appauvris.', budget: 4.1, axes: { eco: 1 }, ind: { pouvoir_achat: -2, cohesion: -1 }, o: 'pieces', budget_note: "Environ 4,1 Md€ par an (chiffre du projet de budget) : le déficit baisse." },
      { label: 'Geler seulement au-dessus de 1 500 €', label_expert: 'Seuil de gel relevé à 1 500 €', plus: 'Plus de retraités protégés.', minus: 'Économie un peu plus faible.', budget: 3.9, axes: {}, ind: { pouvoir_achat: -1 }, o: ['etiquette', '1 500 €'], budget_note: "Environ 3,9 Md€ par an (estimation tirée des travaux du Sénat)." },
      { label: 'Augmenter toutes les pensions comme les prix', label_expert: 'Revalorisation intégrale sur l\'inflation', plus: 'Aucun retraité perdant.', minus: 'Le déficit de la Sécu reste haut.', budget: 0, axes: { eco: -1 }, ind: { pouvoir_achat: 1 }, o: 'personnage', followup: "Le déficit de la Sécurité sociale reste élevé : la caisse doit emprunter davantage, à des taux plus hauts.", followup_in: 2, followup_budget: -0.5 }
    ]
  },
  {
    id: 'n27_vss', kind: 'majeur', sector: 'securite', week: 18,
    title: 'Violences sexuelles : 1,5 ou 3 milliards ?',
    simple: "Une loi « intégrale » contre les violences sexistes et sexuelles est en préparation. L'État prévoit 1,5 milliard d'euros, comme l'an dernier. Les associations disent qu'il en faut au moins 3. Que faire ?",
    expert: "Crédits interministériels de lutte contre les violences sexistes et sexuelles stables à environ 1,5 Md€, plus 2,6 Md€ pour la protection de l'enfance ; la Fondation des femmes estime le besoin entre 2,6 et 5,4 Md€ par an.",
    context: "Plaintes en hausse, délais d'enquête longs, places d'hébergement d'urgence insuffisantes : la loi prévoit des moyens, mais sans argent elle risque de rester sur le papier.",
    real: { date: 'Annonce du 15 septembre 2026, budget 2027', fact: "Le gouvernement a annoncé près de 1,5 milliard d'euros contre les violences sexistes et sexuelles, un montant égal à celui de l'année précédente. Les associations le jugent insuffisant pour appliquer la loi intégrale.", figures: "Prévu : 1,5 Md€. Besoin selon les associations : 3 Md€ au moins (2,6 à 5,4 Md€).", sources: [S.vss, S.vss2] },
    fx: ['commissariat', 'personnage', ['bulle', '1,5 Md€ ?']],
    choices: [
      { label: 'Doubler à 3 milliards', label_expert: 'Doublement des crédits de lutte contre les VSS', plus: 'Loi appliquée pleinement.', minus: '1,5 milliard de déficit en plus.', budget: -1.5, axes: { soc: -1 }, ind: { cohesion: 2, services: 1 }, o: 'commissariat', budget_note: "Environ 1,5 Md€ de dépenses en plus par an." },
      { label: '500 millions de plus pour enquêteurs et hébergement', label_expert: 'Hausse ciblée de 0,5 Md€', plus: 'Moyens là où ça bloque.', minus: 'Loin des besoins chiffrés.', budget: -0.5, axes: {}, ind: { cohesion: 1, services: 1 }, o: 'policiers', budget_note: "Environ 0,5 Md€ par an." },
      { label: 'Garder 1,5 milliard', label_expert: 'Maintien des crédits', plus: 'Pas de dépense nouvelle.', minus: 'Associations débordées.', budget: 0, axes: {}, ind: { cohesion: -1 }, o: ['bulle', 'Stable'] }
    ]
  },
  {
    id: 'n27_point_indice', kind: 'majeur', sector: 'salaires', week: 23,
    title: 'Quatrième année sans hausse pour les fonctionnaires',
    simple: "Le point d'indice, qui sert à calculer le salaire de base de 5,7 millions d'agents publics, reste gelé. Les syndicats ont fait grève. Augmenter de 1 % coûterait 2,4 milliards. Que décider ?",
    expert: "Gel de la valeur du point d'indice de la fonction publique pour la quatrième année consécutive ; relèvement de l'indice minimum pour que 400 000 agents gagnent plus que le SMIC.",
    context: "Infirmières, enseignants, policiers, agents des mairies : tous sont concernés. Le gel économise environ 2 milliards par an, mais les métiers publics attirent moins de candidats.",
    real: { date: 'Projet de budget pour 2027 ; grève du 29 septembre 2026', fact: "Le gouvernement a confirmé le gel du point d'indice et proposé à la place de relever les plus bas salaires. Les syndicats de la fonction publique ont appelé à la grève.", figures: "Gel : environ 2 Md€ d'économies. Hausse de 1 % : 2,4 Md€. 400 000 agents au niveau du SMIC.", sources: [S.indice, S.indice2, S.indice3] },
    fx: ['manifestants', 'ecole', ['etiquette', 'Gel']],
    choices: [
      { label: 'Geler, mais relever les plus bas salaires', label_expert: 'Gel du point, relèvement de l\'indice minimum', plus: 'Économie préservée.', minus: 'Colère des agents.', budget: 0, axes: { eco: 1 }, ind: { cohesion: -1 }, o: 'pieces' },
      { label: 'Augmenter le point de 1 %', label_expert: 'Revalorisation du point de 1 %', plus: 'Geste pour tous les agents.', minus: '2,4 milliards à financer.', budget: -2.4, axes: { eco: -1 }, ind: { pouvoir_achat: 1, services: 1 }, o: 'ecole', budget_note: "Coût d'environ 2,4 Md€ par an (chiffre du ministère)." },
      { label: 'Suivre les prix (1,8 %)', label_expert: 'Indexation du point sur l\'inflation prévue', plus: 'Salaires maintenus.', minus: 'Plus de 4 milliards par an.', budget: -4.3, axes: { eco: -2 }, ind: { pouvoir_achat: 2, services: 1 }, o: 'hopital', budget_note: "Environ 4,3 Md€ par an (1,8 fois le coût d'un point de 1 %)." }
    ]
  },
  {
    id: 'n27_agri_budget', kind: 'majeur', sector: 'agriculture', week: 23,
    title: "Le budget de l'agriculture baisse encore",
    simple: "Les crédits du ministère de l'Agriculture reculent pour la troisième année. Le gouvernement promet 500 à 700 millions pour les agriculteurs touchés par la sécheresse. Que faire ?",
    expert: "Mission « Agriculture, alimentation » : environ 4 Md€, crédits de paiement en recul de 4,12 à 3,58 Md€ selon le Sénat ; fonds de gestion des risques porté à 600 M€ ; la PAC européenne apporte environ 9 Md€ par an.",
    context: "Sécheresses, maladies des animaux, concurrence des importations : les agriculteurs demandent de l'aide. Mais chaque aide nouvelle doit être financée.",
    real: { date: 'Projet de loi de finances pour 2027', fact: "Le Sénat relève une baisse des crédits de la mission agriculture. Le Premier ministre a annoncé un effort de 500 à 700 millions d'euros, en partie déjà prévu ailleurs.", figures: "Crédits de paiement : 3,58 Md€ contre 4,12 Md€. Fonds pour les agriculteurs sinistrés : 600 M€.", sources: [S.agri, S.agri2] },
    fx: ['tracteur', 'champ', ['etiquette', '-13 %']],
    choices: [
      { label: 'Ajouter 700 millions d\'aides', label_expert: 'Abondement de 0,7 Md€ des aides de crise', plus: 'Fermes sinistrées soutenues.', minus: 'Déficit un peu plus haut.', budget: -0.7, axes: { eco: -1 }, ind: { souverainete: 1, cohesion: 1 }, o: 'tracteur', budget_note: "Environ 0,7 Md€ par an." },
      { label: 'Garder la baisse', label_expert: 'Maintien des crédits prévus', plus: 'Économie tenue.', minus: 'Colère dans les campagnes.', budget: 0.3, axes: { eco: 1 }, ind: { cohesion: -1 }, o: 'pieces', budget_note: "Économie d'environ 0,3 Md€ par rapport à une hausse (estimation du jeu)." },
      { label: 'Lier les aides à la transition écologique', label_expert: 'Conditionnalité environnementale des aides', plus: 'Moins d\'eau et de pesticides.', minus: 'Contraintes pour les fermes.', budget: 0, axes: { env: -1 }, ind: { co2: -1 }, o: 'champ' }
    ]
  },
  {
    id: 'n27_notation', kind: 'majeur', sector: 'fiscalite', week: 28,
    title: 'Les agences de notation menacent la France',
    simple: "Les trois grandes agences qui notent la qualité de la dette française l'ont toutes placée « sous surveillance négative ». La France est en récession. Une nouvelle mauvaise note ferait monter les taux. Que faire ?",
    expert: "Perspectives négatives chez S&P (A+), Fitch (A+) et Moody's (Aa3) ; S&P prévoit un déficit de 5,3 % contre 5 % visés. Une dégradation exclut la dette de certains fonds et renchérit le coût d'emprunt.",
    context: RISQUE + " Les taux des crédits immobiliers des ménages suivent aussi ceux de l'État.",
    real: { date: 'Octobre et novembre 2026', fact: "Les agences ont maintenu leurs notes mais les ont toutes assorties d'une perspective négative. Le ministre de l'Économie a réclamé un budget voté vite, avec un déficit de 5 % au plus.", figures: "S&P : A+ négative. Fitch : A+ négative. Moody's : Aa3 négative. Recul du PIB de 0,2 % au troisième trimestre.", sources: [S.spNeg, S.moodys, S.vpNote] },
    fx: ['loupe', 'fleche', ['etiquette', 'A+']],
    choices: [
      { label: 'Voter vite un budget à 5 % de déficit', label_expert: 'Adoption rapide d\'un budget conforme à la trajectoire', plus: 'Note probablement sauvée.', minus: 'Économies douloureuses.', budget: 3, axes: { eco: 1 }, ind: { services: -1, souverainete: 1 }, o: 'parlement', budget_note: "Environ 3 Md€ d'économies supplémentaires (estimation du jeu)." },
      { label: 'Relancer l\'économie d\'abord', label_expert: 'Priorité à la croissance, consolidation reportée', plus: 'Sortie de récession plus rapide.', minus: 'Dégradation probable de la note.', budget: -4, axes: { eco: -1 }, ind: { emploi: 2 }, o: 'usine', budget_note: "Environ 4 Md€ de déficit en plus (estimation du jeu).", followup: "Une agence abaisse la note de la France : les taux d'emprunt montent pour l'État et les ménages.", followup_in: 2, followup_budget: -1.5, followup_ind: { souverainete: -1, pouvoir_achat: -1 } },
      { label: 'Engager de grandes réformes de long terme', label_expert: 'Réformes structurelles (marché du travail, retraites, État)', plus: 'Crédibilité à long terme.', minus: 'Conflits sociaux assurés.', budget: 1, axes: { eco: 2 }, ind: { cohesion: -1, emploi: 1 }, o: ['bulle', 'Réformes'], budget_note: "Gains surtout futurs, environ 1 Md€ la première année (estimation du jeu)." }
    ]
  },
  {
    id: 'n27_livret_taux', kind: 'majeur', sector: 'logement', week: 28,
    title: 'Le taux du Livret A : épargnants contre logements sociaux',
    simple: "Le taux du Livret A est passé de 1,5 % à 1,7 % et doit encore monter. C'est une bonne nouvelle pour les épargnants, mais les organismes HLM empruntent cet argent : leurs crédits coûtent plus cher. Que privilégier ?",
    expert: "Taux fixé selon une formule (moyenne de l'inflation et du taux interbancaire €STR) ; les prêts au logement social de la Caisse des dépôts sont indexés sur le taux du Livret A. Le LEP, réservé aux revenus modestes, rapporte 2,5 %.",
    context: "Plus de 50 millions de Français ont un Livret A. Un point de taux en plus rapporte aux épargnants, mais renchérit la construction de logements sociaux, que l'État doit parfois compenser.",
    real: { date: 'Taux de 1,5 % au 1er février 2026, puis 1,7 % au 1er août 2026', fact: "Le taux du Livret A a baissé à 1,5 % puis remonté à 1,7 %. Celui du livret d'épargne populaire est resté à 2,5 %.", figures: "Livret A : 1,7 %. LEP : 2,5 %. Plafond du LEP : 10 000 €.", sources: [S.livTaux, S.livTaux2] },
    fx: ['immeuble', 'pieces', ['etiquette', '1,7 %']],
    choices: [
      { label: 'Monter le taux à 2,5 %', label_expert: 'Taux fixé au-dessus de la formule', plus: 'Épargne mieux payée.', minus: 'HLM plus chers à construire.', budget: -0.2, axes: { eco: -1 }, ind: { pouvoir_achat: 1, services: -1 }, o: 'pieces', budget_note: "Aides au logement social à compenser : environ 0,2 Md€ par an (estimation du jeu)." },
      { label: 'Appliquer strictement la formule', label_expert: 'Application de la formule réglementaire', plus: 'Règle neutre et prévisible.', minus: 'Petite rémunération.', budget: 0, axes: {}, ind: {}, o: ['etiquette', 'Formule'] },
      { label: 'Plafonner le taux pour aider les HLM', label_expert: 'Gel du taux à 1,7 %', plus: 'Plus de logements sociaux.', minus: 'Épargnants perdants face aux prix.', budget: 0.1, axes: { eco: -1 }, ind: { services: 1, pouvoir_achat: -1 }, o: 'immeuble', budget_note: "Moins d'aides à verser au logement social : environ 0,1 Md€ par an (estimation du jeu)." }
    ]
  },
  {
    id: 'n27_secu', kind: 'majeur', sector: 'sante', week: 33,
    title: 'Le trou de la Sécurité sociale à moitié rebouché ?',
    simple: "La Sécurité sociale perd environ 22 milliards d'euros par an. Le plan prévoit 15 milliards de mesures : médicaments moins chers, franchises, prestations gelées. Qu'en penser ?",
    expert: "Projet de loi de financement de la Sécurité sociale : environ 15 Md€ de mesures (9 Md€ de dépenses, 6 Md€ de recettes), objectif de dépenses d'assurance maladie fixé à 278,7 Md€, déficit ramené à 12,7 Md€.",
    context: "La dette de la Sécurité sociale est financée à court terme : chaque hausse des taux pèse vite sur ses comptes. Ne pas agir, c'est laisser la facture aux générations suivantes.",
    real: { date: 'Projet de budget de la Sécurité sociale pour 2027', fact: "Le gouvernement vise un déficit de 12,7 milliards d'euros contre 21,8 milliards, avec des économies sur la maladie, les retraites et la famille.", figures: "Mesures : environ 15 Md€. Maladie : 4,1 Md€ d'économies. Famille : 1,6 Md€.", sources: [S.plfss27, S.vidal] },
    fx: ['hopital', 'pieces', ['etiquette', '-22 Md€']],
    choices: [
      { label: 'Adopter tout le plan de 15 milliards', label_expert: 'Adoption du PLFSS en l\'état', plus: 'Déficit presque divisé par deux.', minus: 'Patients et familles mis à contribution.', budget: 3, axes: { eco: 1 }, ind: { services: -1, pouvoir_achat: -1 }, o: 'pieces', budget_note: "Environ 3 Md€ de plus que les mesures déjà comptées (estimation du jeu)." },
      { label: 'Augmenter plutôt la CSG d\'un point', label_expert: 'Hausse d\'un point de CSG', plus: 'Soins préservés.', minus: 'Tous les revenus taxés.', budget: 4, axes: { eco: -1 }, ind: { pouvoir_achat: -2 }, o: 'euro_flux', budget_note: "Environ 4 Md€ de recettes (estimation du jeu, hors mesures déjà comptées)." },
      { label: 'Renoncer aux économies sur les soins', label_expert: 'Retrait des mesures sur l\'assurance maladie', plus: 'Pas de franchise en plus.', minus: 'Le déficit reste à 20 milliards.', budget: -4, axes: { eco: -1 }, ind: { services: 1 }, o: 'hopital', budget_note: "Environ 4 Md€ de déficit en plus." }
    ]
  },
  {
    id: 'n27_ecole_postes', kind: 'majeur', sector: 'ecole', week: 33,
    title: '180 000 élèves de moins : moins de professeurs ?',
    simple: "Il naît moins d'enfants : 180 000 élèves de moins à la prochaine rentrée. Suivre cette baisse supprimerait 9 600 postes de professeurs. Le budget en supprime environ 3 600. Que faire ?",
    expert: "Projet de budget : reprise de 3 644 emplois d'enseignants au titre de la démographie (9 600 en proportionnalité stricte), 1 588 titulaires en moins, 1 300 accompagnants d'élèves handicapés en plus.",
    context: "Moins d'élèves, c'est l'occasion soit d'économiser, soit d'avoir des classes plus petites, soit de mieux payer les enseignants.",
    real: { date: 'Projet de loi de finances pour 2027', fact: "Le ministère choisit de ne pas suivre toute la baisse démographique pour réduire le nombre d'élèves par classe. Le Sénat souhaitait aller plus loin dans les suppressions.", figures: "180 000 élèves de moins. 9 600 postes en stricte proportion ; 3 644 repris.", sources: [S.ecole, S.ecole2] },
    fx: ['ecole', 'eleves', ['etiquette', '-180 000']],
    choices: [
      { label: 'Suivre la démographie (9 600 postes)', label_expert: 'Ajustement proportionnel des effectifs', plus: 'Économie d\'environ 0,5 milliard.', minus: 'Classes rurales fermées.', budget: 0.3, axes: { eco: 1 }, ind: { services: -1 }, o: 'pieces', budget_note: "Environ 0,3 Md€ de plus que le plan (6 000 postes de plus supprimés)." },
      { label: 'Garder tous les postes pour des classes plus petites', label_expert: 'Maintien des effectifs enseignants', plus: 'Plus d\'attention par élève.', minus: 'Pas d\'économie.', budget: -0.2, axes: { eco: -1 }, ind: { services: 1 }, o: 'eleves', budget_note: "Environ 0,2 Md€ de plus par an." },
      { label: 'Supprimer et mieux payer ceux qui restent', label_expert: 'Redéploiement vers la revalorisation', plus: 'Métier plus attractif.', minus: 'Classes un peu plus chargées.', budget: 0, axes: {}, ind: { services: 1, cohesion: -1 }, o: 'ecole' }
    ]
  },
  {
    id: 'n27_recession', kind: 'majeur', sector: 'salaires', week: 38,
    title: 'La France entre en récession',
    simple: "La production recule deux trimestres de suite : c'est une récession. Moins d'activité, c'est moins d'impôts qui rentrent et plus de chômage. Relancer coûte cher, quand la dette est déjà haute. Que faire ?",
    expert: "Recul du PIB de 0,2 % au troisième trimestre après un deuxième trimestre négatif (récession technique) ; les recettes fiscales ralentissent, le déficit risque de dépasser l'objectif.",
    context: "En récession, couper trop vite les dépenses peut aggraver la crise ; dépenser plus peut inquiéter les prêteurs. " + RISQUE,
    real: { date: 'Chiffres de l\'Insee publiés le 27 novembre 2026', fact: "L'Insee a révisé le troisième trimestre à -0,2 %, confirmant la récession. Le même jour, une agence de notation a placé la France sous perspective négative.", figures: "PIB : -0,2 % au troisième trimestre. Croissance prévue : 0,5 % sur l'année.", sources: [S.recess, S.spNeg] },
    fx: ['usine_fermee', 'fleche', ['etiquette', '-0,2 %']],
    choices: [
      { label: 'Plan de relance de 10 milliards', label_expert: 'Relance budgétaire de 0,3 point de PIB', plus: 'Emplois et entreprises soutenus.', minus: 'Dette et taux en hausse.', budget: -10, axes: { eco: -2 }, ind: { emploi: 2, pouvoir_achat: 1 }, o: 'chantier_grue', budget_note: "Environ 10 Md€ de déficit en plus.", followup: "Les prêteurs exigent plus d'intérêts : une partie de la relance est mangée par la charge de la dette.", followup_in: 2, followup_budget: -1.5, followup_ind: { souverainete: -1 } },
      { label: 'Aider seulement les secteurs en difficulté', label_expert: 'Soutien ciblé (chômage partiel, prêts)', plus: 'Coût limité.', minus: 'Effet plus faible.', budget: -2, axes: {}, ind: { emploi: 1 }, o: 'usine', budget_note: "Environ 2 Md€ par an." },
      { label: 'Garder le cap des économies', label_expert: 'Maintien de la consolidation', plus: 'Crédibilité auprès des prêteurs.', minus: 'Chômage en hausse.', budget: 0, axes: { eco: 1 }, ind: { emploi: -2 }, o: 'pieces' }
    ]
  },
  {
    id: 'n27_abattement', kind: 'majeur', sector: 'retraites', week: 38,
    title: "L'avantage fiscal des retraités plafonné ?",
    simple: "Les retraités déduisent 10 % de leur pension de leurs revenus imposables. Cet avantage coûte 5,6 milliards par an. Le budget voulait le limiter à 3 000 € par foyer, mais l'Assemblée a refusé. Que décider ?",
    expert: "Abattement de 10 % sur les pensions pour frais professionnels, alors que les retraités n'en ont plus ; plafond actuel d'environ 4 500 € par foyer, que le projet voulait ramener à 3 000 €.",
    context: "Cet avantage profite surtout aux retraités aisés, qui paient l'impôt sur le revenu. Le supprimer rapporte, mais touche aussi des retraités moyens.",
    real: { date: 'Projet de loi de finances pour 2027', fact: "La baisse du plafond de l'abattement des retraités de 4 500 € à 3 000 € a été rejetée à l'Assemblée nationale en première lecture.", figures: "Coût de l'abattement : environ 5,6 Md€ par an.", sources: [S.abatt, S.lfpt] },
    fx: ['personnage', 'pieces', ['etiquette', '10 %']],
    choices: [
      { label: 'Plafonner à 3 000 €', label_expert: 'Abaissement du plafond de l\'abattement', plus: 'Vise les plus aisés.', minus: 'Retraités moyens touchés.', budget: 1, axes: { eco: -1 }, ind: { cohesion: 1, pouvoir_achat: -1 }, o: 'pieces', budget_note: "Environ 1 Md€ par an (estimation du jeu)." },
      { label: 'Remplacer par 1 000 € pour tous', label_expert: 'Abattement forfaitaire de 1 000 € par retraité', plus: 'Plus juste pour les petites pensions.', minus: 'Hausse d\'impôt pour beaucoup.', budget: 2, axes: { eco: -1 }, ind: { cohesion: 1, pouvoir_achat: -1 }, o: ['etiquette', '1 000 €'], budget_note: "Environ 2 Md€ par an (estimation du jeu)." },
      { label: 'Garder l\'avantage', label_expert: 'Maintien de l\'abattement', plus: 'Pas d\'impôt en plus.', minus: 'Aucune économie.', budget: 0, axes: { eco: 1 }, ind: {}, o: 'personnage' }
    ]
  },
  {
    id: 'n27_retraites_suspension', kind: 'majeur', sector: 'retraites', week: 43,
    title: 'Retraites : la réforme suspendue, et après ?',
    simple: "Le recul de l'âge de départ à 64 ans est suspendu jusqu'après la présidentielle. Cela coûte 1,4 milliard l'an prochain, et environ 10 milliards par an si c'était définitif. Que faire ?",
    expert: "Suspension de la réforme précédente jusqu'après la présidentielle (âge légal et durée de cotisation) ; coût brut de 1,4 Md€ l'an prochain pour la branche vieillesse, une dizaine de milliards par an en régime de croisière.",
    context: "Les retraites pèsent environ 14 % de la richesse produite. Partir plus tard rapporte, mais pèse sur ceux qui ont commencé tôt ou dont le métier est pénible.",
    real: { date: 'Loi de financement de la Sécurité sociale pour 2026', fact: "La suspension a été votée pour apaiser la crise politique. Le Sénat a proposé de l'annuler pour économiser 0,6 milliard d'euros.", figures: "Coût : 1,4 Md€ l'an prochain ; environ 10 Md€ par an si la suspension devenait définitive.", sources: [S.retr, S.retr2, S.plfss27] },
    fx: ['manifestants', 'personnage', ['etiquette', '64 ans ?']],
    choices: [
      { label: 'Reprendre la réforme comme prévu', label_expert: 'Fin de la suspension', plus: 'Comptes des retraites améliorés.', minus: 'Colère sociale.', budget: 1.4, axes: { eco: 2 }, ind: { cohesion: -2, emploi: 1 }, o: 'pieces', budget_note: "Environ 1,4 Md€ par an au début, davantage ensuite." },
      { label: 'Abroger définitivement la réforme', label_expert: 'Retour à 62 ans', plus: 'Départ plus tôt pour tous.', minus: 'Jusqu\'à 10 milliards par an.', budget: -5, axes: { eco: -2 }, ind: { cohesion: 2, emploi: -1 }, o: 'personnage', budget_note: "Environ 5 Md€ par an en moyenne, puis 10 Md€ (estimation du Sénat).", followup: "Les agences de notation jugent la trajectoire des retraites intenable : les taux de la France montent.", followup_in: 2, followup_budget: -1, followup_ind: { souverainete: -1 } },
      { label: 'Prolonger la suspension et négocier', label_expert: 'Conférence sociale sur les retraites', plus: 'Temps pour un compromis.', minus: 'Incertitude prolongée.', budget: -1.4, axes: {}, ind: { cohesion: 1 }, o: ['bulle', 'Négocier'], budget_note: "Environ 1,4 Md€ par an." }
    ]
  },
  {
    id: 'n27_arrets_maladie', kind: 'majeur', sector: 'sante', week: 43,
    title: 'Les arrêts maladie coûtent un milliard de plus chaque année',
    simple: "La durée moyenne des arrêts de travail a augmenté de 30 jours en dix ans. La dépense progresse d'un milliard par an. Le gouvernement veut économiser 2 milliards. Comment ?",
    expert: "Indemnités journalières : limitation de la durée des prescriptions, alignement de la CSG sur celle des salaires (9,2 %), imposition partielle de certaines indemnités, négociation avec les partenaires sociaux.",
    context: "Certains arrêts sont abusifs, mais beaucoup reflètent des métiers usants, le vieillissement des salariés et le manque de médecins. Couper trop fort peut pénaliser de vrais malades.",
    real: { date: 'Projet de budget de la Sécurité sociale pour 2027', fact: "Le gouvernement vise 2 milliards d'euros d'économies sur les arrêts de travail, dont 1 milliard à négocier avec les syndicats et le patronat.", figures: "+30 jours de durée moyenne en dix ans ; +1 Md€ de dépense par an.", sources: [S.ij, S.plfss27] },
    fx: ['cabinet_medical', 'pieces', ['etiquette', '+1 Md€/an']],
    choices: [
      { label: 'Trois jours sans indemnité pour tous', label_expert: 'Jours de carence non compensés généralisés', plus: 'Moins d\'arrêts courts.', minus: 'Malades modestes pénalisés.', budget: 1.5, axes: { eco: 2 }, ind: { pouvoir_achat: -1, cohesion: -1 }, o: 'pieces', budget_note: "Environ 1,5 Md€ par an (estimation du jeu)." },
      { label: 'Contrôler mieux et lutter contre la fraude', label_expert: 'Contrôles ciblés des arrêts et des plateformes', plus: 'Vise les abus.', minus: 'Gain incertain.', budget: 0.5, axes: {}, ind: { services: 1 }, o: 'loupe', budget_note: "Environ 0,5 Md€ par an (estimation du jeu)." },
      { label: 'Agir sur les causes : prévention au travail', label_expert: 'Plan de prévention de l\'usure professionnelle', plus: 'Moins de malades à terme.', minus: 'Coûte avant de rapporter.', budget: -0.3, axes: { eco: -1 }, ind: { cohesion: 1, emploi: 1 }, o: 'cabinet_medical', budget_note: "Environ 0,3 Md€ par an au début." }
    ]
  },
  {
    id: 'n27_collectivites', kind: 'majeur', sector: 'logement', week: 48,
    title: 'Communes et départements doivent participer à l\'effort',
    simple: "L'État demande 2,5 milliards d'euros d'effort aux communes, intercommunalités et départements. Les maires craignent de devoir fermer des services ou augmenter les impôts locaux. Que décider ?",
    expert: "Contribution progressive de 2,5 Md€ de certaines collectivités au redressement des comptes publics ; leurs ressources augmenteraient tout de même de 5 Md€ (+1,7 %).",
    context: "Les collectivités financent écoles, routes, aides sociales et transports. Elles n'ont pas le droit d'emprunter pour leurs dépenses courantes, mais leurs dépenses comptent dans le déficit public.",
    real: { date: 'Projet de loi de finances pour 2027', fact: "Le gouvernement demande une contribution progressive de 2,5 milliards d'euros à une partie des collectivités.", figures: "Effort : 2,5 Md€. Ressources des collectivités : +5 Md€ (+1,7 %).", sources: [S.lfpt] },
    fx: ['mairie', 'pieces', ['etiquette', '2,5 Md€']],
    choices: [
      { label: 'Doubler l\'effort à 5 milliards', label_expert: 'Contribution portée à 5 Md€', plus: 'Déficit public réduit.', minus: 'Services locaux coupés.', budget: 2.5, axes: { eco: 1 }, ind: { services: -2 }, o: 'pieces', budget_note: "Environ 2,5 Md€ de plus par an." },
      { label: 'Garder 2,5 milliards', label_expert: 'Contribution maintenue', plus: 'Effort partagé.', minus: 'Maires mécontents.', budget: 0, axes: {}, ind: { services: -1 }, o: 'mairie' },
      { label: 'Supprimer cet effort', label_expert: 'Retrait de la contribution', plus: 'Services locaux préservés.', minus: '2,5 milliards à trouver ailleurs.', budget: -2.5, axes: { eco: -1 }, ind: { services: 1 }, o: ['bulle', 'Non'], budget_note: "Environ 2,5 Md€ de déficit en plus par an." }
    ]
  },
  {
    id: 'n27_boule_neige', kind: 'majeur', sector: 'fiscalite', week: 48,
    title: 'La dette qui se nourrit d\'elle-même',
    simple: "Quand les intérêts sont plus élevés que la croissance, la dette grossit toute seule, même sans nouvelle dépense : c'est l'« effet boule de neige ». La France y entre. Que faire pour l'arrêter ?",
    expert: "Écart entre taux d'intérêt apparent et croissance nominale devenu défavorable ; pour stabiliser la dette, il faut un solde primaire (hors intérêts) proche de l'équilibre, alors que la France est en déficit primaire.",
    context: "Un pays très endetté devient fragile face aux chocs : une crise ou une hausse brutale des taux peut l'obliger à des coupes massives, comme la Grèce il y a quinze ans. " + RISQUE,
    real: { date: 'Rapport du Sénat sur le budget 2026 ; projet de budget pour 2027', fact: "Le Sénat constate que la dette se nourrit d'elle-même : une part croissante des nouveaux emprunts sert à payer les intérêts des anciens. La dette atteindrait près de 122 % de la richesse produite.", figures: "Dette : 121,7 % du PIB prévue. Intérêts : environ 91 Md€ par an.", sources: [S.senat26, S.lfpt] },
    fx: ['pieces', 'fleche', ['etiquette', '122 %']],
    choices: [
      { label: 'Inscrire un plafond de dette dans la Constitution', label_expert: 'Règle d\'or constitutionnelle de désendettement', plus: 'Engagement durable.', minus: 'Moins de marge en cas de crise.', budget: 2, axes: { eco: 2 }, ind: { souverainete: 1, services: -1 }, o: 'parlement', budget_note: "Discipline accrue : environ 2 Md€ par an (estimation du jeu)." },
      { label: 'Mettre à contribution les très hauts patrimoines', label_expert: 'Impôt plancher de 2 % au-delà de 100 M€ de patrimoine', plus: 'Les plus fortunés contribuent.', minus: 'Risque d\'exil, débat juridique.', budget: 5, axes: { eco: -2 }, ind: { cohesion: 2, emploi: -1 }, o: 'euro_flux', budget_note: "Rendement très débattu, de quelques milliards à 15-25 Md€ selon les études : 5 Md€ retenus (estimation prudente du jeu)." },
      { label: 'Miser sur la croissance pour diluer la dette', label_expert: 'Stratégie de croissance et d\'inflation modérée', plus: 'Pas d\'austérité.', minus: 'Pari risqué si la croissance manque.', budget: 0, axes: { eco: -1 }, ind: { emploi: 1 }, o: 'usine', followup: "La croissance reste faible : la dette continue de grossir et les intérêts aussi.", followup_in: 2, followup_budget: -1 }
    ]
  },
  {
    id: 'n27_tv_tva', kind: 'banal', sector: 'fiscalite', week: 17,
    title: 'La télévision par abonnement plus taxée',
    simple: "Les abonnements à la télévision payante bénéficient d'une TVA réduite. Le budget prévoit de l'augmenter. Faut-il le faire ?",
    expert: "Relèvement du taux de TVA applicable aux services de télévision linéaire par abonnement, aujourd'hui au taux réduit.",
    context: "C'est une petite niche fiscale parmi des centaines. Prises une par une, elles semblent minuscules ; additionnées, elles pèsent des milliards.",
    real: { date: 'Projet de loi de finances pour 2027', fact: "Le projet de budget relève la TVA sur la télévision linéaire payante, qui bénéficiait d'un taux réduit.", figures: "Une des près de 470 niches fiscales.", sources: [S.tv] },
    fx: ['antenne', 'pieces', ['etiquette', 'TVA']],
    choices: [
      { label: 'Appliquer la TVA normale', label_expert: 'Passage au taux normal', plus: 'Recette pour l\'État.', minus: 'Abonnements plus chers.', budget: 0.2, axes: { eco: -1 }, ind: { pouvoir_achat: -1 }, o: 'pieces', budget_note: "Environ 0,2 Md€ par an (estimation du jeu)." },
      { label: 'Garder le taux réduit', label_expert: 'Maintien du taux réduit', plus: 'Prix inchangés.', minus: 'Recette perdue.', budget: 0, axes: { eco: 1 }, ind: {}, o: 'antenne' },
      { label: 'Taxer aussi les plateformes de vidéo', label_expert: 'Contribution des plateformes de streaming', plus: 'Égalité entre diffuseurs.', minus: 'Abonnés en ligne touchés.', budget: 0.3, axes: { eco: -1 }, ind: { souverainete: 1, pouvoir_achat: -1 }, o: ['etiquette', 'Streaming'], budget_note: "Environ 0,3 Md€ par an (estimation du jeu)." }
    ]
  },
  {
    id: 'n27_ruptures', kind: 'banal', sector: 'salaires', week: 27,
    title: 'Les grosses indemnités de départ moins avantagées',
    simple: "Quand un salarié quitte son entreprise avec une indemnité, une partie échappe aux cotisations. Le budget veut réduire cet avantage pour les 5 % d'indemnités les plus élevées. Bonne idée ?",
    expert: "Réduction de la niche sociale sur les indemnités de rupture du contrat de travail (licenciements, ruptures conventionnelles) pour les plus hauts montants.",
    context: "La mesure vise les cadres très bien payés. Mais elle peut rendre les départs négociés plus coûteux pour les entreprises.",
    real: { date: 'Projet de budget de la Sécurité sociale pour 2027', fact: "Le projet réduit l'exonération de cotisations des indemnités de rupture pour les salariés qui reçoivent les montants les plus élevés.", figures: "Seuls les 5 % d'indemnités les plus élevées sont concernés.", sources: [S.rupt] },
    fx: ['immeuble', 'pieces', ['etiquette', 'Top 5 %']],
    choices: [
      { label: 'Réduire l\'avantage pour les grosses indemnités', label_expert: 'Assujettissement partiel des hautes indemnités', plus: 'Plus juste.', minus: 'Départs plus chers.', budget: 0.2, axes: { eco: -1 }, ind: { cohesion: 1 }, o: 'pieces', budget_note: "Environ 0,2 Md€ par an (estimation du jeu)." },
      { label: 'Supprimer l\'avantage pour toutes les indemnités', label_expert: 'Fin de l\'exonération des indemnités de rupture', plus: 'Recette plus forte.', minus: 'Salariés modestes touchés.', budget: 0.6, axes: { eco: -1 }, ind: { pouvoir_achat: -1 }, o: ['etiquette', 'Tous'], budget_note: "Environ 0,6 Md€ par an (estimation du jeu)." },
      { label: 'Ne rien changer', label_expert: 'Maintien du régime actuel', plus: 'Règles stables.', minus: 'Aucune recette.', budget: 0, axes: { eco: 1 }, ind: {}, o: 'immeuble' }
    ]
  }
];

module.exports = { E, S };
