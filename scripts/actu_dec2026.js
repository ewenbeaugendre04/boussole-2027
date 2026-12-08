/* Mise à jour de l'actualité (8 décembre 2026) : nucléaire, budget, carence, Livret A, salaires ;
   deux situations nouvelles (loi spéciale, droit de veto des maires sur les HLM). Ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const all = () => G.days.flatMap(d => d.events), ev = id => all().find(e => e.id === id);
if(ev('n27_loi_speciale')) throw 'déjà fait';
const NAT = { region:'national', x:52, y:45, zoom:1.2 };

/* 1. Huit EPR2 de plus annoncés, accord de principe de Bruxelles */
const epr = ev('v44_huit_epr');
Object.assign(epr, {
  title:'Huit réacteurs de plus annoncés : on suit ?',
  simple:'Le chef de l\'État a annoncé huit réacteurs nucléaires de plus, sur quatre sites, en plus des six déjà prévus. Bruxelles a donné un accord de principe pour aider les six premiers. Le prix reste énorme. Que décider ?',
  expert:'Huit EPR2 supplémentaires annoncés en Conseil de politique nucléaire (Chinon, Nogent-sur-Seine, Le Blayais, Creys-Mépieu) ; lettre de confort de la Commission sur une aide d\'environ 70 Md€ aux six premiers, décision formelle attendue plus tard.',
});
epr.real = { date:'Conseil de politique nucléaire du 8 décembre 2026 ; lettre de la Commission européenne du 7 décembre 2026', place:'Élysée, Paris',
  fact:'Huit réacteurs EPR2 s\'ajoutent aux six programmés. EDF doit en étudier jusqu\'à six autres. La Commission européenne a envoyé un accord de principe sur l\'aide publique aux six premiers ; sa décision formelle reste attendue, comme la décision finale d\'investissement d\'EDF. Les travaux ont commencé à Penly.',
  figures:'Six premiers réacteurs : 72,8 Md€ en euros constants (100 Md€ courants), aide publique d\'environ 70 Md€. Huit suivants : Chinon, Nogent-sur-Seine, Le Blayais, Creys-Mépieu.',
  sources:[{ label:'Public Sénat : huit EPR2 supplémentaires, feu vert de principe de Bruxelles', url:'https://www.publicsenat.fr/actualites/politique/cest-le-choix-de-la-souverainete-emmanuel-macron-annonce-huit-epr2-supplementaires-bruxelles-donne-son-feu-vert-le-financement-des-six-premiers' },
    { label:'Ouest-France : la Commission valide 70 milliards d\'aides aux six premiers réacteurs', url:'https://www.ouest-france.fr/environnement/nucleaire/nucleaire-la-commission-europeenne-valide-70-milliards-daides-aux-six-premiers-reacteurs-epr-2-emmanuel-macron-en-annonce-huit-de-plus-eaf1b268-f2e5-11f1-9da8-b471bf7a4477' },
    { label:'Gouvernement : PPE 3, la nouvelle feuille de route énergétique', url:'https://www.info.gouv.fr/public/index.php/actualite/ppe-3-la-nouvelle-feuille-de-route-energetique-de-la-france' }] };
const [ea, eb] = epr.choices;
Object.assign(ea, { label:'S\'en tenir aux six premiers pour l\'instant', label_expert:'Six EPR2 engagés, les huit suivants seulement étudiés' });
Object.assign(eb, { label:'Confirmer les quatorze réacteurs', label_expert:'Programme de quatorze EPR2 confirmé dès maintenant' });

/* 2. Mises à jour de faits */
const am = ev('n27_arrets_maladie');
am.real.fact += ' Au Sénat, un amendement a porté à trois jours le délai de carence dans la fonction publique.';
am.real.sources.push({ label:'Public Sénat : le Sénat allonge à trois jours le délai de carence des fonctionnaires', url:'https://www.publicsenat.fr/actualites' });
const lt = ev('n27_livret_taux');
lt.real.figures += ' Avec l\'inflation récente (2,9 %), la formule donnerait environ 2,5 % au prochain changement de taux (projection).';
lt.real.sources.push({ label:'Selectra : inflation de novembre 2026 et taux du Livret A en février', url:'https://selectra.info/finance/actualites/marche/inflation-novembre-2026-livret-a-lep-fevrier' });
const pi = ev('n27_point_indice');
pi.real.fact += ' Le Smic a ensuite été relevé de 1,6 %, et plusieurs journées de grève public-privé ont suivi, de moins en moins suivies.';
pi.real.sources.push({ label:'AFP (DH) : public et privé dans la rue pour de meilleurs salaires', url:'https://www.dhnet.be/dernieres-depeches/2026/12/01/public-et-prive-dans-la-rue-pour-de-meilleurs-salaires-YVY3GECPTBGVHMYHCX474DVYQA/' });
const tr = ev('v33_titres');
tr.real.fact += ' Députés et sénateurs se sont ensuite accordés pour pérenniser le dispositif.';
tr.real.sources.push({ label:'LCP : tickets-resto, députés et sénateurs actent la pérennisation', url:'https://lcp.fr/actualites' });

/* 3. Nouvelles situations */
const ch = (id, label, le, plus, minus, budget, axes, ind, fx, note) => Object.assign({ id, label, label_expert:le, plus, minus, budget, axes, ind, fx:[fx] }, budget ? { budget_note:note } : {});
const LS = { id:'n27_loi_speciale', kind:'majeur', region:'national', sector:'fiscalite',
  title:'Pas de budget voté avant le 31 décembre ?',
  simple:'Les députés ont rejeté le budget à l\'unanimité. Sans vote avant la fin de l\'année, l\'État vit sur une « loi spéciale » : il paie ses dépenses courantes, mais les nouvelles mesures attendent. Que faire ?',
  expert:'Rejet de la première partie du projet de loi de finances (458 voix contre, 0 pour) ; examen au Sénat ; alternatives : article 49.3, loi spéciale (article 45 de la loi organique), ou compromis en commission mixte paritaire.',
  context:'Une loi spéciale permet de lever l\'impôt et de payer fonctionnaires et retraites, mais pas de lancer de mesures nouvelles. Les économies et les hausses d\'impôts prévues sont repoussées, et les marchés regardent de près.',
  real:{ date:'Rejet à l\'Assemblée le 4 novembre 2026 ; vote du Sénat le 9 décembre 2026', place:'Assemblée nationale et Sénat',
    fact:'Les députés ont rejeté la partie recettes du budget par 458 voix contre 0. Le Sénat a adopté la sienne. Le gouvernement vise un déficit de 5 % ; l\'hypothèse d\'une loi spéciale, déjà utilisée l\'hiver précédent, revient.',
    figures:'Vote de l\'Assemblée : 458 contre, 0 pour. Déficit visé : 5,0 % (contre 5,4 %).',
    sources:[{ label:'LCP : budget 2027 rejeté, les prochaines étapes', url:'https://lcp.fr/actualites/budget-2027-rejete-quelles-sont-les-prochaines-etapes-au-parlement-444753' },
      { label:'Legiwatch : projet de loi de finances pour 2027, état d\'avancement', url:'https://www.legiwatch.fr/loi/plf-2027/' }] },
  camera:NAT,
  fx:[{ obj:'parlement', x:52, y:45, anim:'appear' }, { obj:'pieces', x:58.6, y:48.3, anim:'rise', delay:.3 }, { obj:'etiquette', x:45.4, y:47.2, anim:'appear', delay:.6, label:'458 contre' }],
  choices:[
    ch('a', 'Faire passer le budget sans vote (49.3)', 'Engagement de responsabilité du gouvernement sur le budget', 'Économies appliquées dès janvier.', 'Risque de censure, débat écourté.', 3, { soc:1 }, { cohesion:-2 }, { obj:'parlement', x:50, y:43.5, anim:'appear' }, 'Les mesures prévues s\'appliquent dès janvier : environ 3 Md€ de plus que sans budget (estimation du jeu) : le déficit baisse.'),
    ch('b', 'Voter une loi spéciale et reprendre en janvier', 'Loi spéciale puis nouvelle lecture du budget', 'Pas de passage en force.', 'Économies et impôts repoussés, marchés inquiets.', -3, { soc:-1 }, { cohesion:1, emploi:-1 }, { obj:'etiquette', x:52, y:43.5, anim:'appear', label:'Loi spéciale' }, 'Plusieurs semaines sans les mesures prévues : environ 3 Md€ de déficit en plus (estimation du jeu) : le déficit augmente.'),
    ch('c', 'Négocier un compromis avec les oppositions', 'Compromis parlementaire en commission mixte paritaire', 'Budget voté, plus solide.', 'Concessions coûteuses.', -1, { eco:-1 }, { cohesion:2 }, { obj:'bulle', x:54, y:43.5, anim:'appear', label:'Accord' }, 'Concessions accordées aux oppositions : environ 1 Md€ de déficit en plus (estimation du jeu) : le déficit augmente.')] };
const VM = { id:'n27_veto_maires', kind:'banal', region:'national', sector:'logement',
  title:'Un droit de veto des maires sur les logements sociaux ?',
  simple:'La loi pour relancer le logement bloque sur un point : laisser les maires refuser, une fois et en motivant, l\'attribution d\'un logement social. Certains y voient plus de pouvoir local, d\'autres un risque d\'injustice. Que décider ?',
  expert:'Article 10 du projet de loi relance et décentralisation du logement : droit d\'opposition motivé du maire en commission d\'attribution ; échec de la commission mixte paritaire ; le gouvernement propose de retirer la mesure.',
  context:'Aujourd\'hui, une commission où siègent bailleur, mairie et État attribue les logements sociaux selon des critères. Le projet vise 400 000 logements par an, dont environ 125 000 sociaux.',
  real:{ date:'Commission mixte paritaire du 2 décembre 2026', place:'Parlement',
    fact:'Députés et sénateurs ne se sont pas accordés, surtout à cause du droit de veto des maires. Le ministre du Logement a proposé de retirer cette mesure pour faire adopter le reste du texte.',
    figures:'Objectif : 400 000 logements par an, dont environ 125 000 sociaux. Un refus motivé, une seule fois par logement.',
    sources:[{ label:'Banque des Territoires : échec parlementaire pour le projet de loi logement', url:'https://www.banquedesterritoires.fr/echec-parlementaire-pour-le-projet-de-loi-logement-cest-incomprehensible' },
      { label:'Moneyvox : le gouvernement propose de retirer le droit de veto des maires', url:'https://www.moneyvox.fr/immobilier/actualites/111584/logement-social-le-gouvernement-propose-de-retirer-du-projet-de-loi-le-droit-de-veto-des-maires' }] },
  camera:NAT,
  fx:[{ obj:'immeuble', x:52, y:45, anim:'appear' }, { obj:'mairie', x:58.6, y:48.3, anim:'appear', delay:.3 }, { obj:'etiquette', x:45.4, y:47.2, anim:'appear', delay:.6, label:'400 000 / an' }],
  choices:[
    ch('a', 'Donner ce droit de veto aux maires', 'Droit d\'opposition motivé du maire sur les attributions', 'Les maires pèsent plus.', 'Risque d\'inégalités entre demandeurs.', 0, { soc:1 }, { cohesion:-1 }, { obj:'mairie', x:50, y:43.5, anim:'appear' }),
    ch('b', 'Retirer le veto pour faire voter la loi', 'Retrait de l\'article 10 pour adopter le texte', 'La relance du logement avance.', 'Les maires se sentent ignorés.', 0, { soc:-1 }, { services:1 }, { obj:'immeuble', x:52, y:43.5, anim:'grow' }),
    ch('c', 'Construire d\'abord, l\'attribution plus tard', 'Priorité aux mesures de construction, attribution inchangée', 'Plus de logements à terme.', 'Le débat sur l\'attribution reste ouvert.', 0, { eco:1 }, { pouvoir_achat:1 }, { obj:'chantier_grue', x:54, y:43.5, anim:'appear' })] };
G.days[24].events.push(LS);
G.days[28].events.push(VM);
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('ok', G.days[24].events.length, G.days[28].events.length);
