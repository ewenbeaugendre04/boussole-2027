/* Actualité du 7 au 10/12/2026 (demande d'Ewen : « les propositions des 2-3 derniers jours »). Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const E = {}; G.days.flatMap(d => d.events).forEach(e => { E[e.id] = e; });
const LCP = { label:'LCP : lycéens, retraités, agriculteurs, qui bénéficie des derniers ajustements du budget', url:'https://lcp.fr/actualites/lyceens-retraites-agriculteurs-qui-beneficie-des-derniers-ajustements-du-budget-du' };
const add = (e, s) => { if (!e.real.sources.some(x => x.url === s.url)) e.real.sources.unshift(s); };

/* Abattement des retraités : le gouvernement retient un plafond de 1 000 € */
const ab = E.n27_abattement;
ab.real.date = 'Projet de loi de finances pour 2027, annonce du 8 décembre 2026';
ab.real.fact = 'Après le refus d\'un plafond à 3 000 € par les députés, le ministre du Travail a annoncé que le gouvernement reprenait la solution du Sénat : un plafond de l\'abattement à 1 000 € par foyer, contre 4 439 € aujourd\'hui.';
ab.real.figures = 'Coût de l\'abattement : environ 5,6 Md€ par an. Plafond actuel : 4 439 € ; plafond annoncé : 1 000 €, atteint dès 10 000 € de pensions par an (environ 833 € par mois).';
add(ab, { label:'Le Tribunal du Net : abattement de 10 %, le gouvernement tranche pour un plafond à 1 000 €', url:'https://www.letribunaldunet.fr/argent/abattement-10-retraites-gouvernement-plafond-1000-euros-combien-impot.html' }); add(ab, LCP);
ab.simple = ab.simple.replace('Le limiter a déjà été refusé une fois par les députés.', 'Les députés ont refusé un plafond à 3 000 € ; le gouvernement propose maintenant 1 000 €.');
ab.choices[1].label = 'Plafonner l\'avantage à 1 000 € par foyer';
ab.choices[1].label_expert = 'Plafond de l\'abattement de 10 % à 1 000 €';
ab.choices[1].plus = 'Environ 2 milliards par an, payés surtout par les retraités aisés.';
ab.choices[1].minus = 'Dès 833 € de pension par mois, l\'impôt peut augmenter.';

/* Gel des pensions : le gouvernement y renonce, les pensions suivront les prix */
const gp = E.n27_gel_pensions;
gp.real.date = 'Projet de budget de la Sécurité sociale pour 2027, annonce du 8 décembre 2026';
gp.real.fact = 'Le gouvernement a finalement renoncé au gel : les pensions continueront de suivre les prix. En échange, il veut réduire l\'abattement fiscal des retraités.';
add(gp, LCP);

/* Lycéens et étudiants : les annonces du 7 décembre */
const ly = E.v41_lyceens;
ly.real.date = 'Mobilisation de mi-septembre à décembre 2026, annonces du 7 décembre';
ly.real.fact = 'Après deux mois de mobilisation, le gouvernement a annoncé la suspension de Parcoursup en 2028, 60 000 places de plus à l\'université (dont 30 000 dès l\'an prochain), des bourses qui suivent les prix et 28 élèves au plus en seconde d\'ici deux ans.';
ly.real.figures = 'Plus de 250 000 manifestants au pic de la mobilisation, 800 établissements perturbés. Bourses : 100 000 étudiants de plus concernés.';
add(ly, { label:'Paris Match : colère des lycéens et étudiants, le gouvernement dévoile de nouvelles mesures', url:'https://www.parismatch.be/actualites/monde/2026/12/07/colere-des-lyceens-et-etudiants-en-france-le-gouvernement-devoile-de-nouvelles-mesures-UWVZNJZ7PZAXFPYF3LZPPFXXGY/' }); add(ly, LCP);

/* Agriculture : plan de relance de 300 M€ après les catastrophes de l'été */
const ag = E.n27_agri_budget;
ag.real.fact += ' Début décembre, il a annoncé un plan de relance de 300 millions d\'euros après les catastrophes climatiques de l\'été, applicable dès janvier.';
add(ag, LCP);

/* Budget : échec de la commission mixte paritaire, nouveau 49.3 */
const bv = E.v44_budget_sans_vote;
bv.real.date = 'Décembre 2026';
bv.real.fact = 'Députés et sénateurs ne se sont pas mis d\'accord en commission mixte paritaire le 9 décembre. Le budget revient à l\'Assemblée le 11 décembre, où le Premier ministre devrait de nouveau engager la responsabilité du gouvernement (49.3).';
bv.real.figures = 'Le délai de 70 jours pour voter le budget expire le 17 décembre à minuit ; l\'adoption définitive est visée pour le 19 décembre, si le gouvernement n\'est pas renversé. Une motion de censure doit réunir la majorité absolue des députés.';
add(bv, { label:'Legifiscal : budgets 2027, la dernière ligne s\'éclaircit', url:'https://www.legifiscal.fr/actualites-fiscales/4767-budgets-2027-derniere-ligne-eclaircit.html' });
add(bv, { label:'Public Sénat : pas d\'accord entre députés et sénateurs, un nouveau 49.3 se profile', url:'https://www.publicsenat.fr/actualites/politique/budget-2027-pas-daccord-entre-deputes-et-senateurs-un-nouveau-49-3-se-profile-a-lassemblee' });

fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('actualité mise à jour');
/* puis dates déplacées dans real.date (règle check_data) */
