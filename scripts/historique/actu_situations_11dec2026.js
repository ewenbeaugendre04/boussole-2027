/* Deux situations tirées de l'actualité du 9-10/12/2026 : l'argent oublié et le piratage du fisc. Déjà appliqué : ne pas relancer. */
const fs = require('fs'), P = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(P, 'utf8') + ';return GAME')();
const ids = new Set(G.days.flatMap(d => d.events).map(e => e.id));
const oublie = {
 id:'n27_argent_oublie', kind:'majeur', region:'national', sector:'fiscalite',
 title:'L\'État veut prendre une part de l\'argent oublié',
 simple:'Des comptes et des assurances-vie que personne ne réclame dorment à la Caisse des dépôts. Le gouvernement veut en prélever 17 %, le Sénat 35 %. Les propriétaires pourraient toujours réclamer le reste. Que décider ?',
 expert:'Prélèvement exceptionnel sur les avoirs en déshérence centralisés par la Caisse des dépôts (article 23 du projet de budget) : une recette ponctuelle, sans effet sur le déficit des années suivantes.',
 context:'Cet argent appartient encore à des Français, ou à leurs héritiers, qui ne savent souvent pas qu\'il existe. Le prendre rapporte vite, mais une seule fois ; le rendre à ses propriétaires ne rapporte rien à l\'État.',
 real:{ date:'Vote du Sénat le 9 décembre 2026, projet de loi de finances pour 2027', place:'Sénat, Paris',
  fact:'Le gouvernement proposait de prélever 17 % de l\'argent oublié détenu par la Caisse des dépôts. Le Sénat a doublé le taux à 35 %. Le texte revient ensuite à l\'Assemblée.',
  figures:'À 17 % : environ 1,4 à 1,5 Md€, une seule fois. À 35 % : jusqu\'à 2,9 Md€. Un compte courant est jugé inactif après 12 mois sans opération, un livret après 5 ans.',
  sources:[
   { label:'Économie Matin : l\'État vise les comptes oubliés', url:'https://www.economiematin.fr/comptes-oublies-gouvernement-2-9-milliards-prelevements-2027' },
   { label:'12actu : l\'État veut prélever une part de l\'argent oublié', url:'https://www.12actu.com/2026/12/10/budget-2027-letat-veut-prelever-une-part-de-largent-oublie-sur-les-comptes-et-assurances-vie' },
   { label:'JeChange : 35 % prélevés, sans toucher au droit de réclamer', url:'https://www.jechange.fr/banques/news/comptes-assurances-vie-oublies-35-pourcent-preleves-etat-senat-droit-reclamer' } ] },
 camera:{ region:'national', x:52, y:45, zoom:1.2 },
 fx:[ { obj:'livret', x:52, y:45, anim:'appear' }, { obj:'cadenas', x:55.2, y:43.4, anim:'shake', delay:.4 },
  { obj:'etiquette', x:47.4, y:43.6, anim:'appear', delay:.7, label:'Argent oublié' }, { obj:'pieces', x:52.4, y:41.6, anim:'rise', delay:1 },
  { obj:'personnage', x:49, y:49, anim:'appear', delay:1.3 }, { obj:'personnage', x:56, y:49.6, anim:'appear', delay:1.6 } ],
 choices:[
  { id:'a', label:'Prélever 17 % de l\'argent oublié, comme le gouvernement', label_expert:'Prélèvement exceptionnel de 17 % sur les avoirs en déshérence',
    plus:'Environ 1,4 milliard tout de suite, sans nouvel impôt pour personne.', minus:'L\'État se sert sur de l\'argent qui appartient encore à des Français.',
    budget:0, once:1.4, axes:{ eco:0 }, ind:{ services:1, cohesion:-1 }, fx:[ { obj:'pieces', x:52, y:43, anim:'rise' } ],
    budget_note:'Recette d\'environ 1,4 Md€ une seule fois : la dette baisse d\'autant, le déficit des années suivantes ne change pas.' },
  { id:'b', label:'Prélever 35 %, comme le Sénat', label_expert:'Prélèvement porté à 35 % (amendement du Sénat)',
    plus:'Jusqu\'à 2,9 milliards, plus du double.', minus:'Les héritiers qui retrouvent l\'argent récupèrent beaucoup moins.',
    budget:0, once:2.9, axes:{ eco:1 }, ind:{ services:1, cohesion:-2 }, fx:[ { obj:'pieces', x:52, y:43, anim:'rise' }, { obj:'pieces', x:54.6, y:44, anim:'rise', delay:.3 } ],
    budget_note:'Recette d\'environ 2,9 Md€ une seule fois : la dette baisse d\'autant, le déficit des années suivantes ne change pas.' },
  { id:'c', label:'Ne rien prélever et prévenir les propriétaires par courrier', label_expert:'Pas de prélèvement, campagne d\'information sur le site Ciclade',
    plus:'L\'argent revient à ceux à qui il appartient.', minus:'Aucune recette pour l\'État, et un courrier à payer.',
    budget:-0.01, axes:{ soc:1 }, ind:{ pouvoir_achat:1, cohesion:1 }, fx:[ { obj:'personnage', x:50, y:47, anim:'appear' } ],
    budget_note:'Campagne d\'information : environ 10 M€ (estimation du jeu) : le déficit augmente un peu.' } ] };
const fisc = {
 id:'n27_fisc_pirate', kind:'banal', region:'ile_de_france', sector:'numerique',
 title:'Le fisc piraté, l\'État rappelé à l\'ordre',
 simple:'Cet été, des pirates ont volé les données fiscales de plus d\'un million de Français. Le gendarme des données personnelles donne six mois à l\'administration pour mieux se protéger. Que faire ?',
 expert:'Mise en demeure de la CNIL (RGPD) visant le ministère chargé des comptes publics : pas de double authentification sur deux portails, postes personnels d\'agents infectés, pas d\'alerte. Une administration ne peut pas recevoir d\'amende de la CNIL.',
 context:'Protéger les fichiers coûte de l\'argent et des agents spécialisés. Les données volées servent ensuite à des arnaques très crédibles, par courriel ou par téléphone.',
 real:{ date:'Vols de l\'été 2026, mise en demeure publiée le 10 décembre 2026', place:'Paris et toute la France',
  fact:'La CNIL a mis en demeure le ministère de sécuriser ses fichiers, après deux intrusions qui ont permis de voler des données fiscales et cadastrales. Elle relève notamment l\'absence de double authentification et des ordinateurs personnels d\'agents infectés.',
  figures:'Plus d\'un million de particuliers et de professionnels touchés. Délai donné : six mois.',
  sources:[
   { label:'franceinfo : la Cnil met en demeure le ministère après le piratage du fisc', url:'https://www.franceinfo.fr/internet/securite-sur-internet/cyberattaques/la-cnil-met-en-demeure-le-ministere-de-l-action-et-des-comptes-publics-pour-manquements-apres-le-piratage-du-fisc-cet-ete_8323149.html' },
   { label:'Bourse Direct (AFP) : mise en demeure pour manquements', url:'https://www.boursedirect.fr/fr/actualites/categorie/economie/piratage-du-fisc-mise-en-demeure-pour-manquements-la-dgfip-affirme-avoir-renforce-sa-securite-afp-cceff7a692298d44901e16bb2f8a1e73b53b4359' } ] },
 camera:{ region:'ile_de_france', x:53, y:25, zoom:2.4 },
 fx:[ { obj:'tour_bureaux', x:53, y:25, anim:'appear', label:'Fichiers du fisc' }, { obj:'cyberattaque', x:56, y:24, anim:'blink', delay:.3 },
  { obj:'cadenas', x:50.4, y:23.6, anim:'shake', delay:.6 }, { obj:'bulle', x:55.6, y:21.6, anim:'appear', delay:1, label:'1 million de dossiers' },
  { obj:'personnage', x:50.6, y:27.6, anim:'appear', delay:1.3 }, { obj:'personnage', x:55.8, y:28, anim:'appear', delay:1.6 } ],
 choices:[
  { id:'a', label:'Double authentification partout et équipe de cybersécurité renforcée', label_expert:'Plan de sécurisation des systèmes d\'information fiscaux',
    plus:'Les fichiers sont bien mieux protégés, dans le délai donné.', minus:'Environ 150 millions et des démarches un peu plus longues pour les agents.',
    budget:-0.15, axes:{ soc:0 }, ind:{ services:1, souverainete:1 }, fx:[ { obj:'cadenas', x:53, y:22, anim:'pulse' } ],
    budget_note:'Équipements et recrutements : environ 0,15 Md€ par an (estimation du jeu) : le déficit augmente.' },
  { id:'b', label:'Prévenir chaque contribuable touché et l\'aider contre les arnaques', label_expert:'Information individuelle des victimes et prévention de l\'hameçonnage',
    plus:'Les victimes se méfient des faux courriels et faux appels.', minus:'Ne règle pas la faille ; environ 30 millions de courriers et d\'appels.',
    budget:-0.03, axes:{ soc:1 }, ind:{ cohesion:1 }, fx:[ { obj:'personnage', x:51, y:27, anim:'appear' } ],
    budget_note:'Courriers et plateforme d\'aide : environ 30 M€ (estimation du jeu) : le déficit augmente un peu.' },
  { id:'c', label:'Sanctionner les responsables et serrer la vis sur les ordinateurs des agents', label_expert:'Interdiction des postes personnels et sanctions internes',
    plus:'Presque gratuit : des règles strictes pour les agents.', minus:'Le télétravail des agents devient plus compliqué.',
    budget:0.01, axes:{ soc:-1 }, ind:{ services:-1 }, fx:[ { obj:'cadenas', x:53, y:22, anim:'pulse' } ],
    budget_note:'Moins de matériel personnel à gérer : environ 10 M€ d\'économies (estimation du jeu) : le déficit baisse un peu.' } ] };
for (const ev of [oublie, fisc]) if (ids.has(ev.id)) throw 'déjà présent ' + ev.id;
G.days[7].events.push(oublie);  /* semaine 8 : avec la charge de la dette et le Livret A */
G.days[12].events.push(fisc);   /* semaine 13 : avec les niches et les cryptos */
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('2 situations ajoutées');
/* + piscines recomposé : piscine devant, foule sur les côtés, cadenas */
/* + Aude : étiquette sans poteau, 3 arbres ; train de nuit : gare au lieu de l'avion */
/* + Ukraine : scène ramenée à Strasbourg (gare, train qui arrive, familles), plus rien hors de la carte */
/* + médicaments (v22_medicaments) recomposé autour de la pharmacie, caméra sur la scène */
