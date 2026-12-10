// Situation « prix des achats publics » (centrale d'achat publique) + un élément animé de plus
// pour les situations qui n'en avaient que trois. Déjà appliqué : ne pas relancer.
const fs = require('fs'), F = 'src/data/game_data.js';
const G = new Function(fs.readFileSync(F, 'utf8') + ';return GAME')();
if (G.days.flatMap(d => d.events).some(e => e.id === 'n27_achats_publics')) throw 'déjà appliqué';
const all = () => G.days.flatMap(d => d.events);

/* 1. Les prix des achats publics (semaine 12) */
G.days[11].events.push({
  id:'n27_achats_publics', kind:'majeur', region:'national', sector:'fiscalite',
  title:'Payer 160 € une machine à café de 60 €',
  simple:'Une enquête de presse a comparé les prix payés par des mairies et ceux du magasin : une machine à café à 160 € au lieu de 60 €, un fauteuil de bureau à 260 € au lieu de 90 €. La principale centrale d\'achat publique, l\'Ugap, répond qu\'elle reste en moyenne moins chère que le privé. Que faire ?',
  expert:'L\'Ugap, centrale d\'achat publique, gère 6,88 Md€ d\'achats pour plus de 20 000 administrations. Sa marge est d\'environ 4 % ; elle affirme être 29 % moins chère que le privé sur les fournitures de bureau. La commande publique pèse environ 233 Md€ par an. Une « alerte prix » oblige désormais la centrale à s\'aligner quand un acheteur trouve moins cher.',
  context:'Une centrale d\'achat fait les appels d\'offres à la place des mairies, hôpitaux ou ministères. Ils gagnent du temps (une procédure dure en moyenne trois mois) et sont protégés juridiquement. Mais le prix payé inclut la procédure, la livraison, la garantie et la marge : il peut dépasser celui d\'une promotion en magasin.',
  real:{ date:'Enquête publiée fin novembre 2025 ; « alerte prix » lancée en mars 2026 ; nouveau contrat de la centrale signé le 2 juin 2026', place:'France',
    fact:'Une enquête de presse a relevé de gros écarts de prix sur des fournitures courantes. Le gouvernement a créé une « alerte prix » qui oblige la centrale à s\'aligner sur un prix moins cher trouvé ailleurs, et prépare un observatoire des prix.',
    figures:'Machine à café 160 € contre 60 € ; fauteuil 260 € contre 90 €. Marge de la centrale : environ 4 %. Commande publique : environ 233 Md€ par an.',
    sources:[{ label:'Acteurs publics : après les polémiques sur les prix, la centrale d\'achat joue la transparence', url:'https://acteurspublics.fr/articles/commande-publique-apres-les-polemiques-sur-les-prix-lugap-joue-la-carte-de-la-transparence/' },
             { label:'Économie Matin : les écarts de prix relevés par l\'enquête de presse', url:'https://www.economiematin.fr/commande-publique-achats-collectivites-gaspillage-prix-gonfles-ouest-france' },
             { label:'Assemblée nationale : question écrite n° 11531 et réponse du gouvernement', url:'https://questions.assemblee-nationale.fr/q17/17-11531QE.htm' },
             { label:'Sénat : rapport sur les achats publics des universités (marges des centrales)', url:'https://senat.fr/rap/r23-726/r23-726-syn.pdf' }] },
  camera:{ region:'national', x:51, y:24, zoom:1.2 },
  fx:[{ obj:'achats_publics', x:51, y:23, anim:'grow' },
      { obj:'etiquette', x:54, y:20.5, anim:'appear', delay:0.5, label:'160 € au lieu de 60 €' },
      { obj:'mairie', x:47.5, y:25.5, anim:'appear', delay:0.8 },
      { obj:'camion', x:48, y:23, anim:'move', to:{ x:50, y:24.5 }, delay:1 },
      { obj:'loupe', x:54.5, y:25, anim:'pulse', delay:1.3 }],
  choices:[
    { id:'a', label:'Publier tous les prix et généraliser l\'alerte', label_expert:'Observatoire public des prix et alerte prix pour toutes les centrales',
      plus:'Chacun peut comparer, les prix aberrants sont vite repérés.', minus:'Lourd à tenir à jour, et juridiquement fragile pour les marchés en cours.',
      budget:0.3, once:0, budget_note:'Quelques pour cent d\'économies sur les fournitures courantes : environ 0,3 Md€ par an (estimation du jeu).',
      axes:{ eco:1 }, ind:{ services:1 }, fx:[{ obj:'loupe', x:51, y:21, anim:'pulse' }] },
    { id:'b', label:'Laisser les mairies acheter en magasin', label_expert:'Relèvement du seuil d\'achat sans mise en concurrence formelle',
      plus:'Les petites communes profitent des promotions et des commerces locaux.', minus:'Moins de contrôle, risque de favoritisme et de prix mal négociés.',
      budget:0.2, once:0, budget_note:'Achats moins chers sur les petites commandes : environ 0,2 Md€ par an (estimation du jeu).',
      axes:{ eco:2 }, ind:{ pouvoir_achat:1 }, fx:[{ obj:'commerce', x:49, y:24, anim:'appear' }] },
    { id:'c', label:'Regrouper encore plus les achats de l\'État', label_expert:'Achats groupés obligatoires pour les ministères et leurs établissements publics',
      plus:'Des volumes plus gros, donc des prix mieux négociés.', minus:'Les petites entreprises locales ont plus de mal à gagner des marchés.',
      budget:0.5, once:0, budget_note:'Économies d\'échelle sur les achats de l\'État : environ 0,5 Md€ par an (estimation du jeu).',
      axes:{ eco:-1 }, ind:{ services:1, cohesion:-1 }, fx:[{ obj:'entrepot', x:52, y:22, anim:'appear' }] },
    { id:'d', label:'Garder le système et contrôler davantage', label_expert:'Contrôles renforcés des prix par la Cour des comptes et les préfets',
      plus:'Pas de bouleversement des procédures en place.', minus:'Les écarts de prix risquent de durer.',
      budget:0.1, once:0, budget_note:'Quelques économies grâce aux contrôles : environ 0,1 Md€ par an (estimation du jeu).',
      axes:{}, ind:{ services:1 }, fx:[{ obj:'tribunal', x:51, y:22, anim:'appear' }] } ]
});

/* 2. Un élément animé de plus pour les situations qui n'en avaient que trois */
const EXTRA = {
  fiscalite:['personnage', 'commerce', 'mairie', 'fleche'], salaires:['foule', 'personnage', 'usine', 'fleche'],
  agriculture:['tracteur', 'troupeau', 'champ', 'camion'], defense:['char', 'satellite', 'avion', 'drapeau_ue'],
  numerique:['satellite', 'antenne', 'loupe', 'cadenas'], energie:['pylone', 'eolienne', 'panneaux_solaires', 'fleche'],
  sante:['ambulance', 'soignants', 'cabinet_medical', 'file_attente'], securite:['voiture_police', 'policiers', 'tribunal', 'commissariat'],
  transports:['train', 'bus', 'camion', 'voiture'], ecole:['eleves', 'bus', 'ecole', 'personnage'],
  logement:['chantier_grue', 'maison', 'immeuble', 'personnage'], immigration:['douane', 'frontiere', 'personnage', 'bateau_peche'],
  retraites:['personnage', 'file_attente', 'pieces', 'fleche'], europe:['batiment_ue', 'drapeau_ue', 'parlement', 'bulle'] };
const VEH = new Set(['tracteur', 'camion', 'ambulance', 'voiture_police', 'train', 'bus', 'voiture']);
let added = 0;
all().forEach(e => {
  const fx = e.fx || []; if (fx.length !== 3 || !EXTRA[e.sector]) return;
  const have = new Set(fx.map(f => f.obj)), obj = EXTRA[e.sector].find(o => !have.has(o)); if (!obj) return;
  const cx = fx.reduce((s, f) => s + f.x, 0) / 3, cy = fx.reduce((s, f) => s + f.y, 0) / 3;
  let best = null, bd = -1;
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, x = +(cx + 4.5 * Math.cos(a)).toFixed(1), y = +(cy + 3 * Math.sin(a)).toFixed(1);
    const d = Math.min(...fx.map(f => Math.hypot(f.x - x, f.y - y))); if (d > bd) { bd = d; best = [x, y]; } }
  const n = { obj, x:best[0], y:best[1], anim:VEH.has(obj) ? 'move' : 'appear', delay:1.2 };
  if (VEH.has(obj)) n.to = { x:+(best[0] + (best[0] < cx ? 3.5 : -3.5)).toFixed(1), y:+(best[1] + 1).toFixed(1) };
  fx.push(n); added++;
});
console.log('éléments ajoutés :', added);
fs.writeFileSync(F, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
// Corrections après contrôle : Erika (élément en mer remplacé), axes du choix d.
{ const G2 = new Function(fs.readFileSync(F, 'utf8') + ';return GAME')(), A = G2.days.flatMap(d => d.events);
  const er = A.find(e => e.id === 'v27_erika'); er.fx[3] = { obj:'camion', x:24, y:53.5, anim:'move', to:{ x:21, y:54.2 }, delay:1.2 };
  A.find(e => e.id === 'n27_achats_publics').choices[3].axes = { eco:-1 };
  fs.writeFileSync(F, 'const GAME = ' + JSON.stringify(G2, null, 1) + ';\n'); }
// + real.date raccourcie : 'Fin 2025 à juin 2026' (tuile « Quand »).
