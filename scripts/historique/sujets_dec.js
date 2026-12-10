// Sujets du 02/12 : budget sans vote, contribution des détenus, fauteuils roulants, 6+8 EPR2 ; 3 propositions ; réorganisation des semaines.
const fs = require('fs'), P = 'src/data/game_data.js';
const S = fs.readFileSync(P, 'utf8'), a = S.indexOf('{'), b = S.lastIndexOf('}') + 1;
const G = JSON.parse(S.slice(a, b));
let seed = 20261202; const R = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
const NOTE = { up: 'Dépense : le déficit augmente.', down: 'Petite recette : le déficit baisse un peu.', zero: 'Pas d\'effet notable sur le déficit (ni hausse ni baisse).' };
const ch = (id, label, expert, plus, minus, budget, note, axes, ind, fx) => ({ id, label, label_expert: expert, plus, minus, budget, budget_note: note, axes, ind, fx });
const ev = (id, kind, region, sector, title, simple, expert, context, real, camera, fx, choices) => ({ id, kind, region, sector, title, simple, expert, context, real, camera, fx, choices });
const src = (label, url) => ({ label, url });

const E = [
 [2, ev('v44_budget_sans_vote', 'majeur', 'ile_de_france', 'fiscalite', 'Le budget sera-t-il adopté sans vote ?',
  'Les députés n\'arrivent pas à voter le budget de l\'année. Le gouvernement peut le faire adopter sans vote, mais il risque alors d\'être renversé.',
  'Engagement de la responsabilité du gouvernement sur le projet de loi de finances (article 49.3), avec risque de motion de censure ; alternative : accord de non-censure ou loi spéciale reconduisant le budget précédent.',
  'Sans budget voté avant la fin de l\'année, l\'État ne peut plus lever certains impôts ni engager de nouvelles dépenses. Chaque camp défend des priorités opposées : économies, impôts, services publics.',
  { date: 'Début décembre 2026', place: 'Assemblée nationale, Paris', fact: 'Le Premier ministre a demandé l\'autorisation d\'engager éventuellement la responsabilité du gouvernement sur le budget de l\'année suivante, et consulte les groupes pour éviter la censure.', figures: 'Une motion de censure doit réunir la majorité absolue des députés pour faire tomber le gouvernement.',
    sources: [src('TRT Français : budget, le gouvernement prêt à risquer la censure', 'https://www.trtfrancais.com/article/c2ff51629877'), src('Public Sénat : le Premier ministre appelle à donner un budget à la France', 'https://www.publicsenat.fr/emission/bonjour-chez-vous/bonjour-chez-vous-du-2-decembre-2026-e50')] },
  { region: 'ile_de_france', x: 50, y: 22, zoom: 2.2 },
  [{ obj: 'parlement', x: 50, y: 21.5, anim: 'appear', delay: 0 }, { obj: 'foule', x: 48, y: 24, anim: 'appear', delay: 0.4 }, { obj: 'etiquette', x: 50, y: 18, anim: 'appear', delay: 0.7, label: 'Budget en suspens' }],
  [ch('a', 'Faire adopter le budget sans vote', 'Engagement de responsabilité (49.3)', 'Le budget est adopté à temps.', 'Risque de censure et de crise politique.', 0.3, NOTE.down, { eco: 0 }, { services: 1, cohesion: -1 }, [{ obj: 'panneau', x: 49, y: 23, anim: 'appear', delay: 0, label: '49.3' }]),
   ch('b', 'Négocier un accord avec les oppositions', 'Accord de non-censure par concessions', 'Un budget soutenu par une large majorité.', 'Des mesures diluées, chacun cède quelque chose.', -0.3, NOTE.up, { eco: -1 }, { cohesion: 1 }, [{ obj: 'bulle', x: 51, y: 22, anim: 'appear', delay: 0, label: 'Accord' }]),
   ch('c', 'Reconduire le budget de l\'an dernier', 'Loi spéciale reconduisant les crédits', 'Pas de crise, les services continuent.', 'Aucune réforme nouvelle, les problèmes restent.', 0, NOTE.zero, { eco: 0 }, {}, [{ obj: 'etiquette', x: 52, y: 20, anim: 'appear', delay: 0, label: 'Reconduit' }])])],
 [3, ev('v44_detenus_frais', 'banal', 'national', 'securite', 'Faire payer une partie de leur détention aux détenus ?',
  'Une journée en prison coûte cher à l\'État. Plusieurs textes proposent que les détenus paient une part de leurs frais, sur leurs revenus ou leur travail en prison. D\'autres craignent plus de récidive.',
  'Contribution forfaitaire aux frais d\'incarcération, prélevée sur les ressources ou le travail des personnes détenues condamnées ; opposants : endettement à la sortie, sorties sèches, effet sur la réinsertion.',
  'Selon l\'exposé des motifs d\'un des textes, une journée de détention coûte environ 105 euros. Les partisans y voient une responsabilisation, les opposants un frein à la réinsertion.',
  { date: 'Propositions de loi déposées depuis 2018', place: 'Assemblée nationale et Sénat', fact: 'Des propositions de loi successives veulent instaurer une participation des détenus aux frais d\'incarcération. Un rapport a été examiné en commission des lois ; des amendements d\'opposants s\'y opposent.', figures: 'Environ 105 € par journée de détention (exposé des motifs d\'un texte) ; près des deux tiers des détenus sortent sans aménagement de peine (argument d\'opposants).',
    sources: [src('Assemblée nationale : rapport sur la participation des détenus aux frais d\'incarcération', 'https://questions.assemblee-nationale.fr/dyn/17/rapports/cion_lois/l17b1585_rapport-fond.pdf'), src('Assemblée nationale : proposition de loi sur la contribution obligatoire', 'https://www.assemblee-nationale.fr/dyn/17/textes/l17b1059_proposition-loi.pdf'), src('Assemblée nationale : amendement d\'opposition au texte', 'https://www.assemblee-nationale.fr/dyn/17/amendements/1585/AN/18.pdf')] },
  { region: 'national', x: 50, y: 40, zoom: 1.2 },
  [{ obj: 'prison', x: 50, y: 40, anim: 'appear', delay: 0 }, { obj: 'pieces', x: 52, y: 38, anim: 'appear', delay: 0.4 }, { obj: 'bulle', x: 47, y: 37, anim: 'appear', delay: 0.8, label: 'Débat' }],
  [ch('a', 'Instaurer une contribution forfaitaire par jour', 'Contribution forfaitaire par journée de détention', 'Une recette et une responsabilisation.', 'Dettes à la sortie, plus de risque de récidive.', 0.1, NOTE.down, { soc: 1 }, { cohesion: -1 }, [{ obj: 'pieces', x: 50, y: 41, anim: 'appear', delay: 0 }]),
   ch('b', 'Prélever seulement sur le travail en prison', 'Prélèvement sur le produit du travail pénitentiaire', 'Lien avec l\'effort, plus de travail en détention.', 'Peu de recettes, peu de postes disponibles.', 0.03, NOTE.down, { soc: 0 }, { emploi: 1 }, [{ obj: 'usine', x: 51, y: 41, anim: 'appear', delay: 0 }]),
   ch('c', 'Ne rien faire payer, investir dans la réinsertion', 'Renoncement à la contribution, programmes de réinsertion', 'Moins de récidive attendue à terme.', 'Une charge qui reste pour le contribuable.', -0.2, NOTE.up, { soc: -1 }, { cohesion: 1 }, [{ obj: 'ecole', x: 49, y: 41, anim: 'appear', delay: 0 }])])],
 [4, ev('v44_fauteuils_roulants', 'banal', 'national', 'sante', 'Fauteuils roulants : le remboursement à 100 % peine à s\'appliquer',
  'Depuis un an, les fauteuils roulants doivent être remboursés en totalité. Sur le terrain, les délais s\'allongent et certains fauteuils techniques restent difficiles à obtenir.',
  'Réforme de la nomenclature des véhicules pour personnes handicapées : remboursement intégral sur une liste de modèles, plafonds tarifaires, filière de réemploi ; retours du comité de suivi sur les délais et les modèles techniques.',
  'La réforme visait à supprimer le reste à charge et à simplifier les démarches. Les fabricants, les prestataires et les associations d\'usagers décrivent des tarifs et des délais difficiles à tenir.',
  { date: 'Réforme entrée en vigueur le 1er décembre 2025', place: 'France', fact: 'Le remboursement intégral des fauteuils roulants est entré en vigueur. Lors du comité de suivi, professionnels et usagers ont signalé des difficultés, et le gouvernement a annoncé des ajustements.', figures: 'Un ergothérapeute du comité de suivi cite des délais d\'attente d\'au moins six mois pour certains fauteuils.',
    sources: [src('Que Choisir : après les ratés du remboursement à 100 %, le gouvernement revoit sa copie', 'https://www.quechoisir.org/actualite-fauteuils-roulants-les-couacs-du-remboursement-a-100-n174902/'), src('Assemblée nationale : question écrite sur la réforme du remboursement', 'https://questions.assemblee-nationale.fr/q17/17-14737QE.htm')] },
  { region: 'national', x: 50, y: 40, zoom: 1.2 },
  [{ obj: 'hopital', x: 50, y: 40, anim: 'appear', delay: 0 }, { obj: 'file_attente', x: 52, y: 42, anim: 'appear', delay: 0.4 }, { obj: 'etiquette', x: 47, y: 37, anim: 'appear', delay: 0.8, label: 'Délais d\'attente' }],
  [ch('a', 'Garantir le choix du fauteuil sans reste à charge', 'Relèvement des plafonds et libre choix', 'Chacun obtient le fauteuil adapté.', 'Un coût important pour l\'assurance maladie.', -0.4, NOTE.up, { eco: -1 }, { cohesion: 2, services: 1 }, [{ obj: 'soignants', x: 50, y: 41, anim: 'appear', delay: 0 }]),
   ch('b', 'Corriger les délais sans changer les plafonds', 'Ajustements de procédure, plafonds inchangés', 'Un parcours plus rapide à moindre coût.', 'Certains modèles restent hors de prise en charge.', -0.1, NOTE.up, { eco: 0 }, { services: 1 }, [{ obj: 'file_attente', x: 51, y: 41, anim: 'appear', delay: 0 }]),
   ch('c', 'Laisser le dispositif se rôder', 'Maintien du cadre actuel, suivi renforcé', 'Aucun nouveau coût.', 'Les difficultés persistent.', 0, NOTE.zero, { eco: 0 }, {}, [{ obj: 'loupe', x: 49, y: 41, anim: 'appear', delay: 0 }])])],
 [6, ev('v44_huit_epr', 'majeur', 'national', 'energie', 'Six réacteurs commandés, huit en option : on continue ?',
  'La feuille de route de l\'énergie prévoit six nouveaux réacteurs et en laisse huit autres en option. Le prix est énorme et le calendrier dépend de Bruxelles. Que décider ?',
  'Programmation pluriannuelle de l\'énergie : six EPR2 (Penly, Gravelines, Bugey) et huit en option ; coût estimé à environ 72,8 Md€ en euros constants, soit 100 Md€ en euros courants hors financement ; procédure d\'aides d\'État ouverte par la Commission.',
  'Les partisans y voient une électricité décarbonée et indépendante. Les opposants soulignent le coût, les retards des chantiers précédents et préfèrent renouvelables et économies d\'énergie.',
  { date: 'Programmation publiée le 12 février 2026', place: 'France', fact: 'La programmation de l\'énergie confirme six EPR2, avec huit en option. Les premières mises en service sont attendues dans une douzaine d\'années ; la Commission européenne examine l\'aide publique.', figures: '72,8 Md€ en euros constants pour six réacteurs, soit 100 Md€ en euros courants.',
    sources: [src('Gouvernement : PPE 3, la nouvelle feuille de route énergétique', 'https://www.info.gouv.fr/public/index.php/actualite/ppe-3-la-nouvelle-feuille-de-route-energetique-de-la-france'), src('Connaissance des énergies : lancer le programme EPR2 sous réserve de Bruxelles', 'https://www.connaissancedesenergies.org/afp/macron-va-lancer-le-nouveau-programme-nucleaire-francais-soumis-au-feu-vert-de-bruxelles-261202'), src('Pilotable : pourquoi Bruxelles retarde le financement des six EPR2', 'https://pilotable.fr/aides-etat-nucleaire-edf-bruxelles/')] },
  { region: 'normandie', x: 43, y: 13, zoom: 1.8 },
  [{ obj: 'centrale_nucleaire', x: 43, y: 13, anim: 'appear', delay: 0 }, { obj: 'chantier_grue', x: 45, y: 15, anim: 'appear', delay: 0.4 }, { obj: 'etiquette', x: 46, y: 17, anim: 'appear', delay: 0.8, label: '6 + 8 réacteurs' }],
  [ch('a', 'Lancer les six et décider des huit plus tard', 'Engagement ferme de six EPR2, option sur huit', 'Un programme réaliste, décidé par étapes.', 'Le calendrier peut encore glisser.', -2, NOTE.up, { env: 1, eu: 0 }, { souverainete: 2, emploi: 1, co2: -1 }, [{ obj: 'chantier_grue', x: 44, y: 14, anim: 'appear', delay: 0 }]),
   ch('b', 'Commander les quatorze maintenant', 'Commande immédiate de quatorze EPR2', 'Un grand programme industriel et plus d\'électricité décarbonée.', 'Coût et risque de retard très élevés.', -4, NOTE.up, { env: 1, eco: 1 }, { souverainete: 4, emploi: 2, co2: -2 }, [{ obj: 'centrale_nucleaire', x: 44, y: 12, anim: 'appear', delay: 0 }]),
   ch('c', 'Geler les EPR2 et miser sur les renouvelables', 'Gel du programme EPR2, accélération des renouvelables et prolongation du parc', 'Des dizaines de milliards économisés.', 'Moins de capacité pilotable dans vingt ans.', 1, NOTE.down, { env: -1 }, { souverainete: -1, co2: 1 }, [{ obj: 'eolienne', x: 42, y: 12, anim: 'appear', delay: 0 }])])]
];

const BLOCK = G.programs.find(x => x.id === 'majorite_penale_16').block;
const prop = (id, label, term, sector, origin, simple, expert, budget, note, axes, ind, why_cost, why_gain, benefits, problems, sources) => ({
  origin, once: 0, later: [], steps: [{ label: 'Dépôt du texte', weeks: 1 }, { label: 'Débat et vote au Parlement', weeks: 1, block: true }], id, label, term, sector, simple, expert,
  budget, budget_note: note, axes, ind, why_cost, why_gain, benefits, problems, sources, block: JSON.parse(JSON.stringify(BLOCK)) });
const PR = [
 prop('participation_detenus_frais', 'Faire participer les détenus aux frais de leur détention', 'Contribution aux frais d\'incarcération', 'securite', 'Proposition déposée à plusieurs reprises au Parlement',
  'Les détenus paient une part de leurs frais de prison, sur leurs revenus ou leur travail.', 'Contribution forfaitaire journalière aux frais d\'incarcération des personnes condamnées, prélevée sur leurs ressources ou le produit de leur travail.',
  0.1, NOTE.down, { soc: 1 }, { cohesion: -1 }, 'Il faut organiser les prélèvements et le travail en prison.', 'Chaque détenu qui paie réduit un peu la charge pour l\'État.',
  ['Une part de la charge revient aux condamnés.', 'Un lien entre la peine et sa responsabilité.'], ['Dettes à la sortie, réinsertion plus difficile.', 'Peu de détenus ont des ressources à prélever.'],
  [src('Assemblée nationale : rapport sur la participation aux frais d\'incarcération', 'https://questions.assemblee-nationale.fr/dyn/17/rapports/cion_lois/l17b1585_rapport-fond.pdf'), src('Assemblée nationale : proposition de loi sur la contribution obligatoire', 'https://www.assemblee-nationale.fr/dyn/17/textes/l17b1059_proposition-loi.pdf')]),
 prop('fauteuils_libre_choix', 'Rembourser le fauteuil roulant choisi, sans reste à charge', 'Libre choix du fauteuil roulant', 'sante', 'Mesure débattue : promesse de remboursement intégral',
  'Chaque personne en fauteuil roulant choisit le modèle adapté, remboursé sans reste à charge.', 'Relèvement des plafonds de prise en charge et libre choix du modèle, sans reste à charge pour l\'usager.',
  -0.4, NOTE.up, { eco: -1 }, { cohesion: 2, services: 1 }, 'La prise en charge de modèles plus chers pèse sur l\'assurance maladie.', 'Moins de renoncements aux soins et plus d\'autonomie.',
  ['Un fauteuil adapté pour chacun.', 'Plus d\'autonomie et d\'emploi pour les usagers.'], ['Un coût important pour l\'assurance maladie.', 'Des prix qui peuvent monter si le plafond disparaît.'],
  [src('Que Choisir : fauteuils roulants, les couacs du remboursement à 100 %', 'https://www.quechoisir.org/actualite-fauteuils-roulants-les-couacs-du-remboursement-a-100-n174902/'), src('Assemblée nationale : question écrite sur la réforme du remboursement', 'https://questions.assemblee-nationale.fr/q17/17-14737QE.htm')]),
 prop('huit_epr2', 'Lancer huit réacteurs EPR2 supplémentaires', 'Huit EPR2 en option', 'energie', 'Option inscrite dans la programmation de l\'énergie',
  'Huit réacteurs nucléaires de plus, en plus des six déjà prévus.', 'Engagement du programme de huit EPR2 supplémentaires, en option dans la programmation pluriannuelle de l\'énergie.',
  -3, NOTE.up, { env: 1, eco: 1 }, { souverainete: 3, emploi: 2, co2: -1 }, 'Un chantier de dizaines de milliards d\'euros, étalé sur quinze ans.', 'Plus d\'électricité décarbonée et des milliers d\'emplois industriels.',
  ['Électricité décarbonée et pilotable.', 'Des emplois industriels dans les territoires.'], ['Coût très élevé et retards possibles.', 'Dépendance à l\'accord de Bruxelles pour les aides.'],
  [src('Gouvernement : PPE 3, six EPR2 et huit en option', 'https://www.info.gouv.fr/public/index.php/actualite/ppe-3-la-nouvelle-feuille-de-route-energetique-de-la-france'), src('Connaissance des énergies : EPR2 sous réserve de Bruxelles', 'https://www.connaissancedesenergies.org/afp/macron-va-lancer-le-nouveau-programme-nucleaire-francais-soumis-au-feu-vert-de-bruxelles-261202')])
];
G.programs.push(...PR);
const fam = JSON.parse(fs.readFileSync('tests/familles_30.json', 'utf8'));
fam.participation_detenus_frais = 'droite'; fam.fauteuils_libre_choix = 'gauche'; fam.huit_epr2 = 'centre';
fs.writeFileSync('tests/familles_30.json', JSON.stringify(fam, null, 1));

// 1) événements : ajout dans les semaines choisies
E.forEach(([w, e]) => G.days[w - 1].events.push(e));
// 2) échanges : même type, hors événements à rappel et hors événements cités par un rappel
const refd = new Set(); G.days.forEach(d => d.events.forEach(e => (e.recall || []).forEach(r => refd.add(r.event))));
const find = id => { const re = new RegExp('^v\\d+_' + id.replace(/^v\d+_/, '') + '$'); for (const d of G.days) { const i = d.events.findIndex(e => re.test(e.id)); if (i >= 0) return [d, i]; } };
const swap = (i1, i2) => { const [d1, k1] = find(i1), [d2, k2] = find(i2); const t = d1.events[k1]; d1.events[k1] = d2.events[k2]; d2.events[k2] = t; };
swap('carburant', 'notre_dame'); swap('boulangerie', 'louvre');   // sujets que tout le monde connaît dès les premières semaines
swap('bureaux', 'epr2_bruxelles');             // semaine 4 : EPR2 et Bruxelles
// échanges aléatoires de situations banales de même saison (semaines 7 à 40)
const cand = [];
G.days.forEach(d => { if (d.day >= 7) d.events.forEach(e => { if (e.kind === 'banal' && !e.recall && !refd.has(e.id) && !/canicule|froid|crue|incend|neige|algues|xynthia|lothar/.test(e.id) && !e.id.startsWith('v44')) cand.push([d, e]); }); });
for (let n = 0, tries = 0; n < 10 && tries < 300; tries++) {
  const x = cand[Math.floor(R() * cand.length)], y = cand[Math.floor(R() * cand.length)];
  if (x[0] === y[0] || x[0].season !== y[0].season || Math.abs(x[0].day - y[0].day) < 4) continue;
  if (y[0].events.some(e => e.sector === x[1].sector && e !== y[1]) || x[0].events.some(e => e.sector === y[1].sector && e !== x[1])) continue;
  swap(x[1].id, y[1].id); n++;
}
// 3) propositions dans les offres : remplace un identifiant présent dans plusieurs semaines
const cnt = {}; G.days.forEach(d => d.offer.forEach(i => cnt[i] = (cnt[i] || 0) + 1));
[['participation_detenus_frais', 9], ['fauteuils_libre_choix', 15], ['huit_epr2', 24], ['huit_epr2', 33], ['participation_detenus_frais', 28], ['fauteuils_libre_choix', 36]].forEach(([id, w]) => {
  const d = G.days[w - 1]; const k = d.offer.findIndex(i => cnt[i] > 1 && !PR.some(p => p.id === i)); if (k < 0) return;
  cnt[d.offer[k]]--; d.offer[k] = id;
});
// 4) intros « Au programme »
G.days.forEach(d => { const t = d.events.map(e => '« ' + e.title + ' »'); d.intro = 'Au programme : ' + t.slice(0, -1).join(', ') + ' et ' + t[t.length - 1] + '.'; });
fs.writeFileSync(P, S.slice(0, a) + JSON.stringify(G, null, 1) + S.slice(b));
console.log('ok', G.programs.length, 'propositions');
