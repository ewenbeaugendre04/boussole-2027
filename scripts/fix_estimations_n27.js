/* Précise les montants « estimation du jeu » des situations budgétaires (n27_*) avec des ordres de grandeur sourcés. */
const fs = require('fs'), P = 'src/data/game_data.js';
let src = fs.readFileSync(P, 'utf8');
const G = new Function(src + ';return GAME')();
const ev = id => G.days.flatMap(d => d.events).find(e => e.id === id);
const ch = (id, c) => ev(id).choices.find(x => x.id === c);
function set(id, c, o){ Object.assign(ch(id, c), o); }
set('n27_secu', 'b', { label:'Augmenter la CSG d\'un demi-point à la place des économies sur les soins', label_expert:'Hausse d\'un demi-point de CSG au lieu des économies maladie', budget:3.4,
  budget_note:'Un point de CSG rapporte environ 15 Md€ (elle rapporte 157 Md€ par an) : un demi-point apporte 7,5 Md€, moins les 4,1 Md€ d\'économies maladie abandonnées, soit environ 3,4 Md€ : le déficit baisse.' });
set('n27_secu', 'c', { budget:-4.1, budget_note:'Les 4,1 Md€ d\'économies prévues sur l\'assurance maladie sont abandonnées : le déficit augmente.' });
set('n27_charge_dette', 'a', { label:'Viser un budget hors intérêts à l\'équilibre en dix ans', label_expert:'Objectif de solde primaire nul en dix ans',
  budget_note:'Hors intérêts, le déficit approche 80 Md€ : le ramener à zéro en dix ans demande environ 8 Md€ d\'effort nouveau chaque année : le déficit baisse.' });
set('n27_abattement', 'a', { budget_note:'Les foyers concernés ont plus de 30 000 € de pensions par an ; perte d\'avantage moyenne de quelques centaines d\'euros pour quelques millions de foyers : environ 1 Md€ par an (estimation du jeu, sur un coût total de 5,6 Md€) : le déficit baisse.' });
set('n27_abattement', 'b', { budget_note:'Un forfait de 2 000 € par retraité devait rapporter 1,2 Md€ selon le projet de budget précédent ; à 1 000 €, l\'avantage est réduit pour presque tous : environ 2 Md€ par an (estimation du jeu) : le déficit baisse.' });
set('n27_arrets_maladie', 'a', { budget:0.5, budget_note:'Passer à trois jours de carence dans la fonction publique rapporte 0,2 à 0,3 Md€ (Sénat, inspections générales) ; avec moins d\'arrêts courts dans le privé, environ 0,5 Md€ par an (estimation du jeu) : le déficit baisse.' });
set('n27_arrets_maladie', 'b', { budget:0.3, budget_note:'Contrôles ciblés : gain incertain, environ 0,3 Md€ par an (estimation du jeu) : le déficit baisse.' });
set('n27_niches', 'a', { budget_note:'10 % des 91 Md€ que coûtent les niches, moins celles qu\'on ne peut pas raboter (dons, handicap) : environ 9 Md€ par an (estimation du jeu) : le déficit baisse.' });
set('n27_recession', 'c', { budget_note:'Les économies sont tenues, mais la récession fait baisser les impôts encaissés : gain net d\'environ 1 Md€ (estimation du jeu) : le déficit baisse.' });
set('n27_recession', 'a', { budget_note:'Le plan coûte 10 Md€ ; un point de croissance en moins creuse déjà le déficit d\'environ 15 Md€ (règle de calcul usuelle : 0,5 point de richesse nationale) : le déficit augmente.' });
/* contrôle des règles du jeu */
for(const d of G.days) for(const e of d.events) if(e.id.startsWith('n27_')) for(const c of e.choices){
  if(c.budget > 0 && !/baisse/.test(c.budget_note)) throw e.id + c.id + ' baisse';
  if(c.budget < 0 && !/augmente/.test(c.budget_note)) throw e.id + c.id + ' augmente';
}
fs.writeFileSync(P, 'const GAME = ' + JSON.stringify(G, null, 1) + ';\n');
console.log('ok');
