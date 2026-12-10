/* Actualité du 10/12/2026 (vérifiée) : 2 situations nouvelles, mise à jour du budget, 4 propositions de programmes. Ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const all = () => G.days.flatMap(d => d.events);
if(all().some(e => e.id === 'n27_carburant_ormuz')) throw 'déjà appliqué';

/* 1. Carburant : le choc d'Ormuz (semaine 9, 9 octobre) */
G.days[8].events.push({
  id:'n27_carburant_ormuz', kind:'majeur', region:'national', sector:'transports',
  title:'Le gazole à 2,40 € le litre',
  simple:'Depuis fin février, le détroit d\'Ormuz, par où passe un cinquième du pétrole mondial, est bloqué par la guerre. Le plein n\'a jamais coûté aussi cher : le gazole dépasse 2,40 € le litre. Les artisans et ceux qui roulent pour travailler n\'en peuvent plus. Que faire ?',
  expert:'Choc pétrolier consécutif à la fermeture du détroit d\'Ormuz (28 février 2026) : gazole record à 2,41 €/L le 20 septembre ; taxes ≈ 42 % du prix (accise de 60,8 c€/L sur le gazole au 1er octobre). Leviers : baisse de l\'accise, cession des stocks stratégiques, aide ciblée, ou maintien du signal-prix.',
  context:'Les taxes représentent environ 42 % du prix du gazole et rapportent des dizaines de milliards par an. Les baisser aide tout le monde, y compris ceux qui roulent beaucoup ; une aide ciblée coûte moins cher mais il faut savoir qui aider.',
  real:{ date:'Record le 20 septembre 2026 ; stocks libérés à partir du 1er novembre 2026', place:'Toute la France',
    fact:'Le gazole a atteint un record de 2,41 € le litre le 20 septembre. Le gouvernement a refusé de baisser les taxes et a fait vendre à prix coûtant 10 millions de barils de gazole des stocks stratégiques à partir du 1er novembre. Fin novembre, le litre était revenu à environ 2,02 €.',
    figures:'Record : 2,41 € le litre de gazole. Taxes : environ 42 % du prix. 10 millions de barils libérés, jusqu\'à 18 centimes de moins par litre.',
    sources:[{ label:'Ministère de l\'Économie : libération des stocks stratégiques de gazole (1er novembre 2026)', url:'https://presse.economie.gouv.fr/liberation-des-stocks-strategiques-baisse-des-prix-a-la-pompe/' },
             { label:'Connaissance des Énergies : prix et taxes de l\'essence et du gazole', url:'https://www.connaissancedesenergies.org/fiche-pedagogique/structuration-des-prix-de-lessence-et-du-gazole-en-france' }] },
  camera:{ region:'national', x:52, y:45, zoom:1.2 },
  fx:[{ obj:'station_service', x:52, y:45, anim:'appear' },
      { obj:'etiquette', x:55, y:41, anim:'appear', delay:0.4, label:'Gazole : 2,41 €' },
      { obj:'camion', x:46, y:49, anim:'move', to:{ x:51, y:46.5 }, delay:0.6 },
      { obj:'file_attente', x:49, y:47.5, anim:'appear', delay:0.9 }],
  choices:[
    { id:'a', label:'Baisser les taxes sur le carburant', label_expert:'Baisse temporaire de l\'accise sur les carburants (10 c€/L pendant six mois)',
      plus:'Tout le monde paie moins à la pompe, tout de suite.', minus:'Coûte cher à l\'État et profite aussi à ceux qui roulent le plus.',
      budget:0, once:-2.5, budget_note:'Environ 0,5 Md€ par centime et par an sur tous les carburants : 10 centimes pendant six mois, environ 2,5 Md€ de recettes en moins (estimation du jeu).',
      axes:{ env:2, eco:-1 }, ind:{ pouvoir_achat:3, co2:1 }, fx:[{ obj:'pieces', x:52, y:43, anim:'appear' }] },
    { id:'b', label:'Vendre les réserves de gazole de l\'État', label_expert:'Cession à prix coûtant des stocks stratégiques (10 millions de barils)',
      plus:'Les prix baissent vite sans toucher aux taxes.', minus:'Les réserves de secours diminuent, et l\'effet ne dure que quelques mois.',
      budget:0, once:0, budget_note:'Gazole vendu à prix coûtant : pas d\'effet notable sur le déficit.',
      axes:{ eco:-1 }, ind:{ pouvoir_achat:2, souverainete:-1 }, real_note:'Choix fait : 10 millions de barils vendus à prix coûtant à partir du 1er novembre 2026, jusqu\'à 18 centimes de moins par litre.',
      fx:[{ obj:'camion', x:48, y:47, anim:'move', to:{ x:52, y:45 } }] },
    { id:'c', label:'Une aide pour ceux qui roulent pour travailler', label_expert:'Indemnité carburant ciblée sur les actifs modestes et les gros rouleurs professionnels',
      plus:'L\'aide va à ceux qui en ont le plus besoin.', minus:'Il faut la demander, et certains passent entre les mailles.',
      budget:0, once:-1.5, budget_note:'Aide versée aux travailleurs modestes qui roulent beaucoup : environ 1,5 Md€ (estimation du jeu).',
      axes:{ eco:-1 }, ind:{ pouvoir_achat:2, cohesion:1 }, fx:[{ obj:'euro_flux', x:52, y:44, anim:'appear' }] },
    { id:'d', label:'Ne rien baisser, aider à rouler autrement', label_expert:'Maintien du signal-prix, bonus au véhicule électrique et au covoiturage',
      plus:'On consomme moins de pétrole, et on en dépend moins à l\'avenir.', minus:'La facture reste lourde tout de suite pour beaucoup de ménages.',
      budget:0, once:-1, budget_note:'Aides à l\'achat de véhicules propres et au covoiturage : environ 1 Md€ (estimation du jeu).',
      axes:{ env:-2 }, ind:{ co2:-2, pouvoir_achat:-2, souverainete:1 }, fx:[{ obj:'borne_recharge', x:52, y:44, anim:'appear' }] } ]
});

/* 2. Sans-domicile : l'étude de l'Insee (semaine 22, 10 décembre) */
G.days[21].events.push({
  id:'n27_sans_domicile', kind:'majeur', region:'national', sector:'logement',
  title:'343 000 personnes sans domicile',
  simple:'Pour la première fois depuis 2012, l\'Insee a compté les personnes sans domicile : 343 000, dont 110 000 enfants. Près de 40 000 dorment dehors, et une sur cinq a pourtant un emploi. L\'hiver arrive. Que faire ?',
  expert:'Enquête Insee auprès des services d\'aide (2025) : 343 000 personnes sans domicile dans l\'Hexagone, dont 39 200 sans abri (12 %) et 110 000 mineurs ; un sur cinq occupe un emploi. Parc d\'hébergement d\'urgence financé par l\'État : environ 203 000 places.',
  context:'Être sans domicile, c\'est dormir dehors ou dans un hébergement d\'urgence (centre, hôtel). Deux approches existent : ouvrir plus de places d\'urgence, ou faire passer directement les personnes vers un vrai logement (« Logement d\'abord »).',
  real:{ date:'Étude publiée le 10 décembre 2026 (enquête de 2025)', place:'France hexagonale',
    fact:'L\'Insee a publié sa première grande enquête sur les sans-domicile depuis 2012 : 343 000 personnes, dont 39 200 sans abri. Un tiers sont mineurs et une sur cinq occupe un emploi.',
    figures:'343 000 sans domicile, dont 39 200 sans abri (12 %) et 110 000 mineurs. Environ 203 000 places d\'hébergement d\'urgence.',
    sources:[{ label:'franceinfo : qui sont les 343 000 personnes sans domicile (Insee, 10 décembre 2026)', url:'https://www.franceinfo.fr/societe/pauvrete/age-sexe-situation-familiale-qui-sont-les-343-000-personnes-sans-domicile-fixe-dans-l-hexagone_8323389.html' },
             { label:'Sud Radio : l\'Insee dévoile son enquête sur les sans-domicile', url:'https://www.sudradio.fr/societe/qui-sont-les-personnes-sans-domicile-linsee-va-devoiler-les-resultats-dune-vaste-enquete' }] },
  camera:{ region:'national', x:51, y:24, zoom:1.6 },
  fx:[{ obj:'personnage', x:51, y:23, anim:'appear' },
      { obj:'etiquette', x:54, y:20, anim:'appear', delay:0.4, label:'39 200 dehors' },
      { obj:'neige', x:50, y:19, anim:'appear', delay:0.7 },
      { obj:'file_attente', x:47.5, y:25, anim:'appear', delay:1 }],
  choices:[
    { id:'a', label:'Ouvrir 10 000 places d\'urgence cet hiver', label_expert:'Hausse de 10 000 places du parc d\'hébergement d\'urgence (programme 177)',
      plus:'Moins de personnes dehors dès cet hiver.', minus:'Des places souvent en hôtel, sans solution durable.',
      budget:-0.1, once:0, budget_note:'Une place d\'hébergement coûte environ 10 000 € par an : 10 000 places, environ 0,1 Md€ par an (estimation du jeu).',
      axes:{ eco:-1 }, ind:{ cohesion:2, services:1 }, fx:[{ obj:'immeuble', x:51, y:22, anim:'appear' }] },
    { id:'b', label:'Un vrai logement plutôt que l\'urgence', label_expert:'Accélération du plan « Logement d\'abord » : attributions prioritaires de logements sociaux et location accompagnée',
      plus:'Les personnes sortent durablement de la rue.', minus:'Plus lent, et moins de logements sociaux pour les autres demandeurs.',
      budget:-0.5, once:0, budget_note:'Accompagnement social et logements loués pour les publics sans domicile : environ 0,5 Md€ par an (estimation du jeu).',
      axes:{ eco:-1 }, ind:{ cohesion:2, services:1 }, fx:[{ obj:'maison', x:51, y:22, anim:'appear' }] },
    { id:'c', label:'Réquisitionner des logements vides', label_expert:'Réquisition de logements vacants par les préfets',
      plus:'Des logements existants servent tout de suite.', minus:'Atteinte au droit de propriété, procédures longues et contestées.',
      budget:-0.2, once:0, budget_note:'Indemnités aux propriétaires et travaux de remise en état : environ 0,2 Md€ par an (estimation du jeu).',
      axes:{ eco:-2, soc:-1 }, ind:{ cohesion:1 }, fx:[{ obj:'immeuble', x:52, y:22, anim:'appear' }] },
    { id:'d', label:'D\'abord les familles avec enfants', label_expert:'Mise à l\'abri prioritaire des familles avec mineurs (objectif « zéro enfant à la rue »)',
      plus:'Plus aucun enfant dehors en priorité.', minus:'Les personnes seules restent plus longtemps à la rue.',
      budget:-0.1, once:0, budget_note:'Places familiales supplémentaires : environ 0,1 Md€ par an (estimation du jeu).',
      axes:{ soc:-1 }, ind:{ cohesion:1, services:1 }, fx:[{ obj:'ecole', x:51, y:22, anim:'appear' }] } ]
});

/* 3. Budget : l'état des lieux au 10 décembre */
{ const e = all().find(e => e.id === 'n27_loi_speciale');
  e.real.date = 'Rejet à l\'Assemblée le 4 novembre 2026 ; échec du compromis députés-sénateurs le 9 décembre 2026';
  e.real.fact = 'Les députés ont rejeté la partie recettes du budget par 458 voix contre 0. Le Sénat a voté son texte le 9 décembre, mais députés et sénateurs ne se sont pas accordés le même jour. Le gouvernement prépare un 49.3 en nouvelle lecture, comme pour le budget de la Sécurité sociale ; une loi spéciale reste possible avant la fin de l\'année.';
  e.real.sources.push({ label:'Public Sénat : budget 2027, pas d\'accord entre députés et sénateurs (10 décembre 2026)', url:'https://www.publicsenat.fr/actualites/politique/budget-2027-49-3-ordonnances-loi-speciale-quelle-serait-loption-preferable-pour-sebastien-lecornu' }); }

/* 4. Propositions nouvelles des programmes (formulées sans nom de candidat) */
const base = { once:0, later:[], steps:[{ label:'Dépôt du texte', weeks:1 }, { label:'Débat et vote au Parlement', weeks:1 }] };
G.programs.push(Object.assign({}, base, { id:'vote_16_ans', label:'Abaisser le droit de vote à 16 ans', term:'Droit de vote à 16 ans', sector:'ecole', origin:'Proposition présente dans un programme publié en novembre 2026',
  simple:'Les jeunes pourraient voter dès 16 ans, à toutes les élections.', expert:'Révision du code électoral (et de la Constitution pour certains scrutins) pour ouvrir le droit de vote à 16 ans.',
  budget:0, budget_note:'Pas d\'effet direct notable sur le déficit.', axes:{ soc:-1 }, ind:{ cohesion:1 },
  why_cost:'Inscrire et informer 1,6 million de jeunes électeurs de plus.', why_gain:'Les jeunes votent plus tôt sur des sujets qui les concernent.',
  benefits:['Les jeunes ont leur mot à dire plus tôt.', 'Le vote devient une habitude dès le lycée.'],
  problems:['Débat sur la maturité à 16 ans.', 'Révision de la Constitution nécessaire pour certains scrutins.'],
  sources:[{ label:'LCP : que retenir des 258 propositions d\'un programme publié le 20 novembre 2026', url:'https://lcp.fr/actualites/presidentielle-2027-que-retenir-des-258-propositions-du-programme-de-dominique-de' }] }));
G.programs.push(Object.assign({}, base, { id:'banque_france_pret_etat', label:'Faire prêter la Banque de France directement à l\'État', term:'Financement monétaire de l\'État par la banque centrale nationale', sector:'fiscalite', origin:'Proposition présente dans un programme publié en décembre 2026',
  simple:'L\'État emprunterait à sa propre banque centrale, sans intérêts, au lieu d\'emprunter aux marchés.', expert:'Fin de l\'interdiction du financement monétaire (article 123 du traité sur le fonctionnement de l\'UE) et prêts directs de la Banque de France au Trésor à taux zéro.',
  budget:0, budget_note:'Pas d\'effet chiffré dans le jeu : la charge de la dette baisserait, mais la sortie des règles européennes aurait des coûts difficiles à estimer.', axes:{ eu:2, eco:-1 }, ind:{ souverainete:2 },
  why_cost:'Il faudrait sortir des traités européens ou les changer, avec un risque d\'inflation et de défiance des prêteurs.', why_gain:'Moins d\'intérêts versés aux marchés sur la dette publique.',
  benefits:['Moins d\'intérêts sur la dette.', 'L\'État décide seul de son financement.'],
  problems:['Interdit par les traités européens.', 'Risque d\'inflation et de perte de confiance dans l\'euro.'],
  sources:[{ label:'Poligraph : mesures des programmes 2027 (mise à jour du 7 décembre 2026)', url:'https://poligraph.fr/elections/presidentielle-2027' }] }));
G.programs.push(Object.assign({}, base, { id:'moratoire_passoires', label:'Suspendre l\'interdiction de louer les passoires thermiques', term:'Moratoire sur le calendrier d\'interdiction de location des logements classés G et F', sector:'logement', origin:'Proposition présente dans un programme (novembre 2026)',
  simple:'Les propriétaires pourraient continuer à louer les logements très mal isolés pendant cinq ans.', expert:'Moratoire de cinq ans sur les interdictions de mise en location prévues par la loi Climat et résilience pour les logements classés G puis F.',
  budget:0, budget_note:'Pas d\'effet direct notable sur le déficit.', axes:{ env:2 }, ind:{ co2:1, pouvoir_achat:1 },
  why_cost:'Les locataires gardent des logements froids et des factures élevées plus longtemps.', why_gain:'Moins de logements retirés de la location, donc plus d\'offre pour les locataires.',
  benefits:['Plus de logements à louer.', 'Moins de pression sur les petits propriétaires.'],
  problems:['Des locataires restent dans des logements mal chauffés.', 'Retard dans la baisse des émissions.'],
  sources:[{ label:'presidentielle-2027.com : propositions logement du 19 novembre 2026', url:'https://www.presidentielle-2027.com/candidats-a-la-presidentielle-2027/' }] }));
G.programs.push(Object.assign({}, base, { id:'service_public_autonomie', label:'Créer un service public de l\'autonomie', term:'Service public de la vie autonome et de l\'accompagnement', sector:'sante', origin:'Proposition présente dans un programme (décembre 2026)',
  simple:'Un service public organiserait l\'aide aux personnes âgées et handicapées, partout et au même prix.', expert:'Création d\'un service public de l\'autonomie unifiant aide à domicile et établissements, avec tarification nationale et recrutements.',
  budget:-5, budget_note:'Recrutements et prise en charge élargie : environ 5 Md€ par an de dépenses en plus (estimation du jeu).', axes:{ eco:-2 }, ind:{ services:3, emploi:2, cohesion:1 },
  why_cost:'Il faut recruter et mieux payer des centaines de milliers d\'aides à domicile et de soignants.', why_gain:'Les familles sont moins seules face à la dépendance d\'un proche.',
  benefits:['Une aide égale sur tout le territoire.', 'Des emplois non délocalisables.'],
  problems:['Coût élevé pour les finances publiques.', 'Manque de personnel à recruter.'],
  sources:[{ label:'Poligraph : mesures des programmes 2027 (mise à jour du 7 décembre 2026)', url:'https://poligraph.fr/elections/presidentielle-2027' }] }));

G.updates.unshift({ id:'2026-12-10', title:'Actualité du 10 décembre', items:[
  'Nouvelle situation : le gazole à 2,40 € après le blocage du détroit d\'Ormuz.',
  'Nouvelle situation : 343 000 personnes sans domicile selon l\'Insee.',
  'Budget : échec du compromis entre députés et sénateurs, un 49.3 se prépare.',
  'Quatre propositions nouvelles des programmes, dont le vote à 16 ans.' ] });
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('ok');
const fs=require('fs'),P='src/data/game_data.js';const G=new Function(fs.readFileSync(P,'utf8')+';return GAME')();
const ev=id=>G.days.flatMap(d=>d.events).find(e=>e.id===id);
const C=ev('n27_carburant_ormuz').choices, D=ev('n27_sans_domicile');
const set=(c,plus,minus,note)=>{c.plus=plus;c.minus=minus;if(note)c.budget_note=note;};
set(C[0],'Tout le monde paie moins à la pompe, dès la semaine prochaine.','Coûte cher à l\'État, aide aussi ceux qui roulent le plus.','Recettes en moins (environ 0,5 Md€ par centime et par an ; 10 centimes pendant six mois, environ 2,5 Md€, estimation du jeu) : le déficit augmente.');
set(C[1],'Les prix baissent vite sans toucher aux taxes de l\'État.','Moins de réserves de secours, effet de quelques mois.');
set(C[2],'L\'aide va d\'abord à ceux qui en ont le plus besoin.','Il faut la demander, certains passent à côté.','Aide versée aux travailleurs modestes qui roulent beaucoup (environ 1,5 Md€, estimation du jeu) : le déficit augmente.');
C[3].budget_note='Aides à l\'achat de véhicules propres et au covoiturage (environ 1 Md€, estimation du jeu) : le déficit augmente.';
D.camera.zoom=1.2;
const E=D.choices;
E[0].budget_note='Une place coûte environ 10 000 € par an : 10 000 places, environ 0,1 Md€ par an (estimation du jeu) ; le déficit augmente.';
set(E[1],'Les personnes sortent durablement de la rue et du 115.','Plus lent, moins de logements sociaux pour les autres.','Accompagnement social et logements loués (environ 0,5 Md€ par an, estimation du jeu) : le déficit augmente.');
set(E[2],'Des logements existants et vides servent tout de suite.','Atteinte au droit de propriété, procédures contestées.','Indemnités aux propriétaires et travaux (environ 0,2 Md€ par an, estimation du jeu) : le déficit augmente.');
E[3].budget_note='Places familiales supplémentaires (environ 0,1 Md€ par an, estimation du jeu) : le déficit augmente.';
fs.writeFileSync(P,'const GAME = '+JSON.stringify(G,null,1)+';\n');
const fs=require('fs'),P='src/data/game_data.js';const G=new Function(fs.readFileSync(P,'utf8')+';return GAME')();
const ev=id=>G.days.flatMap(d=>d.events).find(e=>e.id===id);
const K=ev('n27_carburant_ormuz');
K.simple='Depuis des mois, le détroit d\'Ormuz, par où passe un cinquième du pétrole mondial, est bloqué par la guerre. Le plein n\'a jamais coûté aussi cher : le gazole dépasse 2,40 € le litre. Les artisans et ceux qui roulent pour travailler n\'en peuvent plus. Que faire ?';
K.expert='Choc pétrolier consécutif à la fermeture du détroit d\'Ormuz : gazole record à 2,41 €/L ; taxes ≈ 42 % du prix (accise de 60,8 c€/L sur le gazole). Leviers : baisse de l\'accise, cession des stocks stratégiques, aide ciblée, ou maintien du signal-prix.';
K.real.fact='Le gazole a atteint un record de 2,41 € le litre. Le gouvernement a refusé de baisser les taxes et a fait vendre à prix coûtant 10 millions de barils de gazole des stocks stratégiques. Un mois plus tard, le litre était revenu à environ 2,02 €.';
K.choices[1].real_note='Choix fait : 10 millions de barils vendus à prix coûtant, jusqu\'à 18 centimes de moins par litre.';
Object.assign(K.choices[3],{label:'Garder les taxes, financer bus et covoiturage',label_expert:'Maintien de l\'accise et affectation d\'une partie du surplus de TVA aux transports collectifs',
  plus:'On consomme moins de pétrole et on en dépend moins.',minus:'La facture reste lourde tout de suite pour beaucoup.',
  budget:0.5,once:0,budget_note:'Taxes maintenues : la TVA sur des prix plus élevés rapporte davantage, une partie va aux transports (estimation du jeu) ; le déficit baisse un peu.',
  axes:{env:-2},ind:{co2:-2,pouvoir_achat:-2,souverainete:1}});
const D=ev('n27_sans_domicile');
D.simple='Pour la première fois depuis plus de dix ans, l\'Insee a compté les personnes sans domicile : 343 000, dont 110 000 enfants. Près de 40 000 dorment dehors, et une sur cinq a pourtant un emploi. L\'hiver arrive. Que faire ?';
D.expert='Enquête Insee auprès des services d\'aide : 343 000 personnes sans domicile dans l\'Hexagone, dont 39 200 sans abri (12 %) et 110 000 mineurs ; un sur cinq occupe un emploi. Parc d\'hébergement d\'urgence financé par l\'État : environ 203 000 places.';
D.real.fact='L\'Insee a publié sa première grande enquête sur les sans-domicile depuis plus de dix ans : 343 000 personnes, dont 39 200 sans abri. Un tiers sont mineurs et une sur cinq occupe un emploi.';
D.real.figures='343 000 sans domicile, dont 39 200 sans abri (12 %) et 110 000 mineurs. Environ 203 000 places d\'hébergement d\'urgence. Précédente enquête : il y a plus de dix ans.';
Object.assign(D.choices[2],{label:'Taxer les logements vides pour financer l\'hébergement',label_expert:'Hausse de la taxe sur les logements vacants affectée à l\'hébergement d\'urgence',
  plus:'Des logements vides remis en location, et des recettes.',minus:'Les propriétaires concernés paient plus, certains contestent.',
  budget:0.3,once:0,budget_note:'Taxe plus forte sur les logements vides, en partie dépensée pour l\'hébergement (estimation du jeu) : le déficit baisse un peu.',
  axes:{eco:-1},ind:{cohesion:1,services:1}});
Object.assign(D.choices[3],{plus:'Plus aucun enfant ne dort dehors, en priorité absolue.',minus:'Les personnes seules restent plus longtemps à la rue.'});
const S=G.programs.find(p=>p.id==='service_public_autonomie');S.budget_note='Recrutements et prise en charge élargie (environ 5 Md€ par an, estimation du jeu) : le déficit augmente.';
fs.writeFileSync(P,'const GAME = '+JSON.stringify(G,null,1)+';\n');
const fs=require('fs'),P='src/data/game_data.js';const G=new Function(fs.readFileSync(P,'utf8')+';return GAME')();
const ev=id=>G.days.flatMap(d=>d.events).find(e=>e.id===id);
ev('n27_carburant_ormuz').choices[3].label_expert='Maintien de l\'accise, surplus de TVA affecté aux transports collectifs';
ev('n27_sans_domicile').choices[1].label_expert='Plan « Logement d\'abord » : attributions prioritaires et location accompagnée';
ev('n27_sans_domicile').choices[3].label_expert='Mise à l\'abri prioritaire des familles avec mineurs';
const L=ev('n27_loi_speciale');L.real.fact='Les députés ont rejeté la partie recettes du budget par 458 voix contre 0. Le Sénat a voté son texte, puis députés et sénateurs ne se sont pas accordés. Le gouvernement prépare un 49.3 en nouvelle lecture, comme pour le budget de la Sécurité sociale ; une loi spéciale reste possible avant la fin de l\'année.';
G.programs.filter(p=>['vote_16_ans','banque_france_pret_etat','moratoire_passoires','service_public_autonomie'].includes(p.id)).forEach(p=>p.origin='Proposition présente dans un programme publié');
fs.writeFileSync(P,'const GAME = '+JSON.stringify(G,null,1)+';\n');
const fs=require('fs'),P='src/data/game_data.js';const G=new Function(fs.readFileSync(P,'utf8')+';return GAME')();
/* neutralité : aucune adresse de source ne doit contenir le nom d'un candidat */
const r=G.programs.find(p=>p.id==='rsa_suspendu_condamnes'); r.sources=r.sources.filter(s=>!/dakaractu/.test(s.url));
G.programs.find(p=>p.id==='vote_16_ans').sources=[{label:'data.gouv.fr : programmes présidentielle 2027 résumés par thème',url:'https://www.data.gouv.fr/reuses/programmes-presidentielle-2027-le-programme-de-chaque-candidat-resume-et-analyse-theme-par-theme'}];
fs.writeFileSync(P,'const GAME = '+JSON.stringify(G,null,1)+';\n');
const fs=require('fs'),P='src/data/game_data.js';const G=new Function(fs.readFileSync(P,'utf8')+';return GAME')();
const ev=id=>G.days.flatMap(d=>d.events).find(e=>e.id===id);
const K=ev('n27_carburant_ormuz'); K.real.date='Septembre à novembre 2026'; K.real.figures='2,41 € le litre de gazole, un record. Taxes : environ 42 % du prix. 10 millions de barils libérés, jusqu\'à 18 centimes de moins par litre.';
const D=ev('n27_sans_domicile'); D.real.date='10 décembre 2026';
fs.writeFileSync(P,'const GAME = '+JSON.stringify(G,null,1)+';\n');
