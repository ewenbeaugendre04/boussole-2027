/* (12/12/2026) Plus de moyens de baisser le déficit et la dette (demande d'Ewen) : 5 propositions nouvelles, toutes débattues
   dans le débat public, et au moins 2 propositions d'économies dans chaque offre de la semaine. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const BLK = (txt, comp) => ({ title:'Blocage à l\'Assemblée', text:txt, choices:[
  { id:'abandon', label:'Abandonner la réforme', label_expert:'Retirer l\'article du projet de loi de finances', outcome:'abandon', plus:'Le calme revient, pas de passage en force.', minus:'Rien ne change, le déficit reste le même.', ind:{ cohesion:1 }, axes:{ soc:-1 } },
  { id:'493', label:'Passer en force avec le 49.3', label_expert:'Article 49.3 sur la première partie du projet de loi de finances', outcome:'pass', plus:'La mesure s\'applique entièrement et vite.', minus:'Débat écourté, colère et risque de censure.', ind:{ cohesion:-4 }, axes:{ soc:2 } },
  { id:'compromis', label:comp, label_expert:'Amendement de compromis en séance',  outcome:'amend', factor:0.5, plus:'Une majorité se forme, la mesure passe.', minus:'Elle rapporte deux fois moins, chacun a dû céder.', ind:{ cohesion:1 }, axes:{ soc:-1 } } ] });
const vote = b => [{ label:'Inscription dans le projet de budget', weeks:1 }, { label:'Vote du budget au Parlement', weeks:1, block:b }];
const NEW_ALL = [
 { id:'abattement_retraites', label:'Supprimer l\'abattement fiscal de 10 % des retraités', term:'Suppression de l\'abattement de 10 % sur les pensions', sector:'retraites',
   origin:'Piste du Conseil d\'orientation des retraites et de la Cour des comptes', simple:'Les retraités qui paient l\'impôt sur le revenu ne déduisent plus 10 % de leur pension, comme s\'ils avaient des frais de travail.',
   expert:'Suppression de l\'abattement de 10 % pour frais professionnels appliqué aux pensions (plafonné autour de 4 400 € par foyer), en place depuis plus de quarante ans.',
   budget:4.5, once:0, budget_note:'Plus d\'impôt payé par les retraités imposables : le déficit baisse.', axes:{ eco:-1 }, ind:{ pouvoir_achat:-2, cohesion:-1 },
   why_cost:'Les retraités imposables paient plus d\'impôt ; les plus modestes, non imposables, ne sont pas touchés.',
   why_gain:'4,5 Md€ par an selon la Cour des comptes ; le ministère des Comptes publics avance 6 Md€.',
   benefits:['Environ 4,5 milliards par an, sans toucher les petites pensions.', 'Aligne la règle sur la situation réelle : un retraité n\'a pas de frais de travail.', 'Mesure simple à appliquer.'],
   problems:['Hausse d\'impôt pour des millions de retraités imposables.', 'Les associations de retraités y voient une perte de revenu.', 'Déjà rejetée une fois par le Parlement.'],
   later:[{ in:2, text:'Les associations de retraités manifestent contre la fin de l\'abattement.', ind:{ cohesion:-1 } }], steps:vote(true),
   block:BLK('Une majorité de députés refuse de faire payer plus les retraités.', 'Compromis : abattement plafonné plus bas au lieu de supprimé'),
   sources:[{ label:'OFCE : impact de la suppression de l\'abattement de 10 % (4,5 Md€ selon la Cour des comptes)', url:'https://www.ofce.sciences-po.fr/blog2024/fr/2025/20250109_PM/' }] },
 { id:'tva_un_point', label:'Augmenter la TVA d\'un point', term:'Hausse d\'un point de tous les taux de TVA', sector:'fiscalite',
   origin:'Piste débattue dans plusieurs programmes et par le patronat', simple:'Tous les prix augmentent un peu, car la taxe sur ce qu\'on achète passe par exemple de 20 % à 21 %.',
   expert:'Relèvement d\'un point de l\'ensemble des taux de TVA (20 → 21 %, 10 → 11 %, 5,5 → 6,5 %), sans baisse de cotisations en contrepartie.',
   budget:11.4, once:0, budget_note:'La taxe la plus rentable : le déficit baisse nettement.', axes:{ eco:1 }, ind:{ pouvoir_achat:-4, cohesion:-1 },
   why_cost:'Les prix montent : les ménages modestes, qui consomment presque tout leur revenu, sont les plus touchés.',
   why_gain:'11,4 Md€ par an pour un point sur tous les taux selon la direction générale du Trésor.',
   benefits:['Plus de 11 milliards par an, tout de suite.', 'Payée aussi sur les produits importés.', 'Base très large : un petit taux rapporte beaucoup.'],
   problems:['Les prix augmentent pour tout le monde.', 'Pèse plus sur les ménages modestes, en part de leur revenu.', 'Peut freiner la consommation.'],
   later:[{ in:2, text:'Les prix en magasin augmentent : la consommation ralentit un peu.', ind:{ emploi:-1 } }], steps:vote(true),
   block:BLK('Une partie des députés refuse une hausse d\'impôt payée par tous les consommateurs.', 'Compromis : un point sur le taux normal seulement, pas sur l\'alimentation'),
   sources:[{ label:'Economie Matin : un point de TVA rapporte 11,4 Md€ selon le Trésor', url:'https://www.economiematin.fr/tva-sociale-450-euros-salaire-croissanceplus-2027' }, { label:'IPP : effets d\'une hausse d\'un point de TVA', url:'https://www.ipp.eu/wp-content/uploads/2025/07/chapitre_fiscalite-5.pdf' }] },
 { id:'dutreil_recentre', label:'Réduire l\'avantage fiscal sur la transmission d\'entreprises', term:'Recentrage du pacte Dutreil', sector:'fiscalite',
   origin:'Recommandation de la Cour des comptes', simple:'Quand on hérite d\'une entreprise familiale, on paie aujourd\'hui des droits sur seulement 25 % de sa valeur. Cet avantage serait réduit.',
   expert:'Baisse du taux d\'exonération de 75 % et exclusion des biens sans lien avec l\'activité (holdings patrimoniales), selon les pistes de la Cour des comptes.',
   budget:2.7, once:0, budget_note:'Moins de droits de succession effacés : le déficit baisse.', axes:{ eco:-1 }, ind:{ cohesion:1, emploi:-1 },
   why_cost:'Les familles qui transmettent une entreprise paient plus de droits ; certaines craignent de devoir vendre.',
   why_gain:'L\'avantage coûte plus de 5,5 Md€ par an selon le dernier chiffrage de la Cour des comptes ; ses pistes « diviseraient par plus de deux » ce coût.',
   benefits:['Environ 2,7 milliards par an, la moitié du coût actuel.', 'La Cour des comptes ne trouve pas d\'effet économique clair à l\'avantage actuel.', 'Réduit l\'optimisation fiscale des grandes fortunes.'],
   problems:['Les entreprises familiales craignent de devoir vendre pour payer.', 'Le patronat conteste le chiffrage de la Cour.', 'Recettes irrégulières : elles dépendent des grosses successions.'],
   later:[{ in:3, text:'Des chefs d\'entreprise annoncent vendre plutôt que transmettre à leurs enfants.', ind:{ emploi:-1 } }], steps:vote(false),
   sources:[{ label:'Vie publique : pacte Dutreil, un dispositif fiscal coûteux (Cour des comptes, 18/11/2025)', url:'https://www.vie-publique.fr/en-bref/300952-pacte-dutreil-un-dispositif-fiscal-couteux' }] },
 { id:'aides_entreprises_revue', label:'Couper 10 % des aides aux entreprises', term:'Revue des aides publiques aux entreprises', sector:'fiscalite',
   origin:'Piste du Sénat et du Haut-commissariat au Plan', simple:'L\'État verse plus de 100 milliards par an d\'aides aux entreprises. On supprime celles qui servent le moins.',
   expert:'Réduction de 10 % du périmètre des aides (subventions, niches fiscales et sociales) après évaluation, sur la base des 112 Md€ recensés par le Haut-commissariat au Plan.',
   budget:9, once:0, budget_note:'Moins d\'argent public versé aux entreprises : le déficit baisse.', axes:{ eco:-1 }, ind:{ emploi:-2, souverainete:-1 },
   why_cost:'Des entreprises perdent une aide : certaines investissent ou embauchent moins.',
   why_gain:'Les aides atteignent 112 Md€ (Haut-commissariat au Plan) à 211 Md€ par an (Sénat, sens large) : 10 % du plus petit chiffre, c\'est environ 11 Md€ ; le jeu retient 9 Md€.',
   benefits:['Environ 9 milliards par an.', 'Force à évaluer des aides jamais contrôlées.', 'Idée soutenue sur plusieurs bancs.'],
   problems:['Chaque aide a ses défenseurs : difficile de choisir lesquelles couper.', 'Moins d\'investissement ou d\'embauches dans certains secteurs.', 'Les entreprises perdent en visibilité.'],
   later:[{ in:3, text:'Des secteurs privés d\'aide reportent des investissements.', ind:{ emploi:-1 } }], steps:vote(true),
   block:BLK('Les députés s\'opposent sur les aides à couper : chaque secteur a ses défenseurs.', 'Compromis : 5 % au lieu de 10 %, les PME épargnées'),
   sources:[{ label:'Vie publique : aides publiques aux entreprises, 112 ou 211 Md€ ?', url:'https://www.vie-publique.fr/en-bref/299624-aides-publiques-aux-entreprises-combien-selevent-elles' }] },
 { id:'cession_participations', label:'Vendre une partie des actions de l\'État pour rembourser la dette', term:'Cessions de participations publiques affectées au désendettement', sector:'fiscalite',
   origin:'Piste ancienne, relancée par les budgets 2026 et 2027', simple:'L\'État possède des actions dans des entreprises (aéroports, énergie, industrie…). Il en vend une partie et rembourse de la dette.',
   expert:'Cession de participations minoritaires non stratégiques du portefeuille de l\'APE (209 Md€ à mi-2025, dont 68 Md€ cotés), produit affecté au remboursement de la dette.',
   budget:-0.3, once:15, budget_note:'15 Md€ de dette en moins d\'un coup, mais l\'État perd des dividendes chaque année.', axes:{ eco:2 }, ind:{ souverainete:-2 },
   why_cost:'L\'État perd les dividendes de ces actions (4,3 Md€ en 2025 pour tout le portefeuille) et du poids dans ces entreprises.',
   why_gain:'15 Md€ de recettes ponctuelles affectées à la dette ; la valeur du portefeuille de l\'APE est estimée à 209 Md€ au 30 juin 2025.',
   benefits:['15 milliards de dette remboursés d\'un coup.', 'Moins d\'intérêts à payer ensuite.', 'L\'État garde les entreprises jugées stratégiques.'],
   problems:['Ne se fait qu\'une fois : le déficit de chaque année ne change pas.', 'Moins de dividendes et moins d\'influence de l\'État.', 'Vendre au mauvais moment peut faire perdre de l\'argent.'],
   later:[{ in:3, text:'Un acheteur étranger entre au capital d\'une entreprise cédée : débat sur la souveraineté.', ind:{ souverainete:-1 } }], steps:vote(false),
   sources:[{ label:'Ministère de l\'Économie : portefeuille de l\'APE, 209,1 Md€ au 30 juin 2025', url:'https://www.economie.gouv.fr/actualites/rapport-dactivite-de-lape-une-agence-au-service-de-la-souverainete-economique' }, { label:'Moneyvox : 4,3 Md€ de dividendes pour l\'État en 2025', url:'https://www.moneyvox.fr/bourse/actualites/105789/france-la-valeur-des-participations-de-etat-progresse-cette-annee-selon-un-rapport' }] }

 ,{ id:'gel_point_indice', label:'Geler le salaire de base des fonctionnaires un an de plus', term:'Gel de la valeur du point d\'indice', sector:'salaires',
   origin:'Mesure du projet de budget du gouvernement', simple:'Le salaire de base des fonctionnaires n\'augmente pas cette année, même si les prix montent. Les avancements d\'échelon continuent.',
   expert:'Maintien de la valeur du point d\'indice de la fonction publique (environ 4,92 € brut par mois et par point), hors mesures catégorielles et avancements.',
   budget:2, once:0, budget_note:'Pas de hausse générale des salaires publics : le déficit baisse un peu.', axes:{ eco:1 }, ind:{ services:-2, pouvoir_achat:-1 },
   why_cost:'Les fonctionnaires perdent du pouvoir d\'achat quand les prix montent ; recruter devient plus difficile.',
   why_gain:'Environ 2 Md€ d\'économies selon le Premier ministre ; une hausse de 1 % du point coûterait 2,4 Md€ par an.',
   benefits:['Environ 2 milliards d\'économies par an.', 'Mesure immédiate, sans loi complexe.', 'Les avancements individuels continuent.'],
   problems:['Les fonctionnaires perdent du pouvoir d\'achat avec l\'inflation.', 'Plus de difficultés à recruter enseignants et soignants.', 'Colère des syndicats, grèves probables.'],
   later:[{ in:1, text:'Grève dans la fonction publique contre le gel des salaires.', ind:{ services:-1, cohesion:-1 } }], steps:vote(false),
   sources:[{ label:'Economie Matin : gel du point d\'indice, 1 % de hausse coûte 2,4 Md€', url:'https://www.economiematin.fr/fonction-publique-gouvernement-point-indice-2027' }, { label:'LCP : le gel du point d\'indice, censé dégager 2 Md€', url:'https://lcp.fr/actualites/greve-du-29-septembre-pourquoi-les-fonctionnaires-reclament-une-hausse-des-salaires' }] }
 ,{ id:'cir_recentre', label:'Réduire le crédit d\'impôt recherche des grandes entreprises', term:'Recentrage du crédit d\'impôt recherche', sector:'fiscalite',
   origin:'Piste de la Cour des comptes et de députés de plusieurs bords', simple:'L\'État rembourse aux entreprises une partie de leurs dépenses de recherche. On limite cette aide pour les très grandes entreprises.',
   expert:'Calcul du crédit au niveau du groupe et non de chaque filiale, et baisse du taux au-delà d\'un seuil de dépenses, pour un rendement d\'environ un quart du coût.',
   budget:2, once:0, budget_note:'Moins de crédit d\'impôt versé aux grands groupes : le déficit baisse.', axes:{ eco:-1 }, ind:{ emploi:-1, souverainete:-1 },
   why_cost:'Des groupes peuvent faire leur recherche ailleurs ; la France perd en attractivité pour les laboratoires privés.',
   why_gain:'Le crédit d\'impôt recherche coûte plus de 8 Md€ par an selon la Cour des comptes, la plus chère des niches fiscales ; le jeu retient 2 Md€ d\'économie.',
   benefits:['Environ 2 milliards par an.', 'Vise les très grands groupes, pas les PME.', 'La Cour des comptes juge l\'aide mal ciblée.'],
   problems:['Risque de délocaliser des centres de recherche.', 'Moins d\'attractivité face à l\'Allemagne et aux États-Unis.', 'Les entreprises perdent en visibilité.'],
   later:[{ in:3, text:'Un grand groupe annonce déplacer un laboratoire à l\'étranger.', ind:{ emploi:-1 } }], steps:vote(false),
   sources:[{ label:'Economie Matin : la Cour des comptes demande de mieux cibler plus de 8 Md€', url:'https://www.economiematin.fr/credit-impot-recherche-rapport-cour-comptes-decembre-2026' }] }
 ,{ id:'credit_domicile_40', label:'Baisser l\'aide fiscale pour l\'emploi à domicile', term:'Crédit d\'impôt emploi à domicile ramené de 50 % à 40 %', sector:'fiscalite',
   origin:'Amendement adopté en commission des finances de l\'Assemblée', simple:'Quand on paie un ménage, une garde d\'enfant ou du jardinage à domicile, l\'État rembourse 50 % ; il ne rembourserait plus que 40 %.',
   expert:'Taux du crédit d\'impôt pour l\'emploi d\'un salarié à domicile abaissé de 50 % à 40 %, plafond de 12 000 € inchangé.',
   budget:1.4, once:0, budget_note:'Un crédit d\'impôt moins généreux : le déficit baisse.', axes:{ eco:-1 }, ind:{ pouvoir_achat:-1, emploi:-1 },
   why_cost:'Les services à domicile coûtent plus cher aux familles ; une partie peut repasser au travail non déclaré.',
   why_gain:'Le crédit coûte environ 7 Md€ par an ; baisser le taux d\'un cinquième rapporte de l\'ordre de 1,4 Md€.',
   benefits:['Environ 1,4 milliard par an.', 'Les ménages aisés en profitent le plus aujourd\'hui.', 'Garde un soutien de 40 %.'],
   problems:['Hausse du coût pour les familles et les personnes âgées.', 'Risque de retour du travail au noir.', 'Emplois menacés dans les services à la personne.'],
   later:[{ in:2, text:'Les entreprises de services à domicile signalent moins de commandes.', ind:{ emploi:-1 } }], steps:vote(false),
   sources:[{ label:'LCP : des députés ciblent le crédit d\'impôt emploi à domicile (7 Md€)', url:'https://lcp.fr/actualites/credit-d-impot-pour-l-emploi-a-domicile-des-deputes-ciblent-le-dispositif-pour-faire-des' }, { label:'Selectra : l\'amendement 50 % → 40 % adopté en commission', url:'https://selectra.info/finance/actualites/marche/credit-impot-emploi-domicile-40-pourcent-rabot' }] }
];
const NEW = NEW_ALL.filter(p => p.id !== 'cession_participations'); /* doublon de cessions_actifs : retiré */
NEW.forEach(p => { if (!p.block) delete p.block; if (!G.programs.some(q => q.id === p.id)) G.programs.push(p); });
/* chaque offre de la semaine contient au moins 2 vraies économies (≥ 1 Md€ par an ou ≥ 5 Md€ ponctuels) ; on remplace une dépense, en tournant */
const PB = Object.fromEntries(G.programs.map(p => [p.id, p])), saver = id => PB[id] && (PB[id].budget >= 1 || PB[id].once >= 5);
const savers = G.programs.filter(p => saver(p.id)).map(p => p.id), used = {}; savers.forEach(id => used[id] = 0);
G.days.forEach(d => (d.offer || []).forEach(id => { if (id in used) used[id]++; }));
NEW.forEach(p => used[p.id] = -1);   /* les nouvelles d'abord */
let n = 0;
G.days.forEach((d, w) => { const o = d.offer; if (!o || !o.length) return;
  const recent = new Set(G.days.slice(Math.max(0, w - 6), w).flatMap(x => x.offer || []).concat(G.days.slice(w + 1, w + 7).flatMap(x => x.offer || [])));
  while (o.filter(saver).length < 2) {
    const out = o.map((id, i) => [i, PB[id] ? PB[id].budget : 0]).filter(x => x[1] < 0).sort((a, b) => a[1] - b[1])[0]; if (!out) break;
    const pick = savers.filter(id => !o.includes(id) && !recent.has(id)).sort((a, b) => used[a] - used[b])[0]; if (!pick) break;
    o[out[0]] = pick; used[pick]++; n++; } });
console.log('remplacements', n);
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
